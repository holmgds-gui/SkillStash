---
name: "app-performance-audit"
description: "Audita e acelera sites e apps lentos com o checklist de 31 pontos (frontend, backend, API, banco, rede, medição). Use ao pedir performance, lentidão ou otimização."
---

# Auditoria de performance de site/app

Base: checklist de 31 pontos do vídeo do @gustagoat.ai ("App lento perde usuário"), reorganizado em categorias. O "Kit de performance" completo do autor (prompts prontos) não faz parte desta skill.

## Como trabalhar
1. Identifique a stack do projeto (leia package.json, estrutura de pastas, config de deploy).
2. Percorra o checklist abaixo e marque cada ponto como OK, FALTA ou N/A, citando arquivo e linha quando possível.
3. Priorize por impacto no usuário (primeira renderização, tempo até interação, tempo de resposta) e esforço.
4. Entregue: tabela de achados, lista priorizada e, se o usuário aprovar, as correções aplicadas.
5. Nunca aplique mudanças sem confirmar antes. Mostre o plano e pergunte.

## Medição (comece aqui)
- Meça antes de otimizar: Lighthouse/Web Vitals no projeto e, em produção, dados de usuários reais (percentil p75, não só a média).
- Rastreie requisições lentas com OpenTelemetry (ou equivalente) para achar o gargalo real.
- Teste em celular fraco e rede lenta (throttling de CPU e rede).

## Frontend
- Skeleton de carregamento no lugar do conteúdo.
- Imagens em WebP ou AVIF, com tamanhos responsivos (srcset).
- Lazy loading em imagens fora da tela.
- Debounce na busca e no autocompletar.
- Dividir o JavaScript por página (code splitting) em vez de um arquivo gigante.
- Carregar scripts de terceiros (chat, analytics, anúncios) depois do conteúdo.
- Virtualizar listas longas (renderizar só o visível).
- Evitar re-render desnecessário (memoização, estado no lugar certo).
- Remover dependências não usadas e reduzir o bundle.
- Atualização otimista da tela (responder antes de o servidor confirmar).
- Hospedar as próprias fontes e limitar os pesos usados.

## API e rede
- Evitar chamadas duplicadas (compartilhar uma requisição entre componentes).
- Paginar resultados em vez de trazer milhares de itens.
- Disparar requisições independentes em paralelo.
- Timeout nas APIs externas, com mensagem e opção de tentar de novo.
- Transmitir respostas de IA token a token (streaming).
- Cache de arquivos estáticos no navegador.
- Servir estáticos por CDN.
- Ativar compressão Brotli ou gzip.

## Backend
- Cache (por exemplo Redis) para dados muito consultados.
- Mandar tarefas lentas (relatórios, e-mails, backups) para uma fila.
- Servidor na mesma região do banco de dados.
- Renderizar no servidor ou no build quando fizer sentido (conteúdo primeiro).
- Balancear o tráfego entre várias instâncias.

## Banco de dados
- Criar índices para as consultas mais comuns.
- Pedir só as colunas necessárias (nada de SELECT *).
- Corrigir consultas N+1 (uma consulta por item).
- Usar pool de conexões.

## Formato do relatório
Tabela com: ponto, status (OK/FALTA/N/A), onde (arquivo:linha), impacto (alto/médio/baixo), esforço. Depois, os 5 ganhos mais rápidos.