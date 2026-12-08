/**
 * NEP HOSPESC — Conteúdo clínico atualizado 2025/2026
 * Parte 2: Trauma, Psiquiatria, Legislação
 */

function abaTrauma() {
  return [{
    id: 'trauma',
    titulo: 'Emergências Traumáticas',
    icone: '🚑',
    atualizado: '2025/2026',
    temas: [
      {
        titulo: 'xABCDE do trauma — ATLS 11ª edição (2025)',
        mudou: [
          'ATLS 11ª edição, lançada pelo American College of Surgeons em setembro de 2025.',
          'O ABCDE passa a ser xABCDE: o "x" representa o controle da hemorragia exsanguinante, que vem ANTES da via aérea em pacientes com sangramento externo catastrófico.',
          'Formalização da reanimação com controle de danos (damage control resuscitation): controle do sangramento, hipotensão permissiva, uso de sangue total e limitação de cristaloides.',
          'Restrição espinhal seletiva e imagem criteriosa, priorizando a via aérea sobre a coluna.',
          'Ácido tranexâmico precoce.',
          'Novos capítulos: sistemas de trauma, prevenção de lesões, cuidado informado pelo trauma e determinantes sociais, comunicação de notícias difíceis, trauma penetrante.'
        ],
        itens: [
          'x — Controle da hemorragia exsanguinante: compressão direta, torniquete tático quando indicado, agentes hemostáticos, pelve estabilizada. Antes de tudo em sangramento externo catastrófico.',
          'A — Via aérea com proteção cervical: avaliar permeabilidade, colar cervical, tração mandibular. Se a tração mandibular falhar, a inclinação da cabeça com elevação do queixo é aceitável.',
          'B — Ventilação e oxigenação: inspeção, palpação, percussão e ausculta; O2 alto fluxo; identificar tórax instável, pneumotórax hipertensivo e hemotórax maciço.',
          'C — Circulação: pulso, perfusão, dois acessos calibrosos, reposição criteriosa com hipotensão permissiva até o controle do sangramento.',
          'D — Disfunção neurológica: Glasgow, pupilas, exame motor e sensitivo.',
          'E — Exposição e controle ambiental: despir, examinar dorso por rolamento em bloco, prevenir hipotermia com manta térmica e fluidos aquecidos.',
          'Reavaliação contínua: o xABCDE é cíclico. Qualquer deterioração retorna ao início.'
        ],
        refs: 'ATLS 11ª edição (ACS, 2025); ATLS 10ª edição (2018); ABRAMEDE'
      },
      {
        titulo: 'Choque hemorrágico e transfusão maciça',
        mudou: [
          'ATLS 11ª edição: preferência por sangue total e limitação de cristaloides na reanimação com controle de danos.'
        ],
        itens: [
          'Classificação (ATLS): classe I até 15% de perda; classe II 15-30% (taquicardia, ansiedade); classe III 30-40% (hipotensão, confusão); classe IV > 40% (letargia, pulso filiforme).',
          'Hipotensão é sinal tardio — o jovem compensa até perda significativa. Idosos e gestantes descompensam mais cedo.',
          'Transfusão maciça: ≥ 10 unidades de concentrado de hemácias em 24 h ou ≥ 4 unidades em 1 h. Reposição balanceada 1:1:1.',
          'Ácido tranexâmico: 1 g IV em 10 min, até 3 h do trauma, seguido de 1 g em 8 h.',
          'Enfermagem: aquecimento de fluidos e ambiente, controle de tempos, registro rigoroso de volume, vigilância de reação transfusional.'
        ],
        refs: 'ATLS 11ª edição (2025); ABRAMEDE; CRASH-2'
      },
      {
        titulo: 'Trauma cranioencefálico',
        itens: [
          'Avaliação: Glasgow, pupilas, sinais de lateralização, mecanismo do trauma.',
          'TCE leve (Glasgow 13-15): observação e TC conforme Canadian CT Head Rule.',
          'TCE moderado a grave (Glasgow ≤ 12): intubação, TC de crânio, monitorização de PIC, evitar hipotensão e hipóxia.',
          'Enfermagem: cabeceira 30°, normocapnia, controle de temperatura, evitar hiperglicemia, sedação e analgesia adequadas, vigilância de convulsão.'
        ],
        refs: 'ATLS 11ª edição (2025); Brain Trauma Foundation 2016'
      },
      {
        titulo: 'Trauma torácico',
        itens: [
          'Pneumotórax hipertensivo: desvio de traqueia, turgência jugular, hipotensão, ausência de murmúrio. Conduta: descompressão imediata com agulha no 5º espaço intercostal, linha axilar anterior, seguida de drenagem torácica.',
          'Tórax instável: fraturas de três ou mais arcos costais em dois pontos, com movimento paradoxal. Tratamento: analgesia, O2, ventilação.',
          'Hemotórax maciço: drenagem > 1.500 mL imediatos ou > 200 mL/h por 2-4 h indica cirurgia.',
          'Tamponamento cardíaco: tríade de Beck. Conduta: pericardiocentese ou toracotomia.'
        ],
        refs: 'ATLS 11ª edição (2025); ABRAMEDE'
      },
      {
        titulo: 'Trauma abdominal, de extremidades e pélvico',
        itens: [
          'Trauma abdominal fechado: FAST na avaliação inicial, vigilância de sinais peritoneais, TC em pacientes estáveis.',
          'Fratura de pelve: risco de sangramento retroperitoneal volumoso. Imobilização com lençol ou cinta pélvica na altura dos trocanteres.',
          'Amputação: controle de hemorragia, preservar o segmento em gaze estéril, saco plástico e gelo indireto (nunca contato direto).',
          'Síndrome compartimental: dor desproporcional, parestesia, palidez, paralisia, ausência de pulso. Conduta: fasciotomia de urgência.'
        ],
        refs: 'ATLS 11ª edição (2025); ABRAMEDE'
      },
      {
        titulo: 'Tríade letal e hipotermia',
        itens: [
          'Tríade letal: hipotermia, acidose metabólica e coagulopatia. Uma condição agrava as outras em ciclo.',
          'Prevenção: manta térmica, fluidos aquecidos a 39-42 °C, ambiente aquecido, minimizar exposição.',
          'Hipotermia grave (< 28 °C): risco de fibrilação ventricular. Manuseio delicado, reaquecimento ativo interno.',
          'Enfermagem: monitorização de temperatura central (esofágica ou vesical), não apenas periférica.'
        ],
        refs: 'ATLS 11ª edição (2025); ABRAMEDE'
      }
    ]
  }];
}

