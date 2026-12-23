// Lê skills/, plugins/ e configs/ e gera dados.js, usado pelo index.html.
// Estrutura: tipo/categoria/ia/item/
// Uso: node build.cjs NOME --porque "FRASE"  (vale para os itens novos; a frase é opcional)
// CommonJS de propósito: módulos ESM do Node falham em caminho de rede (\\servidor\pasta).
const { readdirSync, readFileSync, writeFileSync, existsSync } = require('node:fs')
const { join } = require('node:path')
const assert = require('node:assert')

const raiz = __dirname
const ler = p => readFileSync(join(raiz, p), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
const visiveis = p => readdirSync(join(raiz, p), { withFileTypes: true }).filter(e => !e.name.startsWith('.'))
const subpastas = p => visiveis(p).filter(e => e.isDirectory()).map(e => `${p}/${e.name}`)
const arquivos = p => visiveis(p).flatMap(e => e.isDirectory() ? arquivos(`${p}/${e.name}`) : [`${p}/${e.name}`])

// shortcut: lê só o campo description do frontmatter; usar um parser YAML se precisar de outros campos.
function descricao(md) {
  const front = md.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
  const valor = front.match(/^description:[ \t]*(.*(?:\n[ \t]+.*)*)/m)?.[1] ?? ''
  const texto = valor.replace(/^[>|][+-]?[ \t]*\n/, '').replace(/\s+/g, ' ').trim()
  if (/^".*"$/.test(texto)) return texto.slice(1, -1).replace(/\\(["\\])/g, '$1')
  if (/^'.*'$/.test(texto)) return texto.slice(1, -1).replace(/''/g, "'")
  return texto
}
assert.equal(descricao('---\nname: x\ndescription: oi\n---\n'), 'oi')
assert.equal(descricao('---\ndescription: "diz \\"oi\\""\n---\n'), 'diz "oi"')
assert.equal(descricao('---\ndescription: >-\n  uma\n  duas\nname: x\n---\n'), 'uma duas')
assert.equal(descricao('# sem frontmatter\ndescription: não'), '')

// Curtidas e datas vêm do GitHub e ficam guardadas em origens.json. Sem internet, valem as últimas guardadas.
async function github(caminho) {
  const r = await fetch(`https://api.github.com/${caminho}`, { headers: { 'User-Agent': 'skillstash', ...(process.env.GH_TOKEN && { Authorization: `Bearer ${process.env.GH_TOKEN}` }) }, signal: AbortSignal.timeout(8000) })
  if (!r.ok) throw new Error(`GitHub respondeu ${r.status} em ${caminho}${r.status === 403 ? ' (limite por hora, tente mais tarde)' : ''}`)
  return { dados: await r.json(), ultima: r.headers.get('link')?.match(/[?&]page=(\d+)[^>]*>; rel="last"/)?.[1] }
}
async function atualizarOrigens({ itens, estrelas }) {
  const tentar = async f => { try { await f() } catch (e) { console.warn(`Aviso: ${e.message}. Mantive os dados que já existiam.`) } }
  for (const repo of new Set(Object.values(itens).map(o => o.repo))) {
    if (Date.now() - Date.parse(estrelas[repo]?.em ?? 0) < 24 * 3600e3) continue
    await tentar(async () => { estrelas[repo] = { total: (await github(`repos/${repo}`)).dados.stargazers_count, em: new Date().toISOString() } })
  }
  // Lançamento é a data do primeiro commit da pasta no repositório.
  for (const o of Object.values(itens).filter(o => !o.lancamento)) await tentar(async () => {
    const url = `repos/${o.repo}/commits?per_page=1&path=${encodeURIComponent(o.pasta ?? '')}`
    const { dados, ultima } = await github(url)
    const primeiro = ultima ? (await github(`${url}&page=${ultima}`)).dados[0] : dados[0]
    if (!primeiro) throw new Error(`Não achei a pasta ${o.pasta} em ${o.repo}`)
    o.lancamento = primeiro.commit.committer.date.slice(0, 10)
  })
}

async function principal() {
  const tipos = ['skills', 'plugins', 'configs']
  const categorias = tipos.flatMap(subpastas)
  const ias = categorias.flatMap(subpastas)
  // Descrições curtas em português, por nome da skill. Sem entrada aqui, vale a descrição original.
  const resumos = JSON.parse(ler('descricoes.json'))
  // Quem indicou cada item, quando e por quê, por caminho. Itens novos usam o nome e a frase do comando.
  const indicacoes = existsSync(join(raiz, 'indicacoes.json')) ? JSON.parse(ler('indicacoes.json')) : {}
  const args = process.argv.slice(2), corte = args.includes('--porque') ? args.indexOf('--porque') : args.length
  const pessoa = args.slice(0, corte).join(' ').trim(), porque = args.slice(corte + 1).join(' ').trim()
  let novos = 0
  const origens = JSON.parse(ler('origens.json'))
  await atualizarOrigens(origens)
  const itens = {}
  for (const p of ias.flatMap(subpastas)) {
    const readme = existsSync(join(raiz, p, 'README.md')) ? ler(`${p}/README.md`).trim() : ''
    const skill = existsSync(join(raiz, p, 'SKILL.md')) ? ler(`${p}/SKILL.md`) : ''
    const desc = (skill && resumos[p.split('/').pop()]) || descricao(skill) || readme.split('\n')[0]
    if (!desc) console.warn(`Aviso: ${p} está sem descrição (crie um SKILL.md ou README.md).`)
    if (!indicacoes[p] && pessoa) {
      indicacoes[p] = { pessoa, em: new Date().toISOString(), ...(porque && { porque }) }
      novos++
    }
    if (!indicacoes[p]) console.warn(`Aviso: ${p} está sem indicação (rode node build.cjs SEU-NOME).`)
    const [tipo, , , nome] = p.split('/'), origem = origens.itens[`${tipo}/${nome}`]
    itens[p] = { desc, repo: origem?.repo, estrelas: origens.estrelas[origem?.repo]?.total, lancamento: origem?.lancamento, indicou: indicacoes[p]?.pessoa ?? '', em: indicacoes[p]?.em, porque: indicacoes[p]?.porque, skill: !!skill, readme: skill ? '' : readme.split('\n').slice(1).join('\n').trim(), arquivos: arquivos(p) }
  }
  const pastas = [...tipos, ...categorias, ...ias]
  if (porque && !novos) console.warn('Aviso: a frase não foi usada, porque não há item novo. Para um item antigo, edite "porque" em indicacoes.json.')
  writeFileSync(join(raiz, 'indicacoes.json'), JSON.stringify(indicacoes, null, 1) + '\n')
  writeFileSync(join(raiz, 'origens.json'), JSON.stringify(origens, null, 1) + '\n')
  writeFileSync(join(raiz, 'dados.js'), `window.BIBLIOTECA = ${JSON.stringify({ pastas, itens, temas: JSON.parse(ler('temas.json')) }, null, 1)}\n`)
  console.log(`${Object.keys(itens).length} itens em dados.js`)
}
principal()
