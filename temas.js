// Visual de cada tema: cor da pasta, cor do texto, textura e desenho.
// Tema novo aparece sozinho: usa um visual pronto que combine com o nome ou ganha um gerado.
const NOMES_TEMA = window.BIBLIOTECA?.temas ?? {}
const TRAMAS = {
  pontos: 'radial-gradient(currentColor 1.7px, #0000 2px) 0 0 / 13px 13px',
  linhas: 'repeating-linear-gradient(0deg, currentColor 0 2px, #0000 2px 12px)',
  aneis: 'radial-gradient(circle, #0000 5px, currentColor 5.5px 7px, #0000 7.5px) 0 0 / 26px 26px',
  quadros: 'linear-gradient(currentColor 1.5px, #0000 0) 0 0 / 18px 18px, linear-gradient(90deg, currentColor 1.5px, #0000 0) 0 0 / 18px 18px',
  diagonais: 'repeating-linear-gradient(115deg, currentColor 0 2px, #0000 2px 11px)',
  tracos: 'radial-gradient(ellipse 7px 1.2px, currentColor 95%, #0000) 0 0 / 20px 11px',
  ondas: 'repeating-radial-gradient(circle at 100% 100%, currentColor 0 2px, #0000 2px 15px)',
  grade: 'repeating-linear-gradient(45deg, currentColor 0 2px, #0000 2px 12px), repeating-linear-gradient(-45deg, currentColor 0 2px, #0000 2px 12px)',
  xadrez: 'conic-gradient(currentColor 25%, #0000 0 50%, currentColor 0 75%, #0000 0) 0 0 / 26px 26px',
}

