// Baixa uma skill do GitHub e coloca na pasta certa.
// Uso: node adicionar.cjs LINK --tema design --nome "Seu nome" [--ia claude] [--descricao "..."] [--porque "..."]
// O robô do GitHub usa: node adicionar.cjs --pedido  (lê o texto do pedido na variável PEDIDO)
const { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, mkdirSync, lstatSync } = require('node:fs')
const { join, resolve, sep, basename } = require('node:path')
const { tmpdir } = require('node:os')
const { execFileSync } = require('node:child_process')
const assert = require('node:assert')

const raiz = __dirname
const LIMITE_MB = 10
const SIMPLES = /^[a-z0-9]+(-[a-z0-9]+)*$/

// shortcut: em links com /tree/, o branch é só o primeiro trecho; branch com barra no nome não funciona.
function lerLink(link) {
  const m = link.trim().match(/^https:\/\/github\.com\/([\w-]+)\/([\w.-]+?)(?:\.git)?(?:\/(?:tree|blob)\/([\w.-]+)(?:\/([^?#]*))?)?\/?(?:[?#].*)?$/)
  if (!m || m[3]?.startsWith('-')) throw new Error('O link precisa ser do GitHub, como https://github.com/dono/repositorio/tree/main/skills/nome')
  const pasta = decodeURIComponent(m[4] ?? '').replace(/\/?SKILL\.md$/, '').replace(/\/$/, '')
  if (pasta.split('/').includes('..')) throw new Error('O link tem um caminho inválido.')
  return { repo: `${m[1]}/${m[2]}`, branch: m[3], pasta }
}
// Formulário do GitHub: "### Pergunta", linha em branco, resposta.
function lerPedido(texto) {
  const r = {}
  for (const bloco of `\n${texto.replace(/\r/g, '')}`.split('\n### ').slice(1)) {
    const [pergunta, ...resto] = bloco.split('\n')
    const resposta = resto.join(' ').replace(/\s+/g, ' ').trim()
    r[pergunta.trim()] = resposta === '_No response_' ? '' : resposta
  }
  return { link: r['Link da skill no GitHub'], nome: r['Seu nome'], tema: r['Tema']?.startsWith('Outro') ? r['Nome do tema novo'] : r['Tema'], ia: r['Para qual IA?'], descricao: r['O que ela faz?'], porque: r['Por que você indica?'] }
}
function lerComando(args) {
  const d = { link: args[0] }
  for (let i = 1; i < args.length; i += 2) {
    if (!/^--(tema|nome|ia|descricao|porque)$/.test(args[i]) || args[i + 1] === undefined) throw new Error(`Não entendi "${args[i]}". Coloque frases entre aspas.`)
    d[args[i].slice(2)] = args[i + 1]
  }
  return d
}
assert.deepEqual(lerLink('https://github.com/a/b/tree/main/skills/x/SKILL.md'), { repo: 'a/b', branch: 'main', pasta: 'skills/x' })
assert.deepEqual(lerLink('https://github.com/a/b.git'), { repo: 'a/b', branch: undefined, pasta: '' })
assert.throws(() => lerLink('https://exemplo.com/a/b'))
assert.throws(() => lerLink('https://github.com/a/b/tree/main/../../x'))
assert.throws(() => lerLink('https://github.com/a/b/tree/--upload-pack=x/y'))
assert.equal(lerPedido('### Seu nome\n\nZé\n\n### Tema\n\ndesign').tema, 'design')
assert.equal(lerPedido('### Tema\n\nOutro (criar um tema novo)\n\n### Nome do tema novo\n\nMúsica').tema, 'Música')

const idSimples = t => (t ?? '').normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase().replace(/\s+/g, '-')
const editarJson = (arquivo, mudar) => {
  const p = join(raiz, arquivo), j = JSON.parse(readFileSync(p, 'utf8'))
  mudar(j)
  writeFileSync(p, JSON.stringify(j, null, arquivo === 'descricoes.json' ? 2 : 1) + '\n')
}
// Atalhos (symlinks) ficam de fora: poderiam apontar para arquivos de fora da skill.
const copiavel = origem => !lstatSync(origem).isSymbolicLink() && basename(origem) !== '.git'
function procurarSkills(dir, base = '') {
  return readdirSync(join(dir, base), { withFileTypes: true }).flatMap(e =>
    e.isDirectory() && e.name !== '.git' ? procurarSkills(dir, base ? `${base}/${e.name}` : e.name) : e.isFile() && e.name === 'SKILL.md' ? [base] : [])
}
const tamanho = dir => readdirSync(dir, { withFileTypes: true }).reduce((s, e) =>
  !copiavel(join(dir, e.name)) ? s : s + (e.isDirectory() ? tamanho(join(dir, e.name)) : lstatSync(join(dir, e.name)).size), 0)

function adicionar({ link, nome, tema, ia, descricao, porque }) {
  if (!link) throw new Error('Faltou o link da skill.')
  if (!nome?.trim()) throw new Error('Faltou o seu nome.')
  const { repo, branch, pasta } = lerLink(link)
  const nomeTema = (tema ?? '').replace(/\s+/g, ' ').trim()
  tema = idSimples(tema)
  ia = idSimples(ia) || 'claude'
  if (!SIMPLES.test(tema)) throw new Error('Faltou o tema, ou ele tem símbolos. Exemplo: Design')
  if (tema.length > 30 || tema === 'indicar') throw new Error('Escolha outro nome para o tema, com até 30 letras.')
  if (!SIMPLES.test(ia)) throw new Error('O nome da IA tem símbolos. Exemplo: claude')

  const temp = mkdtempSync(join(tmpdir(), 'skillstash-'))
  try {
    const clone = join(temp, 'repo')
    try {
      execFileSync('git', ['clone', '--quiet', '--depth', '1', ...(branch ? ['--branch', branch] : []), '--', `https://github.com/${repo}.git`, clone],
        { stdio: ['ignore', 'ignore', 'ignore'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, timeout: 120000 })
    } catch { throw new Error(`Não consegui baixar ${repo}. Confira se o link abre e se o repositório é público.`) }

    const achadas = procurarSkills(clone)
    let origem = achadas.includes(pasta) ? pasta : null
    if (origem === null) {
      const dentro = achadas.filter(a => !pasta || a.startsWith(`${pasta}/`))
      if (!dentro.length) throw new Error('Não achei nenhum SKILL.md nesse link.')
      if (dentro.length > 1) throw new Error(`Esse link tem ${dentro.length} skills. Abra a pasta de uma delas no GitHub e copie o link. Exemplos: ${dentro.slice(0, 5).join(', ')}`)
      origem = dentro[0]
    }
    const pastaSkill = resolve(clone, origem)
    if (pastaSkill !== clone && !pastaSkill.startsWith(clone + sep)) throw new Error('O link tem um caminho inválido.')
    const id = idSimples(origem ? basename(origem) : repo.split('/')[1]).replace(/[._]/g, '-')
    if (!SIMPLES.test(id)) throw new Error(`O nome da pasta "${id}" não serve. Use letras, números e hífen.`)
    if (tamanho(pastaSkill) > LIMITE_MB * 1024 * 1024) throw new Error(`Essa skill passa de ${LIMITE_MB} MB.`)

    const destino = `skills/${tema}/${ia}/${id}`
    if (existsSync(join(raiz, destino))) throw new Error(`${id} já está no SkillStash, em ${destino}.`)
    const licenca = dir => readdirSync(dir, { withFileTypes: true }).find(e => e.isFile() && /^(licen[cs]e|copying)/i.test(e.name))?.name
    const propria = licenca(pastaSkill), geral = licenca(clone)
    if (propria || geral) {
      cpSync(pastaSkill, join(raiz, destino), { recursive: true, filter: copiavel })
      if (!propria) cpSync(join(clone, geral), join(raiz, destino, geral))
      if (descricao?.trim()) editarJson('descricoes.json', j => { j[id] ??= descricao.trim() })
    } else {
      // Sem licença não dá para redistribuir: entra só uma ficha com o link.
      mkdirSync(join(raiz, destino), { recursive: true })
      writeFileSync(join(raiz, destino, 'README.md'), `${descricao?.trim() || `Skill ${id}.`}\n\nPegue no repositório original:\nhttps://github.com/${repo}/tree/HEAD/${origem}\n\nOs arquivos não estão aqui porque o repositório não tem licença aberta.\n`)
    }
    // Guarda o nome com acentos e maiúsculas; a pasta usa só letras simples.
    if (nomeTema !== tema) editarJson('temas.json', j => { j[tema] ??= nomeTema[0].toUpperCase() + nomeTema.slice(1) })
    editarJson('origens.json', j => { j.itens[`skills/${id}`] ??= { repo, pasta: origem } })
    execFileSync(process.execPath, [join(raiz, 'build.cjs'), nome.trim(), ...(porque?.trim() ? ['--porque', porque.trim()] : [])], { stdio: 'inherit' })
    return `Pronto! ${id} entrou em ${destino}${propria || geral ? '' : ' como ficha, porque o repositório original não tem licença'}.`
  } finally { rmSync(temp, { recursive: true, force: true }) }
}

try {
  const args = process.argv.slice(2)
  if (!args.length) throw new Error('Use assim: node adicionar.cjs LINK --tema design --nome "Seu nome" --porque "por que você indica"')
  const texto = adicionar(args[0] === '--pedido' ? lerPedido(process.env.PEDIDO ?? '') : lerComando(args))
  console.log(texto)
  if (process.env.RESULTADO) writeFileSync(process.env.RESULTADO, texto)
} catch (e) {
  console.error(`Não deu certo: ${e.message}`)
  if (process.env.RESULTADO) writeFileSync(process.env.RESULTADO, `Não deu certo: ${e.message}`)
  process.exitCode = 1
}