function abaPsiquiatria() {
  return [{
    id: 'psiquiatria',
    titulo: 'Emergências Psiquiátricas',
    icone: '🧩',
    atualizado: '2025/2026',
    temas: [
      {
        titulo: 'Agitação psicomotora e contenção',
        itens: [
          'Abordagem escalonada: ambiente calmo, comunicação verbal, redução de estímulos, oferta de medicação oral voluntária. A contenção física é o último recurso.',
          'Contenção química: haloperidol 5 mg IM ± prometazina 25-50 mg; ou midazolam 5 mg IM em agitação intensa; ou associação haloperidol + midazolam. Em idosos, metade da dose.',
          'Contenção física: apenas com prescrição médica, equipe de no mínimo 4 pessoas, tempo limitado, reavaliação a cada 15 min, monitorização de sinais vitais.',
          'Registro obrigatório: indicação, horário de início e término, equipe presente, medicações, monitorização, condição do paciente e reavaliação.',
          'Base legal: Lei 10.216/2001, Código de Ética (COFEN 564/2017) e legislação sobre violência institucional.'
        ],
        refs: 'Lei 10.216/2001; COFEN 564/2017; MS/RAPS; ABP'
      },
      {
        titulo: 'Risco de suicídio e tentativa de autoextermínio',
        itens: [
          'Avaliação: ideação, plano, meio, intenção, tentativas prévias, fatores de proteção. Escala de Columbia para triagem.',
          'Conduta: ambiente seguro, retirada de objetos potencialmente letais, vigilância contínua, não deixar o paciente sozinho.',
          'Enfermagem: escuta sem julgamento, não minimizar a fala, registro detalhado, acionamento da equipe de saúde mental, orientação à família.',
          'Notificação compulsória: a tentativa de suicídio é de notificação compulsória imediata no Brasil (Portaria GM/MS 1.061/2020 e atualizações).'
        ],
        refs: 'Portaria GM/MS 1.061/2020; MS; ABP'
      },
      {
        titulo: 'Síndrome serotoninérgica',
        itens: [
          'Causa: uso ou interação de fármacos serotoninérgicos (ISRS, tramadol, triptanos, linezolida, IMAO).',
          'Tríade: alteração do estado mental, hiperatividade autonômica (febre, taquicardia, sudorese) e alterações neuromusculares (clônus, hiperreflexia, tremor).',
          'Conduta: suspender o agente, suporte, benzodiazepínico, ciproheptadina em casos moderados a graves, controle de temperatura.',
          'Diferencial com síndrome neuroléptica maligna: nesta há rigidez em roda denteada, início mais lento e uso de antipsicóticos.'
        ],
        refs: 'ABP; Hunter Criteria'
      },
      {
        titulo: 'Síndrome neuroléptica maligna',
        itens: [
          'Causa: antipsicóticos (haloperidol, risperidona) ou retirada de agonistas dopaminérgicos.',
          'Apresentação: hipertermia, rigidez muscular intensa, alteração de consciência, disautonomia. CPK elevada.',
          'Conduta: suspender o agente, suporte em UTI, hidratação, dantroleno, bromocriptina.',
          'Enfermagem: monitorização de temperatura central, hidratação, vigilância de rabdomiólise e lesão renal.'
        ],
        refs: 'ABP; literatura psiquiátrica'
      },
      {
        titulo: 'Abstinência alcoólica e delirium tremens',
        itens: [
          'Evolução: tremor e ansiedade em 6-12 h, convulsões em 12-48 h, delirium tremens em 48-96 h.',
          'Delirium tremens: confusão, alucinações, hiperatividade autonômica, febre, risco de morte sem tratamento.',
          'Conduta: benzodiazepínicos (diazepam ou clordiazepóxido), tiamina 100 mg IV antes da glicose, reposição de magnésio e eletrólitos, hidratação.',
          'Enfermagem: ambiente tranquilo e iluminado, monitorização de sinais vitais, escala CIWA-Ar, prevenção de quedas.'
        ],
        refs: 'ABP; AMIB; MS'
      },
      {
        titulo: 'Surto psicótico e intoxicação por psicofármacos',
        itens: [
          'Surto: alucinações, delírios, desorganização do pensamento. Comunicação clara, sem confrontar o delírio, garantindo segurança.',
          'Intoxicação por benzodiazepínicos: depressão do sensório e respiratória. Flumazenil com cautela.',
          'Intoxicação por antipsicóticos: efeitos extrapiramidais, distonia aguda, QT longo. Biperideno para distonia.',
          'Intoxicação por lítio: tremor, ataxia, vômitos, convulsão. Litemia, hidratação e diálise em casos graves.'
        ],
        refs: 'ABP; literatura toxicológica'
      }
    ]
  }];
}