const TEMAS = {
  design: { nome: 'Design', cor: '#6fd6a4', tinta: '#0c2118', 
    trama: TRAMAS.pontos,
    svg: '<g transform="rotate(-9 34 80)"><rect x="20" y="14" width="26" height="130" rx="3" fill="#f3d37a"/><path d="M20 26h9M20 36h14M20 46h9M20 56h14M20 66h9M20 76h14M20 86h9"/></g><g transform="rotate(3 62 80)"><path d="M54 34h16v110H54z" fill="#f0ab8b"/><path d="M62 34v110" opacity=".45"/><path d="m54 34 8-24 8 24z" fill="#fbe9d2"/><path d="m59 19 3-9 3 9z" fill="#10241b"/></g><g transform="rotate(13 92 80)"><rect x="87" y="50" width="11" height="96" rx="4" fill="#a5c3ff"/><rect x="85" y="38" width="15" height="15" fill="#dfe8e3"/><path d="M85 43h15M85 48h15" stroke-width="1.5"/><path d="M85 38c-5-12 5-17 7-31 4 13 13 19 8 31z" fill="#2f8f66"/><path d="M92 18v18" stroke="#8fe0b8" stroke-width="2"/></g>' },
  codigo: { nome: 'Código', cor: '#1f6b4c', tinta: '#eefaf3', 
    trama: TRAMAS.linhas,
    svg: '<rect x="4" y="16" width="112" height="126" rx="9" fill="#16281f"/><path d="M4 36V25a9 9 0 0 1 9-9h94a9 9 0 0 1 9 9v11z" fill="#dcebe2"/><g stroke="none"><circle cx="16" cy="26" r="4" fill="#ef8d77"/><circle cx="28" cy="26" r="4" fill="#f3d37a"/><circle cx="40" cy="26" r="4" fill="#58bd8a"/><rect x="54" y="22" width="50" height="8" rx="4" fill="#a9c4b5"/></g><g stroke-width="5"><path d="m15 48 6 5-6 5" stroke="#f3d37a" stroke-width="3.5"/><path d="M30 53h26" stroke="#6fd6a4"/><path d="M66 53h30" stroke="#a5c3ff"/><path d="M30 67h14" stroke="#f0ab8b"/><path d="M54 67h34" stroke="#dcebe2"/><path d="M40 81h40" stroke="#6fd6a4"/><path d="M40 95h22" stroke="#e3b0e8"/><path d="M72 95h20" stroke="#dcebe2"/><path d="M30 109h30" stroke="#a5c3ff"/></g>' },
  agentes: { nome: 'Agentes', cor: '#b9e08f', tinta: '#16260f', 
    trama: TRAMAS.aneis,
    svg: '<path d="M60 24V11"/><circle cx="60" cy="8" r="6" fill="#ef8d77"/><path d="M8 52h12v24H8zM100 52h12v24h-12z" fill="#7f9c8c"/><rect x="18" y="24" width="84" height="72" rx="18" fill="#e4efe8"/><path d="M27 34c4-4 8-4 14-4" stroke="#fff" stroke-width="4"/><rect x="28" y="42" width="64" height="32" rx="14" fill="#16281f"/><g stroke="none"><circle cx="46" cy="58" r="7" fill="#6fd6a4"/><circle cx="74" cy="58" r="7" fill="#6fd6a4"/><circle cx="48" cy="56" r="2.5" fill="#fff"/><circle cx="76" cy="56" r="2.5" fill="#fff"/></g><path d="M50 84h20M55 81v6M60 81v6M65 81v6" stroke-width="2"/><path d="M48 96h24v9H48z" fill="#7f9c8c"/><rect x="22" y="105" width="76" height="40" rx="10" fill="#cfe0d5"/><circle cx="40" cy="120" r="5" fill="#f3d37a"/><path d="M56 118h28M56 126h18"/>' },
  planejamento: { nome: 'Planejamento', cor: '#1b6664', tinta: '#ecfaf8', 
    trama: TRAMAS.quadros,
    svg: '<path d="m4 32 36-12 38 12 38-12v114H4z" fill="#e8f1dc"/><path d="m40 20 38 12v112H40z" fill="#cfe2c1" stroke="none"/><path d="M40 20v120M78 32v110" stroke-width="2" opacity=".5"/><path d="M4 74c16-12 26 8 40 0s20-14 34-6 24 2 38-6v18c-14 8-24 12-38 6s-20-2-34 6-24-12-40 0z" fill="#8fc6e8" stroke="none"/><path d="M4 32l36-12 38 12 38-12v114"/><path d="M18 112c8-14 26-6 30-24s12-22 32-20" stroke="#d9644c" stroke-dasharray="6 6" stroke-width="3.5"/><path d="M13 107l10 10M23 107l-10 10" stroke="#d9644c" stroke-width="3.5"/><path d="M84 66C74 50 68 44 68 32a16 16 0 0 1 32 0c0 12-6 18-16 34z" fill="#ef8d77"/><circle cx="84" cy="32" r="6" fill="#fff"/>' },
  escrita: { nome: 'Escrita', cor: '#d5ebda', tinta: '#15291e', 
    trama: TRAMAS.diagonais,
    svg: '<path d="M20 98h56l6 14v32H14v-32z" fill="#2f5f7a"/><path d="M14 118h68v18H14z" fill="#f0f7f2"/><path d="M24 127h34" stroke-width="2"/><rect x="26" y="86" width="44" height="13" rx="3" fill="#f3d37a"/><path d="M48 92C50 62 60 22 106 4c6 34-12 66-46 70z" fill="#a8dcc0"/><path d="M60 74c34-4 52-36 46-70C92 24 72 44 60 74z" fill="#6fbf95" stroke="none"/><path d="M48 92C50 62 60 22 106 4c6 34-12 66-46 70M48 92C58 60 78 32 106 4"/><path d="m66 53 2-18M76 40l3-17M64 57l22-2M75 42l25-4" stroke-width="2"/>' },
  documentos: { nome: 'Documentos', cor: '#9fd4d0', tinta: '#0d2624', 
    trama: TRAMAS.tracos,
    svg: '<g transform="rotate(7 70 80)"><path d="M34 22h72v122H34z" fill="#bcd6cd"/></g><path d="M14 14h60l24 24v106H14z" fill="#fbfdfb"/><path d="M74 14v24h24z" fill="#c8ddd2"/><path d="M26 30h34M26 40h24" stroke-width="3.5"/><path d="M26 88h60" stroke-width="2"/><path d="M31 70h10v18H31z" fill="#6fd6a4"/><path d="M46 60h10v28H46z" fill="#f3d37a"/><path d="M61 52h10v36H61z" fill="#f0ab8b"/><path d="M76 64h8v24h-8z" fill="#a5c3ff"/><path d="M26 102h56M26 112h44" stroke-width="2.5" opacity=".5"/><path d="M52 4a7 7 0 0 0-14 0v20a5 5 0 0 0 10 0V8" stroke="#5f7d8f" stroke-width="3"/>' },
  'dia-a-dia': { nome: 'Dia a dia', cor: '#5fae5a', tinta: '#07170a', 
    trama: TRAMAS.ondas,
    svg: '<path d="m28 124-10 16M92 124l10 16" stroke-width="6"/><path d="M22 44a18 18 0 0 1 28-22z" fill="#ef8d77"/><path d="M98 44a18 18 0 0 0-28-22z" fill="#ef8d77"/><path d="M60 24V12M52 10h16" stroke-width="4"/><circle cx="60" cy="80" r="50" fill="#f3d37a"/><circle cx="60" cy="80" r="38" fill="#fbfdfb"/><path d="M60 48v6M60 106v6M28 80h6M86 80h6M37 57l4 4M83 57l-4 4M37 103l4-4M83 103l-4-4"/><path d="M60 80V60M60 80l15 9" stroke-width="4"/><path d="m60 80-12 14" stroke="#d9644c" stroke-width="2"/><circle cx="60" cy="80" r="4" fill="#10241b"/><path d="M20 66c3-10 8-17 16-22" stroke="#fff3cf" stroke-width="4"/>' },
  geral: { nome: 'Geral', cor: '#3a5446', tinta: '#eefaf3', 
    trama: TRAMAS.grade,
    svg: '<g transform="rotate(-16 36 80)"><path d="M28 60h16v86H28z" fill="#a9c0b4"/><path d="M20 20v20c0 9 6 14 8 20h16c2-6 8-11 8-20V20l-9-7v21H29V13z" fill="#c9dad0"/><path d="M36 70v50" opacity=".5"/></g><g transform="rotate(12 86 80)"><path d="M82 10h8v52h-8z" fill="#dfe8e3"/><path d="M80 10h12l-3-8h-6z" fill="#dfe8e3"/><rect x="74" y="60" width="24" height="86" rx="9" fill="#ef8d77"/><path d="M82 72v50M90 72v50" opacity=".5"/><rect x="77" y="54" width="18" height="9" rx="2" fill="#f3d37a"/></g>' },

  // Temas prontos para quando aparecer uma skill deles. "palavras" são começos de palavra que levam a este visual.
  musica: { nome: 'Música', cor: '#8f82c9', tinta: '#15102b', trama: TRAMAS.ondas, palavras: ['music', 'audio', 'som', 'voz', 'podcast'],
    svg: '<circle cx="60" cy="52" r="46" fill="#1a2b24"/><g stroke="#5b7a6a" stroke-width="1.5"><circle cx="60" cy="52" r="37"/><circle cx="60" cy="52" r="29"/></g><circle cx="60" cy="52" r="16" fill="#ef8d77"/><circle cx="60" cy="52" r="3" fill="#10241b"/><path d="M26 34a40 40 0 0 1 15-16" stroke="#cfe0d5"/><rect x="6" y="70" width="108" height="76" rx="4" fill="#f3d37a"/><path d="M50 114V88l28-7v26" stroke-width="4"/><ellipse cx="43" cy="114" rx="8" ry="6" fill="#10241b"/><ellipse cx="71" cy="107" rx="8" ry="6" fill="#10241b"/>' },
  video: { nome: 'Vídeo', cor: '#2f4f74', tinta: '#eef5fc', trama: TRAMAS.linhas, palavras: ['video', 'filme', 'cinema', 'youtube', 'anima', 'edicao'],
    svg: '<g transform="rotate(-13 10 50)"><rect x="8" y="28" width="104" height="21" fill="#fbfdfb"/><path d="m16 49 14-21h16L32 49zM48 49l14-21h16L64 49zM80 49l14-21h16L96 49z" fill="#10241b" stroke="none"/><rect x="8" y="28" width="104" height="21"/></g><rect x="8" y="50" width="104" height="96" rx="4" fill="#dfe8e3"/><path d="M8 70h104M46 50v20M80 50v20" stroke-width="2"/><path d="m48 80 30 17-30 17z" fill="#ef8d77"/>' },
  foto: { nome: 'Foto', cor: '#93bbdc', tinta: '#0d2133', trama: TRAMAS.pontos, palavras: ['foto', 'image', 'imagem', 'imagens', 'camera'],
    svg: '<path d="M36 46 44 28h32l8 18z" fill="#c9dad0"/><rect x="4" y="44" width="112" height="84" rx="12" fill="#e4efe8"/><path d="M4 66h112v36H4z" fill="#2f5f4a"/><rect x="14" y="51" width="16" height="9" rx="3" fill="#f3d37a"/><circle cx="102" cy="55" r="4" fill="#ef8d77"/><circle cx="60" cy="86" r="31" fill="#cfe0d5"/><circle cx="60" cy="86" r="22" fill="#16281f"/><circle cx="60" cy="86" r="12" fill="#a5c3ff"/><circle cx="54" cy="80" r="4" fill="#fff" stroke="none"/>' },
  financas: { nome: 'Finanças', cor: '#cdb95c', tinta: '#241f07', trama: TRAMAS.quadros, palavras: ['financ', 'dinheiro', 'invest', 'contab', 'cripto', 'imposto'],
    svg: '<rect x="14" y="10" width="92" height="62" rx="5" fill="#8fd0a6" transform="rotate(-8 60 40)"/><circle cx="60" cy="41" r="16" fill="#dff2e5"/><path d="M60 32v18M65 35c-7-5-13 3-5 6s2 11-6 5" stroke-width="2.5"/><g fill="#f3d37a"><rect x="8" y="112" width="36" height="12" rx="5"/><rect x="8" y="100" width="36" height="12" rx="5"/><rect x="10" y="88" width="36" height="12" rx="5"/><rect x="42" y="112" width="36" height="12" rx="5"/><rect x="44" y="100" width="36" height="12" rx="5"/><rect x="77" y="112" width="36" height="12" rx="5"/><rect x="78" y="100" width="36" height="12" rx="5"/><rect x="76" y="88" width="36" height="12" rx="5"/><rect x="78" y="76" width="36" height="12" rx="5"/><rect x="8" y="124" width="106" height="20"/></g>' },
  jogos: { nome: 'Jogos', cor: '#5b63b5', tinta: '#f3f4ff', trama: TRAMAS.xadrez, palavras: ['jogo', 'game', 'unity', 'godot'],
    svg: '<path d="M60 50V36c0-12 20-8 20-20V2" stroke-width="5"/><path d="M32 48h56c18 0 26 20 28 50 1 22-18 26-28 10l-7-11H39l-7 11c-10 16-29 12-28-10 2-30 10-50 28-50z" fill="#dfe8e3"/><path d="M28 62h10v9h9v10h-9v9H28v-9h-9V71h9z" fill="#2f5f4a"/><circle cx="86" cy="64" r="6" fill="#ef8d77"/><circle cx="98" cy="76" r="6" fill="#f3d37a"/><circle cx="74" cy="76" r="6" fill="#6fd6a4"/><circle cx="86" cy="88" r="6" fill="#a5c3ff"/><path d="M54 62h10" stroke-width="4"/>' },
  marketing: { nome: 'Marketing', cor: '#e29c7f', tinta: '#2e1409', trama: TRAMAS.ondas, palavras: ['market', 'venda', 'anuncio', 'social', 'propaganda', 'seo', 'instagram'],
    svg: '<path d="m30 86 9 42h17l-8-42z" fill="#a9c0b4"/><path d="M18 56h24l46-32v94L42 88H18a10 10 0 0 1-10-10V66a10 10 0 0 1 10-10z" fill="#fbfdfb"/><path d="M42 56v32" stroke-width="2"/><path d="M8 66a10 10 0 0 1 10-10h10v32H18A10 10 0 0 1 8 78z" fill="#6fd6a4"/><ellipse cx="88" cy="71" rx="10" ry="47" fill="#2f5f4a"/><path d="m104 48 12-9M107 71h11M104 94l12 9" stroke-width="4"/>' },
  dados: { nome: 'Dados', cor: '#266a78', tinta: '#eefafc', trama: TRAMAS.quadros, palavras: ['dado', 'data', 'sql', 'estatist', 'grafico', 'analis'],
    svg: '<path d="M14 26v96c0 9 20 16 46 16s46-7 46-16V26z" fill="#a5c3ff"/><path d="M14 58c0 9 20 16 46 16s46-7 46-16M14 90c0 9 20 16 46 16s46-7 46-16"/><ellipse cx="60" cy="26" rx="46" ry="16" fill="#dbe6ff"/><g fill="#6fd6a4"><circle cx="30" cy="56" r="4"/><circle cx="30" cy="88" r="4"/></g><g fill="#f3d37a"><circle cx="44" cy="60" r="4"/><circle cx="44" cy="92" r="4"/></g><path d="M66 63h24M66 95h24" stroke-width="2.5"/>' },
  seguranca: { nome: 'Segurança', cor: '#24513f', tinta: '#ecf8f1', trama: TRAMAS.grade, palavras: ['seguranca', 'security', 'senha', 'privacidade', 'hacker'],
    svg: '<path d="m60 6 48 16v44c0 34-22 58-48 72-26-14-48-38-48-72V22z" fill="#8fd0a6"/><path d="M60 6v132C34 124 12 100 12 66V22z" fill="#c4e6d0"/><path d="m60 6 48 16v44c0 34-22 58-48 72-26-14-48-38-48-72V22z"/><path d="M46 62V50a14 14 0 0 1 28 0v12" stroke-width="6"/><rect x="36" y="60" width="48" height="38" rx="6" fill="#f3d37a"/><circle cx="60" cy="76" r="5" fill="#10241b"/><path d="M60 78v10" stroke-width="4"/>' },
  estudo: { nome: 'Estudo', cor: '#aec46f', tinta: '#1b230a', trama: TRAMAS.diagonais, palavras: ['estud', 'educa', 'escola', 'aula', 'curso', 'ensino', 'idioma', 'ingles'],
    svg: '<path d="M30 40v22c14 12 46 12 60 0V40" fill="#2f5f4a"/><path d="M60 10 116 34 60 58 4 34z" fill="#3f7d61"/><path d="M60 34 104 42v26" stroke="#f3d37a" stroke-width="3.5"/><circle cx="104" cy="72" r="5" fill="#f3d37a"/><rect x="14" y="80" width="88" height="20" rx="3" fill="#ef8d77"/><path d="M24 80v20M30 80v20" stroke-width="2"/><rect x="22" y="100" width="88" height="22" rx="3" fill="#a5c3ff"/><path d="M94 100v22M100 100v22" stroke-width="2"/><rect x="10" y="122" width="94" height="24" rx="3" fill="#f3d37a"/>' },
  saude: { nome: 'Saúde', cor: '#e2a9a6', tinta: '#2e1010', trama: TRAMAS.pontos, palavras: ['saude', 'medic', 'treino', 'academia', 'exercicio', 'bem-estar'],
    svg: '<path d="M60 134C12 98 2 74 8 48c7-28 42-30 52-4 10-26 45-24 52 4 6 26-4 50-52 86z" fill="#ef7d72"/><path d="M20 54c2-11 9-16 17-17" stroke="#fff" stroke-width="5"/><path d="M8 78h28l8-18 13 36 10-26 6 8h39" stroke="#fff" stroke-width="5"/>' },
  receitas: { nome: 'Receitas', cor: '#dcae66', tinta: '#2b1b05', trama: TRAMAS.xadrez, palavras: ['receita', 'cozinha', 'comida', 'culinaria', 'gastronomia'],
    svg: '<path d="M40 34c-8-9 8-13 0-26M60 34c-8-9 8-13 0-26M80 34c-8-9 8-13 0-26" stroke="#fff" stroke-width="4"/><path d="M4 82h14v16H4zM102 82h14v16h-14z" fill="#7f9c8c"/><path d="M16 68h88v62a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12z" fill="#3f7d61"/><path d="M26 80v34" stroke="#8fd0a6" stroke-width="4"/><path d="M12 66c2-14 24-20 48-20s46 6 48 20z" fill="#8fd0a6"/><circle cx="60" cy="42" r="6" fill="#f3d37a"/>' },
  viagem: { nome: 'Viagem', cor: '#62b5b3', tinta: '#06211f', trama: TRAMAS.linhas, palavras: ['viage', 'viaja', 'turis', 'hotel', 'mapa'],
    svg: '<path d="M44 40V16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v24" stroke-width="6"/><rect x="10" y="38" width="100" height="106" rx="12" fill="#ef8d77"/><path d="M28 38v106M92 38v106" stroke-width="7" stroke="#b85f4c"/><path d="M28 38v106M92 38v106" stroke-width="1.5"/><rect x="10" y="38" width="100" height="106" rx="12"/><circle cx="60" cy="72" r="17" fill="#a5c3ff"/><path d="M43 72h34M60 55c-10 10-10 24 0 34 10-10 10-24 0-34" stroke-width="2"/><path d="M44 102h32v14H44z" fill="#f3d37a" transform="rotate(-6 60 109)"/>' },
  ciencia: { nome: 'Ciência', cor: '#8fcf9d', tinta: '#0b2312', trama: TRAMAS.aneis, palavras: ['cienc', 'pesquisa', 'quimic', 'fisica', 'biolog', 'matematic'],
    svg: '<path d="M48 14v38L14 122a14 14 0 0 0 13 20h66a14 14 0 0 0 13-20L72 52V14z" fill="#f0f7f2"/><path d="M34 84c12-8 20 8 32 0 8-5 14-3 20 0l19 38a14 14 0 0 1-12 20H27a14 14 0 0 1-13-20z" fill="#b69be0"/><path d="M48 14v38L14 122a14 14 0 0 0 13 20h66a14 14 0 0 0 13-20L72 52V14"/><rect x="42" y="6" width="36" height="10" rx="4" fill="#a9c0b4"/><g fill="#efe6ff"><circle cx="46" cy="106" r="6"/><circle cx="66" cy="98" r="4"/><circle cx="76" cy="116" r="7"/></g>' },
  '3d': { nome: '3D', cor: '#4d6178', tinta: '#f1f6fb', trama: TRAMAS.quadros, palavras: ['3d', 'blender', 'modelag', 'maquete', 'arquitet', 'sketchup', 'impressao'],
    svg: '<path d="M60 10 110 38 60 66 10 38z" fill="#c4e6d0"/><path d="M10 38 60 66v62L10 100z" fill="#6fbf95"/><path d="M110 38 60 66v62l50-28z" fill="#3f7d61"/><path d="M35 52v62M10 69l50 28M85 52v62M110 69 60 97M35 24l50 28M85 24 35 52" stroke-width="1.5" opacity=".6"/><g fill="#f3d37a"><circle cx="60" cy="10" r="5"/><circle cx="10" cy="38" r="5"/><circle cx="110" cy="38" r="5"/><circle cx="60" cy="66" r="5"/></g>' },
  web: { nome: 'Web', cor: '#82b5cc', tinta: '#0a2230', trama: TRAMAS.quadros, palavras: ['web', 'site', 'internet', 'navegador', 'browser', 'front'],
    svg: '<circle cx="60" cy="62" r="52" fill="#a5d4f0"/><path d="M22 28c14-2 26 6 24 18s-16 8-18 20 8 14 4 26c-12-6-24-18-24-32 0-12 6-24 14-32zM74 12c18 4 32 18 37 36-10 6-16-4-26 0s-20 2-20-10 12-12 9-26zM76 74c10-6 26-2 32 4-6 18-18 30-34 35-4-10 4-14 0-22s-6-12 2-17z" fill="#8fd0a6" stroke-width="2"/><circle cx="60" cy="62" r="52"/><path d="m64 66 14 44 9-15 17-3z" fill="#fbfdfb"/>' },
  negocios: { nome: 'Negócios', cor: '#6b5746', tinta: '#fbf4ec', trama: TRAMAS.diagonais, palavras: ['negocio', 'empresa', 'trabalho', 'gestao', 'rh', 'juridico', 'direito', 'contrato'],
    svg: '<path d="M42 40V26a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v14" stroke-width="6"/><rect x="4" y="38" width="112" height="100" rx="10" fill="#c98f5c"/><path d="M4 74c30 16 82 16 112 0V48a10 10 0 0 0-10-10H14A10 10 0 0 0 4 48z" fill="#dfa873"/><rect x="49" y="76" width="22" height="20" rx="3" fill="#f3d37a"/><path d="M60 83v6"/><path d="M14 48h20" stroke="#f8d9b8" stroke-width="4"/>' },
}

