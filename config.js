/*
 * Configuração do site de capacitação – NEP/NSP/CCIH HOSPESC
 * Edite este arquivo direto no GitHub (ícone de lápis) quando precisar.
 */
window.CONFIG = {
  // Nome que aparece no topo
  titulo: 'Educação Permanente',
  subtitulo: 'NSP · CCIH · NEP – Hospital dos Pescadores',

  // Banco de dados (Supabase) que registra as avaliações e calcula os indicadores.
  // Copie de Supabase > Project Settings > API: "Project URL" e a chave "anon public".
  // Enquanto estiverem vazios, o site funciona sem avaliação online e sem indicadores.
  supabase: {
    url: 'https://icxajdadgutfnrrlzkqp.supabase.co',
    chave: 'sb_publishable_jPSi0QTkOYnmlq6U7OeqFA_pY3R_snX'
  },

  // O conteúdo dos treinamentos fica em dados/conteudo.json (não depende de planilha).

  // Pasta do Drive com os documentos publicados (página Biblioteca)
  pastaBiblioteca: '1TxIK02KeiDPWtfO3-sIuIjm7xoLtAzXw',

  // Nota mínima exibida no site
  notaMinima: 70,

  // Contato exibido no rodapé
  contato: 'Dúvidas: procure o NEP ou o NSP do HOSPESC.'
};
