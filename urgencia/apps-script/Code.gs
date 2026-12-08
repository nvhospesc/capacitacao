/**
 * NEP HOSPESC — Enfermagem em Urgência e Emergência
 * Google Apps Script · Web App
 *
 * ARQUIVOS DO PROJETO (crie nesta ordem)
 *   1. Code.gs       → doGet, getConteudo e identidade visual
 *   2. Conteudo1.gs  → Cardiologia, Neurologia, Clínicas
 *   3. Conteudo2.gs  → Trauma, Psiquiatria, Legislação
 *   4. Conteudo3.gs  → Questões, casos, mapas
 *   5. Simulador.gs  → dados dos 5 casos do simulador
 *   6. index         → interface + motor do simulador (HTML)
 *
 * PUBLICAR
 *   Implantar > Nova implantação > App da Web
 *   Executar como: Eu | Acesso: Qualquer pessoa
 */

function doGet(e) {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('NEP HOSPESC · Enfermagem em Urgência e Emergência')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(nome) {
  return HtmlService.createHtmlOutputFromFile(nome).getContent();
}

function getConteudo() {
  return {
    atualizadoEm: '2026-12-04',
    atualizadoPor: 'NEP HOSPESC',
    marca: identidadeHospesc(),
    abas: [].concat(
      abaCardiologia(),
      abaNeurologia(),
      abaClinicas(),
      abaTrauma(),
      abaPsiquiatria(),
      abaLegislacao()
    ),
    questoes: questoesConcurso(),
    casos: casosClinicos(),
    mapas: mapasMentais(),
    simulador: simuladorDados()
  };
}

/* ---------- IDENTIDADE VISUAL ---------- */

function identidadeHospesc() {
  return {
    instituicao: 'HOSPESC',
    nomeCompleto: 'Hospital dos Pescadores',
    setor: 'NEP · Núcleo de Educação Permanente',
    titulo: 'Enfermagem em Urgência e Emergência',
    subtitulo: 'Material didático do NEP HOSPESC · pós-graduação',
    aviso: 'Conteúdo educacional do Núcleo de Educação Permanente do Hospital dos Pescadores. ' +
           'Não substitui protocolos institucionais nem julgamento clínico.',
    cores: {
      azul: '#004a9d',
      azulClaro: '#00a2e8',
      vermelho: '#d02026',
      vermelhoEscuro: '#b31920',
      branco: '#ffffff',
      creme: '#fdfaf4',
      telaMonitor: '#0a1220',
      tracoEcg: '#3ddc84',
      tracoPletismo: '#00a2e8',
      tracoCapno: '#ffb020'
    }
  };
}