function abaLegislacao() {
  return [{
    id: 'legislacao',
    titulo: 'Legislação e Regulamentação',
    icone: '⚖️',
    atualizado: '2025/2026',
    temas: [
      {
        titulo: 'Lei 7.498/1986 — Exercício profissional de enfermagem',
        itens: [
          'O que diz: regulamenta o exercício da enfermagem no Brasil e divide as categorias em enfermeiro, técnico, auxiliar e parteira.',
          'Implicação prática: privativamente ao enfermeiro cabe a direção do órgão de enfermagem, o planejamento e a execução da assistência de maior complexidade, os cuidados diretos a pacientes graves e a coordenação da equipe.',
          'Atenção: em urgência e emergência, o enfermeiro responde pela avaliação inicial, classificação de risco, procedimentos privativos e supervisão da equipe.'
        ],
        refs: 'Lei 7.498/1986; Decreto 94.406/1986'
      },
      {
        titulo: 'Decreto 94.406/1986 — Regulamentação da Lei do Exercício',
        itens: [
          'O que diz: detalha as atribuições de cada categoria e as condições para exercício.',
          'Implicação prática: o técnico de enfermagem executa atividades de nível médio sob supervisão do enfermeiro, incluindo participação em situações de urgência.',
          'Atenção: a supervisão não é opcional — a ausência configura infração ética e risco legal.'
        ],
        refs: 'Decreto 94.406/1986'
      },
      {
        titulo: 'Resolução COFEN 564/2017 — Código de Ética',
        itens: [
          'O que diz: estabelece direitos, deveres, proibições e responsabilidades dos profissionais de enfermagem.',
          'Implicação prática: obriga registro completo no prontuário, sigilo profissional, recusa de atividades fora da competência e comunicação de eventos adversos.',
          'Atenção: negar assistência em situação de urgência, mesmo fora do horário de trabalho, é infração ética grave.'
        ],
        refs: 'Resolução COFEN 564/2017'
      },
      {
        titulo: 'Resolução COFEN 358/2009 — SAE e Processo de Enfermagem',
        itens: [
          'O que diz: torna obrigatória a implementação da Sistematização da Assistência de Enfermagem em todas as instituições que prestam cuidados de enfermagem.',
          'Implicação prática: o Processo de Enfermagem tem cinco etapas — histórico, diagnóstico, planejamento, implementação e avaliação. Em urgência, aplica-se de forma abreviada e contínua.',
          'Atenção: a SAE não é burocracia — é o registro que sustenta a defesa profissional em casos de eventos adversos.'
        ],
        refs: 'Resolução COFEN 358/2009'
      },
      {
        titulo: 'Resoluções COFEN 661/2021 e 688/2022',
        itens: [
          'O que dizem: a 661/2021 atualiza normas sobre atuação profissional e a 688/2022 dispõe sobre a atuação do enfermeiro em procedimentos específicos, incluindo protocolos institucionais.',
          'Implicação prática: reforçam a necessidade de protocolos escritos, capacitação documentada e registro das ações.',
          'Atenção: consultar sempre a versão vigente no site do COFEN, pois resoluções são atualizadas com frequência.'
        ],
        refs: 'Resoluções COFEN 661/2021 e 688/2022'
      },
      {
        titulo: 'Protocolo de Manchester e classificação de risco',
        itens: [
          'O que diz: sistema de triagem com cinco níveis por cores — vermelho (imediato), laranja (10 min), amarelo (60 min), verde (120 min), azul (240 min).',
          'Implicação prática: a classificação de risco é atribuição do enfermeiro, com base em protocolo institucional e julgamento clínico.',
          'Atenção: o tempo de espera é um alvo, não uma garantia. Reavaliação periódica é obrigatória e deve ser registrada.'
        ],
        refs: 'MS; Grupo Brasileiro de Classificação de Risco'
      },
      {
        titulo: 'Política Nacional de Atenção às Urgências e RUE',
        itens: [
          'O que diz: a Portaria 1.863/2003 instituiu a Política Nacional de Atenção às Urgências; a Portaria 2.048/2009 aprovou o regulamento técnico dos sistemas estaduais; a RUE organiza a rede em componentes pré-hospitalar, hospitalar e pós-hospitalar.',
          'Implicação prática: define o SAMU 192, as UPAs, os pronto-socorros e a necessidade de acolhimento com classificação de risco em todos os pontos de atenção.',
          'Atenção: o enfermeiro atua em todos os pontos da RUE, com atribuições distintas em cada um.'
        ],
        refs: 'Portaria 1.863/2003; Portaria 2.048/2009; MS'
      },
      {
        titulo: 'SAMU 192 e atendimento pré-hospitalar móvel',
        itens: [
          'O que diz: o SAMU é componente da RUE, com regulação médica das urgências e equipes de suporte básico e avançado.',
          'Implicação prática: o enfermeiro integra a equipe de suporte avançado, realiza procedimentos de maior complexidade e atua sob regulação médica.',
          'Atenção: a regulação médica é obrigatória — o enfermeiro não atua de forma autônoma no pré-hospitalar móvel.'
        ],
        refs: 'Portaria 2.048/2009; MS'
      },
      {
        titulo: 'Lei 10.216/2001 — Reforma Psiquiátrica',
        itens: [
          'O que diz: redireciona o modelo assistencial em saúde mental, protege os direitos das pessoas com transtorno mental e restringe internações involuntárias.',
          'Implicação prática: a internação involuntária exige laudo médico, comunicação ao Ministério Público em 72 h e revisão periódica.',
          'Atenção: a contenção, física ou química, deve ser exceção, com registro e monitorização, nunca punição.'
        ],
        refs: 'Lei 10.216/2001; MS/RAPS'
      },
      {
        titulo: 'Notificação compulsória em urgência',
        itens: [
          'O que diz: a Portaria GM/MS 217/2023 e atualizações definem a lista nacional de notificação compulsória, incluindo violência interpessoal, tentativa de suicídio, acidentes com animais peçonhentos, intoxicações exógenas e doenças de interesse epidemiológico.',
          'Implicação prática: a notificação é atribuição de qualquer profissional de saúde e deve ocorrer em até 24 h para a maioria dos agravos.',
          'Atenção: a notificação não substitui o registro no prontuário nem o atendimento.'
        ],
        refs: 'Portaria GM/MS 217/2023; MS/SINAN'
      },
      {
        titulo: 'Responsabilidade civil e ética em urgência',
        itens: [
          'O que diz: o profissional responde civil, penal e eticamente por seus atos. A responsabilidade civil exige dano, nexo causal e culpa (negligência, imprudência ou imperícia).',
          'Implicação prática: o prontuário é o principal instrumento de defesa. Registro incompleto, rasurado ou tardio compromete a defesa.',
          'Atenção: o enfermeiro deve recusar ordens que contrariem a legislação ou a ética, registrando a recusa por escrito.'
        ],
        refs: 'Código Civil; COFEN 564/2017'
      }
    ]
  }];
}