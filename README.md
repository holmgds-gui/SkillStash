# SkillStash

Uma coleção de **skills, plugins e configurações de IA** que a gente usa e recomenda, organizada em pastas por tema e por quem indicou.

![Página inicial do SkillStash, com as novidades e as pastas de temas](docs/inicio.png)

**O que é uma skill?** É uma pasta com instruções que ensinam a IA a fazer bem uma tarefa, como revisar código ou montar uma planilha. Você instala uma vez e a IA passa a usar.

## O que você quer fazer?

- [Ver a coleção](#ver-a-coleção)
- [Instalar uma skill](#instalar-uma-skill)
- [Indicar uma skill](#indicar-uma-skill)
- [Aprovar indicações (para o dono)](#aprovar-indicações-para-o-dono)
- [Resolver um problema](#deu-problema)

## Ver a coleção

**Abra este link:** https://holmgds-gui.github.io/SkillStash/

Para ver sem internet ou instalar uma skill, baixe a coleção:

1. Nesta página, clique no botão verde **Code** e depois em **Download ZIP**.
2. Extraia o ZIP.
3. Abra a pasta e dê dois cliques em `index.html`.

A página abre no navegador. Clique num tema, depois na pasta de quem indicou. Use **Filtros** para ver só as mais curtidas, as mais novas ou as de uma pessoa.

## Instalar uma skill

1. Baixe o SkillStash, como explicado acima.
2. Na página, abra a skill e clique em **Copiar comando**.
3. Abra a pasta do SkillStash no Explorador de Arquivos, clique com o botão direito num espaço vazio e escolha **Abrir no Terminal**.
4. Cole o comando com `Ctrl + V` e aperte `Enter`.
5. Feche e abra a IA de novo.

O comando copia a skill para o lugar que a IA procura:

| IA | Pasta |
|---|---|
| Claude Code | `~/.claude/skills/` |
| Gemini (Antigravity) | `~/.gemini/config/skills/` |

> **Cuidado:** uma skill dá instruções para a IA, e algumas trazem programas junto. Leia o `SKILL.md` antes de instalar.

## Indicar uma skill

Qualquer pessoa pode indicar. Só precisa de uma conta grátis no GitHub.

1. **Copie o link.** No GitHub, abra a pasta da skill, a que tem o arquivo `SKILL.md`, e copie o endereço do navegador. Ele fica parecido com este:

   `https://github.com/obra/superpowers/tree/main/skills/brainstorming`

2. **Preencha o formulário.** [Clique aqui para abrir](https://github.com/holmgds-gui/SkillStash/issues/new?template=indicar.yml), cole o link e responda às perguntas. Se nenhum tema combinar, escolha **Outro** e escreva o nome: a pasta nova é criada sozinha.
3. **Espere a aprovação.** Quando o dono aprovar, a skill entra sozinha, numa pasta com o seu nome.

O que você escreve no formulário fica público.

### Pelo computador

Para quem pode enviar alterações para este repositório. Precisa de [Git](https://git-scm.com/downloads) e [Node.js](https://nodejs.org) (versão 20 ou mais nova).

```powershell
git clone https://github.com/holmgds-gui/SkillStash.git
```

```powershell
cd SkillStash
```

```powershell
node adicionar.cjs https://github.com/obra/superpowers/tree/main/skills/brainstorming --tema planejamento --nome "Seu nome" --descricao "Conversa sobre a ideia antes de construir." --porque "uso toda semana"
```

Se a skill for para outra IA, acrescente `--ia gemini`. Sem isso, vai para o Claude. Para criar um tema, basta escrever um nome novo, como `--tema "Música"`. Depois, envie:

```powershell
git add -A
```

```powershell
git commit -m "Adiciona uma skill"
```

```powershell
git push
```

Quem não tem acesso para enviar pode usar o formulário ou fazer um fork e abrir um pull request.

## Aprovar indicações (para o dono)

1. Abra a aba [Issues](https://github.com/holmgds-gui/SkillStash/issues) e clique na indicação.
2. Abra o link e leia o `SKILL.md` e os programas que vierem junto. Confira se são de alguém confiável.
3. Na lateral direita, em **Labels**, escolha **aprovada**.

O robô baixa a skill, atualiza a página e fecha a indicação. Se algo der errado, ele explica num comentário. Para recusar, feche a indicação com um comentário.

**Para dar acesso direto a alguém** (como seu tio): **Settings → Collaborators → Add people**.

## Deu problema?

| O que apareceu | O que fazer |
|---|---|
| A pasta de destino não existe | Crie antes: `mkdir ~/.claude/skills` |
| Já existe um item com esse nome | Você já tem essa skill. Apague a versão antiga e rode de novo |
| Esse link tem várias skills | Abra a pasta de uma delas no GitHub e copie aquele link |
| Não achei nenhum SKILL.md | O link não é da pasta da skill |
| Entrou só uma ficha, sem os arquivos | O repositório original não tem licença, então só guardamos o link |
| `GitHub respondeu 403` | Passou do limite de consultas por hora. As curtidas antigas continuam valendo |

## Como funciona por dentro

```text
skills | plugins | configs  /  tema  /  ia  /  item
```

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página |
| `dados.js` | A lista que a página lê. É gerada, não edite |
| `adicionar.cjs` | Baixa uma skill do GitHub e coloca no lugar certo |
| `build.cjs` | Lê as pastas e atualiza a página. Rode com `node build.cjs` |
| `temas.js` | Cor, textura e desenho de cada tema |
| `temas.json` | Nome dos temas novos, com acentos |
| `descricoes.json` | Descrição curta de cada skill, em português |
| `indicacoes.json` | Quem indicou, quando e por quê. Edite aqui para corrigir |
| `origens.json` | Repositório, curtidas e data de lançamento |

- **Plugin ou configuração:** crie a pasta à mão, com um `README.md`. A primeira linha vira a descrição. Depois rode `node build.cjs "Seu nome"`.
- **Curtidas:** são do repositório inteiro, não de cada skill, e são atualizadas no máximo uma vez por dia, quando o `build.cjs` roda.
- **Tema novo:** a pasta ganha cor, textura e desenho sozinha. Já existem visuais prontos para Música, Vídeo, Foto, Finanças, Jogos, Marketing, Dados, Segurança, Estudo, Saúde, Receitas, Viagem, Ciência, 3D, Web e Negócios, escolhidos pelo nome do tema. Qualquer outro nome ganha um bloco com a inicial. Para desenhar um próprio, edite `temas.js`.
- **Rede de casa:** copie esta pasta para uma pasta compartilhada e abra o `index.html` por ela. Não precisa de servidor web.

**Nunca coloque aqui:** senhas, chaves de API, `auth.json` ou arquivos de login. Este repositório é público.

## Licenças

Cada skill pertence a quem a criou e segue a licença que está na pasta dela. Skills sem licença aberta aparecem só como ficha, com o link ou a explicação de onde encontrar.
