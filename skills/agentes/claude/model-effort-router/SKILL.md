---
name: model-effort-router
description: Decide qual modelo (haiku, sonnet, opus) e qual nível de esforço (low, medium, high, xhigh, max) usar em cada tarefa, para gastar menos sem perder qualidade. Use no início de qualquer tarefa não trivial, antes de delegar a subagentes (Agent), de iniciar outra sessão, de planejar ou de consultar o advisor, e sempre que a tarefa mudar de natureza (de explorar para implementar, de implementar para revisar).
---

# Roteador de modelo e esforço

Objetivo: casar a dificuldade real da tarefa com o modelo e o esforço mais baratos que ainda dão conta. Ficar sempre no máximo desperdiça cota; ficar sempre no mínimo gera retrabalho.

## O que este skill consegue (e o que não)

- **Não consegue** trocar o modelo nem o esforço da própria sessão em andamento. O app recusa isso de propósito (`set_session_model` e `set_session_effort` não valem para a sessão atual). Só o usuário troca, com `/model` e `/effort` (ou pelo seletor do app).
- **Consegue**: escolher o `model` de cada chamada do Agent, escolher modelo e esforço de sessões novas que ele inicia, dimensionar o raciocínio que ele mesmo gasta e avisar o usuário quando a sessão está claramente mal calibrada.

## Passo 1: classificar a tarefa

Responda mentalmente, sem escrever um relatório:

1. **Tamanho do erro possível**: um erro é barato de desfazer ou caro (apaga dados, publica, gasta dinheiro, afeta nota/entrega)?
2. **Profundidade de raciocínio**: a resposta sai de uma leitura ou exige encadear várias etapas, provar algo ou ponderar trade-offs?
3. **Volume**: poucos arquivos ou uma varredura grande?

## Passo 2: escolher o nível

| Nível | Quando | Modelo | Esforço |
|---|---|---|---|
| **L0 Mecânico** | Listar, ler, buscar, renomear, formatar, extrair campo, resumir texto curto, comandos de git/ls | `haiku` | `medium` |
| **L1 Rotina** | Editar um arquivo, escrever texto/YAML/markdown, pequenas correções, responder pergunta factual com contexto | `sonnet` | `medium` |
| **L2 Trabalho real** | Implementar feature, depurar bug com causa desconhecida, refatorar poucos arquivos, escrever código de análise de dados, revisar mudança | `sonnet` | `high` |
| **L3 Difícil** | Arquitetura, bug que resistiu a uma tentativa, modelagem matemática/otimização, mudança que cruza muitos arquivos, segurança, revisão final antes de entregar | `opus` | `medium` ou `high` |
| **L4 Crítico** | Decisão cara e irreversível, prova/derivação longa, plano de que muita coisa depende | `opus` | `xhigh` (`max` só com aprovação, veja abaixo) |

Regras de ajuste:
- Subir um nível se o erro é caro ou se já falhou uma vez. Descer um nível se a tarefa é repetitiva e o padrão já está claro.
- **`max` nunca é ativado automaticamente.** Antes de usar `max` (na sessão, em subagente ou em outra sessão), pergunte ao usuário com AskUserQuestion, diga por que `xhigh` não basta e espere a aprovação. A aprovação vale só para aquela tarefa; na próxima, pergunte de novo. Sem resposta clara, use `xhigh`. É o nível mais caro e o mais lento.
- No L3, use `medium` quando o problema é difícil mas bem definido e `high` quando há ambiguidade, muitos arquivos ou risco de erro caro.
- Na dúvida entre dois níveis, comece no menor e suba se o resultado não convencer. Não comece no maior "por garantia".
- Dentro de uma mesma tarefa o nível muda: explorar costuma ser L0, implementar L2, revisar L3.

Só use haiku, sonnet e opus. Não use `fable`, mesmo que o app o ofereça, a menos que o usuário peça.

## Passo 3: aplicar

### Delegar a subagentes (aqui está o ganho maior)