// Tema sem visual próprio: cor e textura saem do nome (sempre as mesmas) e o desenho é um bloco com a inicial.
const CORES_TEMA = [['#7fc7a4', '#0c2118'], ['#2d6a5a', '#eefaf3'], ['#a3b7e0', '#101c38'], ['#d9b36c', '#2a1c05'], ['#5a4f86', '#f5f2ff'], ['#d99a9a', '#2e1010'], ['#4a7a3a', '#f2faee'], ['#7ec0cc', '#07232a']]
function temaGerado(id) {
  const n = [...id].reduce((s, c) => (s * 31 + c.codePointAt(0)) >>> 0, 7), tramas = Object.values(TRAMAS)
  const [cor, tinta] = CORES_TEMA[(n >>> 9) % CORES_TEMA.length]
  return { cor, tinta, trama: tramas[(n >>> 16) % tramas.length], inicial: true,
    svg: '<path d="M14 40 34 20h76L92 40z" fill="#fff3cf"/><path d="M92 40l18-20v84l-18 22z" fill="#c9a548"/><rect x="14" y="40" width="78" height="86" rx="5" fill="#f3d37a"/><rect x="24" y="50" width="58" height="66" rx="4" fill="#fbfdfb"/><text x="53" y="100" text-anchor="middle" fill="#10241b" stroke="none" font-size="50" font-weight="700"></text>' }
}
const nomeDoId = id => (id[0].toUpperCase() + id.slice(1)).replaceAll('-', ' ')
const visuais = new Map()
function tema(id) {
  if (visuais.has(id)) return visuais.get(id)
  const pronto = Object.hasOwn(TEMAS, id) ? TEMAS[id] : null
  const partes = id.split('-')
  const parecido = pronto ?? Object.values(TEMAS).find(t => t.palavras?.some(p => partes.some(x => x.startsWith(p))))
  const visual = { ...(parecido ?? temaGerado(id)), nome: pronto?.nome ?? (Object.hasOwn(NOMES_TEMA, id) ? NOMES_TEMA[id] : nomeDoId(id)) }
  visuais.set(id, visual)
  return visual
}
