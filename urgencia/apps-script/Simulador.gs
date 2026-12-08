/**
 * NEP HOSPESC — Simulador atualizado 2025/2026
 * Casos refletem AHA 2025, ATLS 11 e SSC 2026.
 */

function s(fc, pas, pad, spo2, fr, temp, etco2) {
  return { fc: fc, pas: pas, pad: pad, spo2: spo2, fr: fr, temp: temp, etco2: etco2 };
}

function c(rotulo, correta, sinais, ritmo, comentario) {
  return {
    rotulo: rotulo,
    correta: correta,
    sinais: sinais,
    ritmo: ritmo,
    efeito: correta ? 'melhora' : 'piora',
    comentario: comentario
  };
}

function e(pergunta, condutas) {
  return { pergunta: pergunta, condutas: condutas };
}

function simuladorDados() {
  return {
    minutosPorAcao: 1,

    referenciaVentilacao: [
      'Volume corrente 6 mL/kg de peso predito',
      'Pressão de platô abaixo de 30 cmH2O',
      'PEEP inicial 5 cmH2O, titulada conforme oxigenação',
      'FiO2 titulada para SpO2 entre 92% e 96%',
      'Relação I:E inicial de 1:2',
      'Cabeceira elevada a 30-45°, cuff entre 20 e 30 cmH2O'
    ],

    alarmesVentilador: [
      { parametro: 'pressaoPico', limite: 40, tipo: 'alta', texto: 'PRESSÃO DE PICO ALTA' },
      { parametro: 'pressaoPico', limite: 15, tipo: 'baixa', texto: 'PRESSÃO DE PICO BAIXA' },
      { parametro: 'volumeCorrente', limite: 250, tipo: 'baixa', texto: 'VOLUME CORRENTE BAIXO' },
      { parametro: 'fr', limite: 6, tipo: 'baixa', texto: 'APNEIA' },
      { parametro: 'fio2', limite: 60, tipo: 'alta', texto: 'FiO2 ELEVADA PROLONGADA' }
    ],

    casos: [
      {
        id: 'caso1',
        titulo: 'Caso 1 · Dor torácica',
        pesoPredito: 70,
        intubado: false,
        resumo: 'Homem, 58 anos, hipertenso e tabagista. Dor precordial opressiva há 40 minutos, irradiada para mandíbula, com sudorese intensa.',
        sinaisIniciais: s(98, 150, 95, 96, 22, 36.6, 36),
        ritmoInicial: 'sinusal',
        etapas: [
          e('Qual a primeira conduta de enfermagem?', [
            c('Realizar ECG em até 10 minutos e instalar monitorização contínua', true,
              s(96, 148, 92, 97, 20, 36.6, 37), 'sinusal',
              'Correto. O ECG define a conduta na síndrome coronariana aguda e deve ocorrer em até 10 minutos da chegada.'),
            c('Aguardar o resultado da troponina antes de realizar o ECG', false,
              s(112, 158, 98, 94, 26, 36.6, 34), 'taquisinusal',
              'Errado. A troponina não define a necessidade de reperfusão imediata. Cada minuto de atraso aumenta a área de necrose.'),
            c('Administrar nitrato em dose plena sem avaliar parede inferior', false,
              s(118, 86, 50, 93, 26, 36.6, 33), 'taquisinusal',
              'Errado. No IAM de parede inferior com envolvimento do ventrículo direito, o nitrato derruba a pré-carga e causa hipotensão grave.'),
            c('Solicitar radiografia de tórax como exame prioritário', false,
              s(104, 152, 96, 95, 24, 36.6, 35), 'taquisinusal',
              'Errado. A radiografia não é prioritária diante de dor típica com potencial alteração eletrocardiográfica.')
          ]),
          e('O monitor mostra ondas caóticas, sem complexos identificáveis. Qual a conduta?', [
            c('Desfibrilação imediata e início de RCP de alta qualidade', true,
              s(78, 104, 62, 95, 14, 36.5, 32), 'sinusal',
              'Correto. FV exige desfibrilação imediata. A AHA 2025 prioriza o choque precoce sobre a adrenalina no ritmo chocável.'),
            c('Administrar adrenalina antes de desfibrilar', false,
              s(0, 0, 0, 80, 0, 36.4, 0), 'fv',
              'Errado. A AHA 2025 orienta adrenalina após as tentativas iniciais de desfibrilação falharem. A droga não precede o choque.'),
            c('Iniciar compressões sem desfibrilar', false,
              s(0, 0, 0, 78, 0, 36.4, 0), 'fv',
              'Errado. Compressão sem choque não reverte fibrilação ventricular.'),
            c('Realizar cardioversão sincronizada', false,
              s(0, 0, 0, 76, 0, 36.4, 0), 'fv',
              'Errado. A FV não tem onda R para sincronizar. O modo sincronizado falha nesse ritmo.')
          ]),
          e('Após o retorno da circulação espontânea, qual o cuidado pós-parada correto?', [
            c('Titular oxigênio para SatO2 94-98%, manter PAM ≥ 65 mmHg e temperatura 32-37,5 °C por ≥ 36 h', true,
              s(82, 108, 66, 96, 16, 36.0, 38), 'sinusal',
              'Correto. A AHA 2025 reforça a faixa de temperatura de 32 a 37,5 °C por pelo menos 36 horas em quem não obedece comandos.'),
            c('Manter FiO2 de 100% sem titular', false,
              s(88, 112, 70, 100, 18, 36.0, 42), 'sinusal',
              'Errado. A hiperóxia causa lesão por reperfusão. A saturação deve ser titulada.'),
            c('Hiperventilar com frequência de 24 irpm', false,
              s(90, 106, 64, 98, 24, 36.0, 22), 'sinusal',
              'Errado. A hiperventilação reduz o CO2, provoca vasoconstrição cerebral e reduz a perfusão do tecido lesado.')
          ])
        ],
        desfecho: 'Angioplastia primária realizada. Alta hospitalar em cinco dias com função ventricular preservada.'
      },

      {
        id: 'caso2',
        titulo: 'Caso 2 · Sepse',
        pesoPredito: 72,
        intubado: false,
        resumo: 'Homem, 66 anos, diabético. Febre de 39,2 °C, confusão mental, hipotensão e suspeita de infecção urinária. Lactato inicial de 4,8 mmol/L.',
        sinaisIniciais: s(118, 88, 54, 94, 26, 39.2, 28),
        ritmoInicial: 'taquisinusal',
        etapas: [
          e('Segundo a SSC 2026, qual o prazo do antibiótico neste paciente?', [
            c('Imediatamente, idealmente em até 1 hora do reconhecimento', true,
              s(110, 96, 60, 95, 24, 38.8, 30), 'taquisinusal',
              'Correto. Em choque séptico possível, a SSC 2026 recomenda antibiótico imediatamente, idealmente em até 1 hora.'),
            c('Em até 3 horas, como na sepse sem choque', false,
              s(126, 78, 46, 92, 30, 39.4, 26), 'taquisinusal',
              'Errado. O prazo de 3 horas vale para sepse possível SEM choque. Este paciente tem hipotensão, ou seja, choque.'),
            c('Aguardar o resultado da cultura', false,
              s(124, 82, 48, 91, 30, 39.0, 25), 'taquisinusal',
              'Errado. A cultura demora dias e não pode condicionar o início do antibiótico.'),
            c('Administrar apenas antitérmico e reavaliar em duas horas', false,
              s(120, 84, 50, 93, 28, 39.2, 27), 'taquisinusal',
              'Errado. Tratar a febre sem tratar a infecção permite progressão para choque refratário.')
          ]),
          e('A hipotensão persiste após o bolus inicial de cristaloide. Qual a conduta?', [
            c('Iniciar noradrenalina, podendo ser por via periférica, com alvo de PAM em faixa ao redor de 65 mmHg', true,
              s(104, 98, 60, 96, 22, 38.2, 32), 'sinusal',
              'Correto. A SSC 2026 sugere iniciar vasopressor periférico para restaurar a PAM, sem atrasar até acesso central.'),
            c('Aguardar acesso venoso central antes de iniciar vasopressor', false,
              s(112, 92, 54, 89, 30, 38.2, 28), 'taquisinusal',
              'Errado. A SSC 2026 mudou essa recomendação: não se deve atrasar o vasopressor esperando acesso central.'),
            c('Repetir bolus de cristaloide de forma indefinida', false,
              s(112, 90, 52, 87, 32, 38.2, 26), 'taquisinusal',
              'Errado. Reposição sem reavaliação gera sobrecarga hídrica, edema pulmonar e piora da oxigenação.'),
            c('Iniciar dopamina em dose alta', false,
              s(128, 86, 48, 93, 28, 38.4, 28), 'taquisinusal',
              'Errado. A noradrenalina é primeira linha por recomendação forte, com alta certeza contra a dopamina.')
          ]),
          e('Quais parâmetros confirmam melhora da perfusão?', [
            c('Queda do lactato, diurese acima de 0,5 mL/kg/h e melhora do tempo de enchimento capilar', true,
              s(98, 104, 64, 97, 20, 37.8, 34), 'sinusal',
              'Correto. A SSC 2026 orienta individualizar após o bolus inicial guiando-se pela queda do lactato, não pela normalização.'),
            c('Manter fluido até normalizar completamente o lactato', false,
              s(104, 96, 58, 93, 24, 38.0, 30), 'taquisinusal',
              'Errado. A diretriz 2026 alerta explicitamente contra continuar fluidos até a normalização do lactato.'),
            c('Suspender o antibiótico diante da melhora clínica', false,
              s(106, 96, 58, 95, 24, 38.2, 30), 'taquisinusal',
              'Errado. A suspensão precoce leva a recidiva e seleção de resistência.')
          ])
        ],
        desfecho: 'Antibiótico em 38 minutos, noradrenalina periférica precoce, desescalada após antibiograma e alta da UTI em seis dias.'
      },

      {
        id: 'caso3',
        titulo: 'Caso 3 · Trauma com intubação',
        pesoPredito: 70,
        intubado: false,
        resumo: 'Homem, 24 anos, colisão de motocicleta. Glasgow 7, hipotensão, taquicardia, dessaturação, ferida sangrante ativa em membro inferior e deformidade em fêmur.',
        sinaisIniciais: s(132, 82, 50, 89, 30, 35.2, 30),
        ritmoInicial: 'taquisinusal',
        etapas: [
          e('Segundo a ATLS 11ª edição, qual a primeira prioridade?', [
            c('Controlar a hemorragia exsanguinante com compressão direta e torniquete se indicado', true,
              s(124, 88, 54, 94, 28, 35.4, 34), 'taquisinusal',
              'Correto. O "x" do xABCDE vem antes da via aérea: sangramento externo catastrófico mata mais rápido que a obstrução de via aérea.'),
            c('Intubar imediatamente, antes de controlar o sangramento', false,
              s(136, 74, 42, 86, 34, 35.0, 22), 'taquisinusal',
              'Errado. Sem controle do sangramento, a intubação não resolve a causa da instabilidade e o paciente continua perdendo volume.'),
            c('Aguardar tomografia antes de qualquer intervenção', false,
              s(138, 72, 40, 82, 36, 34.8, 18), 'taquisinusal',
              'Errado. A hipóxia e a exsanguinação são fatais antes de qualquer exame de imagem.'),
            c('Realizar apenas imobilização de fêmur e observar', false,
              s(134, 78, 46, 87, 32, 35.0, 24), 'taquisinusal',
              'Errado. A ferida sangrante ativa é a ameaça imediata e precisa de controle antes.')
          ]),
          e('Sangramento controlado. Glasgow 7 e dessaturação. Qual o próximo passo?', [
            c('Intubação orotraqueal com estabilização cervical e ventilação assistida', true,
              s(124, 88, 54, 96, 16, 35.4, 36), 'sinusal',
              'Correto. Glasgow ≤ 8 indica proteção de via aérea. A ATLS 11 prioriza a via aérea sobre a coluna.'),
            c('Ofertar oxigênio por cateter nasal a 2 L/min', false,
              s(134, 80, 46, 86, 32, 35.0, 24), 'taquisinusal',
              'Errado. O cateter não trata hipoventilação por rebaixamento de consciência.'),
            c('Realizar sedação profunda sem garantir via aérea definitiva', false,
              s(138, 76, 42, 78, 36, 34.8, 18), 'taquisinusal',
              'Errado. A sedação sem via aérea garantida precipita apneia e parada respiratória.')
          ]),
          e('Ventilador ativado. Como conduzir a reanimação e a ventilação?', [
            c('Volume corrente 6 mL/kg de peso predito, PEEP 5, limitar cristaloide, sangue total e ácido tranexâmico', true,
              s(104, 102, 62, 96, 16, 36.4, 38), 'sinusal',
              'Correto. A ATLS 11 formalizou a reanimação com controle de danos: hipotensão permissiva, sangue total, limitação de cristaloide e ácido tranexâmico precoce.'),
            c('Volume corrente de 700 mL e grandes volumes de cristaloide', false,
              s(118, 88, 52, 90, 22, 34.8, 28), 'taquisinusal',
              'Errado. Volume alto causa barotrauma e volutrauma, e cristaloide em excesso dilui fatores de coagulação.'),
            c('Manter o paciente exposto para facilitar o exame completo', false,
              s(120, 84, 50, 90, 24, 34.2, 26), 'taquisinusal',
              'Errado. A exposição prolongada agrava a hipotermia, um dos componentes da tríade letal.')
          ])
        ],
        desfecho: 'Hemorragia controlada no pré-hospitalar, intubação, laparotomia de controle de danos e transferência para a UTI.'
      },

      {
        id: 'caso4',
        titulo: 'Caso 4 · Depressão respiratória',
        pesoPredito: 65,
        intubado: false,
        resumo: 'Mulher, 45 anos, em pós-operatório recente, sonolenta, com frequência respiratória de 6 irpm, saturação de 82% e pupilas puntiformes após uso de opioide.',
        sinaisIniciais: s(58, 108, 66, 82, 6, 36.2, 58),
        ritmoInicial: 'bradisinusal',
        etapas: [
          e('Qual a conduta imediata?', [
            c('Abrir via aérea e ventilar com bolsa-válvula-máscara', true,
              s(66, 110, 68, 94, 10, 36.2, 44), 'bradisinusal',
              'Correto. A oxigenação precede qualquer fármaco. A ventilação com máscara reverte a hipóxia enquanto se prepara o antídoto.'),
            c('Aguardar gasometria arterial antes de intervir', false,
              s(52, 104, 62, 74, 4, 36.0, 64), 'bradisinusal',
              'Errado. A hipóxia grave é emergência. O exame não pode atrasar a ventilação.'),
            c('Administrar flumazenil', false,
              s(56, 106, 64, 80, 5, 36.0, 60), 'bradisinusal',
              'Errado. O flumazenil é antídoto de benzodiazepínico e não reverte opioide. Pode precipitar convulsão.'),
            c('Colocar em Trendelenburg e observar', false,
              s(54, 104, 62, 78, 4, 36.0, 62), 'bradisinusal',
              'Errado. A posição não corrige a hipoventilação por depressão do centro respiratório.')
          ]),
          e('Após ventilar, qual o antídoto indicado?', [
            c('Naloxona 0,4 mg IV titulada até recuperar a frequência respiratória', true,
              s(72, 112, 70, 96, 12, 36.3, 40), 'sinusal',
              'Correto. A naloxona reverte a depressão respiratória por opioide e deve ser titulada.'),
            c('Naloxona 2 mg em bolus rápido e alta imediata', false,
              s(110, 150, 92, 95, 22, 36.6, 34), 'taquisinusal',
              'Errado. A dose alta precipita abstinência aguda, com hipertensão, agitação e risco de edema pulmonar.'),
            c('Manter apenas oxigênio suplementar', false,
              s(64, 108, 66, 88, 8, 36.2, 50), 'bradisinusal',
              'Errado. O oxigênio não corrige a hipoventilação. O opioide continua deprimindo o centro respiratório.')
          ]),
          e('Qual o cuidado de enfermagem após a estabilização?', [
            c('Manter monitorização por 4 a 6 horas pelo risco de reabsorção do opioide', true,
              s(76, 114, 72, 97, 14, 36.4, 38), 'sinusal',
              'Correto. A meia-vida da naloxona é menor que a de muitos opioides, permitindo nova depressão respiratória.'),
            c('Liberar o paciente após 30 minutos de saturação normal', false,
              s(70, 112, 70, 90, 10, 36.4, 46), 'bradisinusal',
              'Errado. A recaída costuma ocorrer após a alta, quando não há monitorização.'),
            c('Repetir naloxona a cada 5 minutos de rotina, sem avaliar resposta', false,
              s(104, 138, 84, 96, 20, 36.5, 34), 'taquisinusal',
              'Errado. A repetição sem critério precipita abstinência e dor intensa.')
          ])
        ],
        desfecho: 'Paciente monitorizada por seis horas, com recuperação completa e sem recidiva da depressão respiratória.'
      },

      {
        id: 'caso5',
        titulo: 'Caso 5 · AVC isquêmico',
        pesoPredito: 65,
        intubado: false,
        resumo: 'Mulher, 72 anos, hipertensa e com fibrilação atrial. Hemiparesia direita e afasia de instalação súbita há 1 hora e 20 minutos.',
        sinaisIniciais: s(88, 178, 96, 96, 18, 36.5, 36),
        ritmoInicial: 'fibrilacao_atrial',
        etapas: [
          e('Qual o fluxo inicial correto?', [
            c('Acionar código AVC, realizar tomografia de crânio e glicemia capilar', true,
              s(86, 176, 94, 97, 18, 36.5, 36), 'fibrilacao_atrial',
              'Correto. A tomografia exclui hemorragia e a glicemia exclui hipoglicemia, que simula déficit focal.'),
            c('Administrar AAS 300 mg antes da tomografia', false,
              s(90, 180, 98, 96, 20, 36.5, 35), 'fibrilacao_atrial',
              'Errado. Se houver hemorragia, o antiagregante agrava o sangramento. A imagem vem antes.'),
            c('Baixar a pressão rapidamente com nifedipino sublingual', false,
              s(96, 120, 70, 95, 20, 36.5, 34), 'fibrilacao_atrial',
              'Errado. A queda brusca reduz a perfusão da penumbra e amplia o infarto.'),
            c('Aguardar melhora espontânea em observação', false,
              s(88, 178, 96, 95, 18, 36.5, 35), 'fibrilacao_atrial',
              'Errado. O tempo é cérebro. Cada minuto sem reperfusão significa mais neurônios perdidos.')
          ]),
          e('Tomografia sem sangramento, janela de 1h20, PA 176/94. Qual a conduta?', [
            c('Manter PA abaixo de 185/110 mmHg e iniciar alteplase 0,9 mg/kg', true,
              s(84, 168, 90, 97, 18, 36.6, 36), 'fibrilacao_atrial',
              'Correto. A paciente está dentro da janela de 4,5 horas e a pressão permite a trombólise após controle.'),
            c('Iniciar alteplase com PA de 200/110 mmHg sem controle prévio', false,
              s(92, 200, 110, 96, 20, 36.6, 34), 'fibrilacao_atrial',
              'Errado. Pressão acima de 185/110 mmHg é contraindicação relativa e eleva muito o risco de hemorragia intracraniana.'),
            c('Passar sonda vesical antes da trombólise', false,
              s(90, 178, 96, 96, 19, 36.6, 35), 'fibrilacao_atrial',
              'Errado. Procedimentos invasivos antes da trombólise aumentam o risco de sangramento.'),
            c('Puncionar artéria femoral para gasometria', false,
              s(92, 180, 98, 96, 20, 36.6, 34), 'fibrilacao_atrial',
              'Errado. A punção arterial é contraindicada nas primeiras 24 horas após a trombólise.')
          ]),
          e('Quais cuidados nas primeiras 24 horas pós-trombólise?', [
            c('Manter PA abaixo de 180/105 mmHg e avaliação neurológica a cada 15 minutos na primeira hora', true,
              s(80, 156, 84, 98, 16, 36.6, 37), 'fibrilacao_atrial',
              'Correto. A monitorização seriada detecta precocemente transformação hemorrágica e reoclusão.'),
            c('Administrar AAS imediatamente após a infusão', false,
              s(86, 172, 92, 97, 18, 36.6, 36), 'fibrilacao_atrial',
              'Errado. O antiagregante é iniciado após 24 horas, conforme protocolo, pelo risco de sangramento.'),
            c('Manter cabeceira a 0° e sedação profunda', false,
              s(88, 176, 94, 94, 20, 36.6, 34), 'fibrilacao_atrial',
              'Errado. A sedação impede a avaliação neurológica, principal instrumento de vigilância nesse período.')
          ])
        ],
        desfecho: 'Trombólise realizada em 2 horas e 10 minutos do início dos sintomas, com melhora parcial do déficit em 24 horas.'
      }
    ]
  };
}