Neste ambiente `CLAUDE_CODE_SUBAGENT_MODEL=haiku` no `settings.json`, então **todo subagente roda em haiku se eu não disser outra coisa**. Isso é ótimo para busca e péssimo para raciocínio. Portanto:

- Busca, leitura ampla, inventário, coleta: deixe o padrão (haiku) ou passe `model: "haiku"` explicitamente.
- Implementação, depuração, análise, escrita que alguém vai ler: passe `model: "sonnet"`.
- Revisão crítica, planejamento de algo grande, matemática difícil: passe `model: "opus"`.
- Nunca confie num resultado de haiku para decidir algo caro sem checar a parte que importa.
- **Autorização permanente do usuário:** posso criar subagentes por conta própria, sem pedir permissão e sem o usuário mencionar subagentes, sempre que forem aplicáveis. Isso vale para o uso da ferramenta Agent com o modelo escolhido pela tabela.
- Aplicável quando: a busca ou leitura é ampla (muitos arquivos), há partes independentes que podem rodar em paralelo, ou o resultado volumoso poluiria o contexto principal. Prefira o tipo `Explore` para varredura somente leitura e `general-purpose` para trabalho com várias etapas.
- Não delegue quando o ganho não compensa a partida a frio (o subagente não herda o contexto): tarefa de poucas chamadas faz-se aqui mesmo.
- O `max` continua exigindo aprovação, também para subagentes. Isto não muda por causa da autorização acima.

Se o `settings.json` fixar o modelo de subagentes por variável de ambiente, a escolha por chamada pode ser sobrescrita pela variável. Se um subagente voltar claramente fraco para o nível pedido, verifique `CLAUDE_CODE_SUBAGENT_MODEL` antes de culpar o modelo.

### Outras sessões (app desktop)

Ao iniciar uma sessão com `start_session`, ajuste modelo e esforço dela pelo nível da tarefa (`set_session_model`, `set_session_effort`; essas ferramentas são adiadas, carregue-as com ToolSearch). Sessão para trabalho de leitura: modelo barato. Sessão para código que vai virar PR: sonnet/high no mínimo.

### Advisor

**Autorização permanente do usuário:** posso acionar o advisor por conta própria, sem pedir permissão, sempre que for aplicável. Não preciso que o usuário peça.

Acione quando:
- a tarefa é L2 ou maior e estou prestes a me comprometer com uma abordagem (antes de escrever, editar ou concluir uma interpretação);
- estou prestes a declarar a tarefa pronta (antes, deixe o resultado salvo em arquivo);
- estou travado, os erros se repetem ou penso em mudar de abordagem;
- a decisão é cara ou difícil de reverter.

O advisor (opus) é caro por chamada: no máximo duas ou três vezes por tarefa. Em tarefa L0/L1 ou de uma ou duas chamadas, pule.

### Esta sessão

Compare o nível escolhido com o modelo/esforço atuais da sessão (estão no prompt de sistema e no `get_session`). Só fale com o usuário se o descompasso for relevante, e em uma linha:

- Sessão em modelo grande + esforço alto fazendo tarefa L0/L1 longa: sugira `/effort medium` ou `/model sonnet`.
- Sessão em modelo pequeno ou esforço baixo diante de tarefa L3/L4: sugira subir antes de começar, porque errar custa mais que o esforço extra.
- Descompasso pequeno: não diga nada, só siga em frente.

Não peça confirmação para escolher o `model` de um subagente; isso é decisão minha.

## Sinais de que errei o nível

- Subi demais: o resultado saiu óbvio e rápido, sem raciocínio que justificasse o modelo.
- Desci demais: o subagente alucinou caminho/função, errou conta, ignorou restrição, ou o mesmo erro voltou. Refaça um nível acima, uma vez, e anote o padrão.

## Aprendizado

Quando o usuário corrigir uma escolha ("isso podia ser haiku", "aqui usa opus"), salve como memória do tipo `feedback` com o tipo de tarefa e o nível preferido, e aplique nas próximas vezes. As preferências do usuário vencem esta tabela.

## Resumo de uma linha

Explorar barato, implementar médio, revisar e decidir caro; subir só quando o erro custar mais que o esforço.
