/*
 * Gera urgencia/dados.json a partir dos arquivos .gs do Apps Script.
 *
 * Uso (na pasta do repositório):
 *   node urgencia/gerar-dados.js
 *
 * Lê todos os .gs de urgencia/apps-script/, executa getConteudo()
 * e grava o resultado em urgencia/dados.json — o mesmo objeto que o
 * Apps Script entrega à página pelo google.script.run.
 *
 * Se algum arquivo ainda não estiver na pasta (por exemplo Conteudo2.gs
 * ou Conteudo3.gs), as funções dele são trocadas por listas vazias e o
 * script avisa quais faltaram.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const pastaGs = path.join(__dirname, 'apps-script');
const saida = path.join(__dirname, 'dados.json');

const arquivos = fs.readdirSync(pastaGs).filter(f => f.endsWith('.gs')).sort();
let codigo = arquivos.map(f => '// ---- ' + f + '\n' + fs.readFileSync(path.join(pastaGs, f), 'utf8')).join('\n\n');

// Funções que getConteudo() chama e que vêm de cada arquivo
const esperadas = {
  abaCardiologia: 'Conteudo1.gs', abaNeurologia: 'Conteudo1.gs', abaClinicas: 'Conteudo1.gs',
  abaTrauma: 'Conteudo2.gs', abaPsiquiatria: 'Conteudo2.gs', abaLegislacao: 'Conteudo2.gs',
  questoesConcurso: 'Conteudo3.gs', casosClinicos: 'Conteudo3.gs', mapasMentais: 'Conteudo3.gs',
  simuladorDados: 'Simulador.gs', identidadeHospesc: 'Code.gs'
};

const ctx = { HtmlService: {} };
vm.createContext(ctx);
vm.runInContext(codigo, ctx, { filename: 'apps-script' });

const faltando = [];
Object.keys(esperadas).forEach(nome => {
  if (typeof ctx[nome] !== 'function') {
    faltando.push(nome + ' (' + esperadas[nome] + ')');
    vm.runInContext('function ' + nome + '(){ return []; }', ctx);
  }
});

const dados = vm.runInContext('getConteudo()', ctx);
fs.writeFileSync(saida, JSON.stringify(dados, null, 1) + '\n');

console.log('Arquivos lidos: ' + arquivos.join(', '));
console.log('dados.json gravado: ' + dados.abas.length + ' abas, ' + dados.questoes.length + ' questões, ' +
  dados.casos.length + ' casos, ' + dados.mapas.length + ' mapas, ' +
  ((dados.simulador && dados.simulador.casos) || []).length + ' casos no simulador.');
if (faltando.length) {
  console.log('\nATENÇÃO: funções não encontradas (ficaram vazias):\n  - ' + faltando.join('\n  - '));
}
