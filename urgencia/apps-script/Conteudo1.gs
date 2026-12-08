/**
 * NEP HOSPESC — Conteúdo clínico atualizado 2025/2026
 * Parte 1: Cardiologia, Neurologia, Emergências Clínicas
 */

function abaCardiologia() {
  return [{
    id: 'cardiologia',
    titulo: 'Cardiologia',
    icone: '❤️',
    atualizado: '2025/2026',
    temas: [
      {
        titulo: 'Parada cardiorrespiratória — AHA 2025',
        mudou: [
          'AHA 2025 (Circulation, out/2025) é a primeira revisão completa desde 2020.',
          'Em ritmo chocável (FV/TVSP), agora é razoável administrar adrenalina APÓS as tentativas iniciais de desfibrilação falharem — prioriza-se a desfibrilação precoce.',
          'Em ritmo não chocável (assistolia/AESP), adrenalina o mais cedo possível, sem mudança.',
          'Troca de vetor e desfibrilação sequencial dupla NÃO são recomendadas de rotina em FV refratária.',
          'Vasopressina não traz vantagem sobre adrenalina isolada.',
          'Cálcio, bicarbonato e magnésio não são recomendados de rotina na parada, exceto causas reversíveis específicas.',
          'RCP mecânica de rotina desencorajada; considerar apenas se RCP manual for insegura ou impraticável.',
          'Head-up CPR não recomendada fora de pesquisa.'
        ],
        itens: [
          'Compressões: 100-120/min, 5-6 cm de profundidade, retorno completo do tórax, interrupções < 10 s, revezamento a cada 2 min.',
          'Relação 30:2 sem via aérea avançada; com via aérea avançada, compressões contínuas e 1 ventilação a cada 6 s.',
          'Desfibrilação: choque único com retomada imediata da RCP. Bifásico 120-200 J conforme fabricante; monofásico 360 J.',
          'Adrenalina 1 mg IV/IO a cada 3-5 min. Dose alta não é recomendada.',
          'Amiodarona 300 mg IV após o terceiro choque, segunda dose 150 mg. Alternativa: lidocaína 1-1,5 mg/kg. Indicadas em FV/TVSP refratária a choques.',
          'Acesso vascular: IV preferencial; IO se IV falhar ou atrasar.',
          'Causas reversíveis (5H e 5T): hipovolemia, hipóxia, hidrogênio, hipo/hipercalemia, hipotermia; trombose coronariana, trombose pulmonar, tamponamento, tórax hipertensivo, toxinas.',
          'Cuidados pós-parada: PAM ≥ 65 mmHg, SatO2 94-98%, PaCO2 35-45 mmHg, controle de temperatura 32-37,5 °C por pelo menos 36 h em quem não obedece comandos, EEG para investigar convulsão, não prognosticar apenas por mioclonias.',
          'Situações especiais: gestante — cesariana de reanimação com meta de parto em até 5 min; hipotermia profunda (< 28 °C) — considerar ECLS; intoxicação por opioide — naloxona sem atrasar RCP e adrenalina.'
        ],
        refs: 'AHA 2025 Guidelines for CPR and ECC (Circulation, out/2025); Diretriz SBC de RCP 2019'
      },
      {
        titulo: 'Síndrome coronariana aguda — IAM com supra de ST',
        itens: [
          'ECG em até 10 minutos da chegada. Supra de ST ≥ 1 mm em duas derivações contíguas (≥ 2 mm em V2-V3 para homens ≥ 40 anos; ≥ 2,5 mm para homens < 40 anos; ≥ 1,5 mm para mulheres).',
          'Tempos-alvo: porta-balão ≤ 90 min; porta-agulha ≤ 30 min quando a transferência ultrapassa 120 min.',
          'Enfermagem: monitorização contínua, dois acessos calibrosos, O2 apenas se SatO2 < 90%, AAS 150-300 mg mastigável, dupla antiagregação (clopidogrel 300-600 mg ou ticagrelor 180 mg), troponina seriada.',
          'Não administrar nitrato em suspeita de IAM de ventrículo direito (V3R-V4R), uso de sildenafila nas últimas 24 h ou PAS < 90 mmHg.',
          'Divergência: SBC 2021 prioriza angioplastia primária. ESC 2023 admite trombólise até 12 h sem acesso a hemodinâmica em tempo hábil.'
        ],
        refs: 'Diretriz SBC de SCA 2021; ESC ACS 2023; AHA/ACC 2025'
      },
      {
        titulo: 'Arritmias — taquiarritmias',
        mudou: [
          'AHA 2025: cardioversão de FA/flutter com resposta rápida usa 200 J, evitando choques de baixa energia e cardioversão dupla.',
          'Taquicardia de complexo largo instável: cardioversão sincronizada. Estável: manobras vagais e terapia farmacológica.',
          'TV polimórfica é sempre tratada como instável e chocada sem atraso.'
        ],
        itens: [
          'Taquicardia com pulso e instabilidade (hipotensão, dor torácica, alteração de consciência, ICC, choque): cardioversão sincronizada imediata.',
          'Energias: FA 120-200 J bifásico (AHA 2025 indica 200 J); flutter 50-100 J; TSV 50-100 J; TV com pulso 100 J. Sedação consciente se acordado.',
          'TSV estável: manobras vagais e adenosina 6 mg IV em bolus rápido (segunda dose 12 mg).',
          'FA de resposta rápida: controle de frequência com betabloqueador ou diltiazem.',
          'TV monomórfica estável: amiodarona 150 mg IV em 10 min, seguida de 1 mg/min por 6 h.'
        ],
        refs: 'AHA 2025; Diretriz SBC de RCP 2019; ESC 2022'
      },
      {
        titulo: 'Bradiarritmias e bloqueios',
        mudou: [
          'AHA 2025: marca-passo transvenoso é razoável quando a bradicardia persiste apesar de marcapasso transcutâneo e terapia medicamentosa, com consulta a especialista.'
        ],
        itens: [
          'Bradicardia com instabilidade: atropina 1 mg IV a cada 3-5 min, máximo 3 mg.',
          'Se refratária: marca-passo transcutâneo e dopamina ou adrenalina em infusão.',
          'Bloqueio atrioventricular total: marca-passo transcutâneo como ponte, independente da resposta à atropina.',
          'Enfermagem: monitorização contínua, acesso venoso, material de marcapasso pronto, avaliação de sinais de baixo débito.'
        ],
        refs: 'AHA 2025; Diretriz SBC de RCP 2019'
      },
      {
        titulo: 'Insuficiência cardíaca descompensada e edema agudo de pulmão',
        itens: [
          'Apresentação: dispneia, ortopneia, crepitações bibasais, turgência jugular, edema periférico, ganho de peso recente.',
          'Conduta: Fowler, oxigenoterapia, VNI no edema agudo hipertensivo, furosemida IV, vasodilatador se PA permitir, monitorização de diurese.',
          'Enfermagem: balanço hídrico rigoroso, pesagem diária, controle de infusão, avaliação de resposta.',
          'Perfis hemodinâmicos: quente-seco, quente-úmido, frio-seco, frio-úmido — definem uso de inotrópicos.'
        ],
        refs: 'Diretriz SBC de IC 2018 (atualização 2023); ESC HF 2021'
      },
      {
        titulo: 'Emergência hipertensiva',
        itens: [
          'Definição: PA elevada com lesão aguda de órgão-alvo (encefalopatia, SCA, EAP, dissecção de aorta, LRA, retinopatia III/IV).',
          'Redução de até 25% na primeira hora, depois queda gradual em 24-48 h. Exceção: dissecção de aorta — PAS < 120 mmHg e FC < 60 bpm.',
          'Drogas: nitroprussiato, nitroglicerina, esmolol, labetalol, hidralazina. Nunca nifedipino sublingual.',
          'Enfermagem: PA em membro contralateral ao acesso, monitorização invasiva quando disponível, vigilância de hipoperfusão.'
        ],
        refs: 'Diretriz SBC de Hipertensão Arterial 2020; ESC 2023'
      }
    ]
  }];
}

function abaNeurologia() {
  return [{
    id: 'neurologia',
    titulo: 'Neurologia',
    icone: '🧠',
    atualizado: '2025/2026',
    temas: [
      {
        titulo: 'AVC isquêmico agudo — "tempo é cérebro"',
        itens: [
          'Reconhecimento: déficit focal súbito (hemiparesia, disartria, afasia, desvio de rima, amaurose, ataxia). Escala FAST ou Cincinnati na triagem.',
          'Fluxo: código AVC, TC de crânio sem contraste em 20-25 min, NIHSS na admissão, glicemia capilar para excluir hipoglicemia.',
          'Trombólise: alteplase 0,9 mg/kg (máx 90 mg), 10% em bolus e restante em 60 min, ou tenecteplase 0,25 mg/kg em bolus único. Janela até 4,5 h.',
          'Trombectomia: até 6 h para oclusão de grande vaso; até 24 h em casos selecionados por imagem (DAWN e DEFUSE-3).',
          'Pós-trombólise: PA < 180/105 mmHg por 24 h, avaliação neurológica a cada 15 min na primeira hora, não puncionar artéria nem passar sonda vesical por 24 h, vigiar sangramento.',
          'Enfermagem: cabeceira 0-30°, jejum até avaliação de deglutição, controle de temperatura e glicemia, prevenção de broncoaspiração.',
          'Divergência: SBC/ABN 2022 e AHA/ASA mantêm 4,5 h como janela padrão. ESO 2021 admite trombólise até 9 h com seleção por imagem de perfusão.'
        ],
        refs: 'Diretriz SBC/ABN de AVC 2022; AHA/ASA 2019 (atualização 2023); ESO 2021'
      },
      {
        titulo: 'AVC hemorrágico',
        itens: [
          'Suspeita: cefaleia súbita intensa, vômitos, rebaixamento, déficit focal, crise convulsiva.',
          'Conduta: controle de PA (alvo PAS 130-140 mmHg), reversão de anticoagulação, avaliação neurocirúrgica, cabeceira 30°.',
          'Enfermagem: vigilância da tríade de Cushing (hipertensão, bradicardia, respiração irregular), evitar manobras que elevem a pressão intratorácica.',
          'Escalas de Fisher e Hunt-Hess estratificam hemorragia subaracnóidea.'
        ],
        refs: 'Diretriz SBC/ABN de AVC 2022; AHA/ASA 2022'
      },
      {
        titulo: 'Crise convulsiva e estado de mal epiléptico',
        itens: [
          'Estado de mal: crise > 5 min ou duas ou mais crises sem recuperação completa entre elas.',
          'Primeira linha: benzodiazepínico. Midazolam 10 mg IM (ou 5 mg IV), diazepam 10 mg IV ou lorazepam 4 mg IV. Pode repetir uma vez.',
          'Segunda linha: fenitoína 20 mg/kg IV (máx 50 mg/min, com monitorização cardíaca), levetiracetam 60 mg/kg ou ácido valproico 40 mg/kg.',
          'Refratário: intubação e infusão contínua de midazolam, propofol ou tiopental em UTI.',
          'Enfermagem: proteger a cabeça, não introduzir objetos na boca, decúbito lateral após a crise, aspirar secreções, O2, glicemia, acesso venoso, cronometrar a duração.',
          'Cuidado crítico: fenitoína nunca em soro glicosado (precipita) e exige acesso calibroso.'
        ],
        refs: 'ILAE 2015; AMIB 2021'
      },
      {
        titulo: 'Rebaixamento do nível de consciência e Glasgow',
        itens: [
          'Glasgow: abertura ocular (1-4), resposta verbal (1-5), resposta motora (1-6). Total 3-15. Intubação geralmente com Glasgow ≤ 8.',
          'Avaliação pupilar: tamanho, simetria e reatividade, sempre seriada.',
          'Causas reversíveis imediatas: hipoglicemia, hipóxia, intoxicação, distúrbio eletrolítico, trauma, infecção do SNC.',
          'Enfermagem: registro seriado de Glasgow e pupilas, proteção de via aérea, glicemia capilar, prevenção de lesão por pressão.'
        ],
        refs: 'ATLS 11ª edição (2025); AMIB'
      },
      {
        titulo: 'Hipertensão intracraniana',
        itens: [
          'Sinais: cefaleia progressiva, vômitos em jato, papiledema, rebaixamento, anisocoria, tríade de Cushing.',
          'Conduta: cabeceira 30°, normocapnia (PaCO2 35-40 mmHg), manitol 0,25-1 g/kg ou salina hipertônica, sedação e analgesia, evitar hipotensão.',
          'Enfermagem: evitar compressão de jugulares, aspiração traqueal breve (< 10 s), controle de temperatura, evitar hiperglicemia e hiponatremia.'
        ],
        refs: 'AMIB 2021; Neurocritical Care Society'
      },
      {
        titulo: 'Trauma raquimedular',
        mudou: [
          'ATLS 11ª edição (2025): restrição espinhal seletiva e imagem criteriosa, priorizando a via aérea sobre a coluna.',
          'Se a tração mandibular falhar no trauma, a inclinação da cabeça com elevação do queixo é aceitável apesar da preocupação com a coluna cervical.'
        ],
        itens: [
          'Imobilização cervical até exclusão de lesão por imagem, com alinhamento manual durante a passagem para a prancha.',
          'Choque neurogênico: hipotensão com bradicardia e pele quente — volume e vasopressor, não apenas volume.',
          'Enfermagem: avaliação de força e sensibilidade por dermátomos, vigilância de retenção urinária, prevenção de úlcera por pressão e trombose.'
        ],
        refs: 'ATLS 11ª edição (ACS, 2025); ABRAMEDE'
      }
    ]
  }];
}

function abaClinicas() {
  return [{
    id: 'clinicas',
    titulo: 'Emergências Clínicas',
    icone: '🫁',
    atualizado: '2025/2026',
    temas: [
      {
        titulo: 'Sepse e choque séptico — Surviving Sepsis 2026',
        mudou: [
          'SSC 2026 (Crit Care Med, mar/2026): 129 recomendações, 46 novas.',
          'Antibiótico imediatamente, idealmente em até 1 hora, em choque séptico possível, provável ou definido.',
          'Sepse possível SEM choque: investigação rápida e tempo-limitada, com antibiótico em até 3 horas da suspeita se a preocupação com infecção persistir.',
          'Sepse provável ou definida com hipotensão e tempo até avaliação hospitalar > 60 min: antibiótico ainda na ambulância ou aeronave.',
          'Vasopressor pode ser iniciado por via PERIFÉRICA para restaurar a PAM, sem esperar acesso central.',
          'Alvo de PAM em faixa (por exemplo, dentro de 5 mmHg de 65 mmHg), pois não é factível manter exatamente 65.',
          'Beta-lactâmicos em infusão prolongada após dose de ataque, em vez de bolus.',
          'Desescalada antimicrobiana recomendada quando houver diagnóstico microbiológico e antibiograma.',
          'CONTEXTO: a ACEP anunciou em fevereiro de 2026 que NÃO endossa as diretrizes da SSC, citando risco de dano por fluidos e antibióticos agressivos em população ampla para cumprir prazos arbitrários, e divergência entre as versões adulta e pediátrica. É divergência em aberto, não consenso.'
        ],
        itens: [
          'Definição (Sepsis-3): disfunção orgânica ameaçadora à vida por resposta desregulada à infecção. Choque séptico: vasopressor para PAM ≥ 65 mmHg com lactato > 2 mmol/L após reposição volêmica.',
          'Triagem: qSOFA (FR ≥ 22, alteração de consciência, PAS ≤ 100). SOFA para confirmação hospitalar.',
          'Fluido: bolus inicial de cristaloide IV, seguido de vasopressor se hipotensão persistir. A sugestão de pelo menos 30 mL/kg nas primeiras 3 h permanece, com reavaliação frequente para evitar dano por sub ou sobre-ressuscitação. Após o bolus inicial, individualizar guiando-se pela queda do lactato, não pela normalização.',
          'Noradrenalina é primeira linha (recomendação forte, alta certeza contra dopamina). Adicionar vasopressina em doses crescentes de noradrenalina. Terlipressina: sugerido não usar. Em disfunção cardíaca concomitante, noradrenalina ou adrenalina.',
          'Monitorização invasiva de PA indicada em choque com doses intermediárias a altas de vasopressor, doses escalonadas, múltiplos vasopressores, coletas arteriais frequentes ou medidas não invasivas inconsistentes.',
          'Enfermagem: dois acessos calibrosos, reavaliação hemodinâmica frequente, controle de foco, diurese horária, vigilância de sobrecarga hídrica.'
        ],
        refs: 'Surviving Sepsis Campaign 2026 (Crit Care Med, mar/2026); SSC 2021; ACEP 2026; AMIB'
      },
      {
        titulo: 'Cetoacidose diabética e estado hiperglicêmico hiperosmolar',
        itens: [
          'CAD: glicemia ≥ 250 mg/dL, pH < 7,3, bicarbonato < 18 mEq/L, cetonemia. EHH: glicemia ≥ 600 mg/dL, osmolaridade > 320 mOsm/kg, sem cetoacidose significativa.',
          'Reposição volêmica: SF 0,9% 15-20 mL/kg na primeira hora, depois conforme hemodinâmica e sódio corrigido.',
          'Insulina regular 0,1 U/kg/h em infusão contínua. Iniciar apenas após potássio > 3,3 mEq/L.',
          'Potássio: repor se < 5,2 mEq/L. A insulina desloca potássio para o intracelular e pode causar arritmia grave.',
          'Enfermagem: glicemia capilar horária, controle rigoroso de bomba de infusão, balanço hídrico, vigilância de consciência e de edema cerebral em crianças.'
        ],
        refs: 'Diretriz SBD 2023; ADA 2024; AMIB'
      },
      {
        titulo: 'Distúrbios hidroeletrolíticos graves',
        itens: [
          'Hipercalemia: onda T apiculada, alargamento de QRS, onda sinusoidal. Conduta: gluconato de cálcio 10% 10-30 mL IV, glicose + insulina, beta-agonista, bicarbonato se acidose, diálise se refratário.',
          'Hipocalemia: arritmias e fraqueza. Reposição IV máxima de 10-20 mEq/h em acesso calibroso com monitorização; nunca em bolus.',
          'Hiponatremia grave: correção máxima de 8-10 mEq/L em 24 h para evitar desmielinização osmótica.',
          'Hipernatremia: correção ≤ 10 mEq/L em 24 h, risco de edema cerebral.'
        ],
        refs: 'AMIB; Diretrizes SBPC/ML'
      },
      {
        titulo: 'Insuficiência respiratória e ventilação mecânica',
        itens: [
          'Tipo I (hipoxêmica): PaO2 < 60 mmHg com PaCO2 normal ou baixo. Tipo II (hipercápnica): PaCO2 > 50 mmHg.',
          'Suporte: cateter nasal, máscara com reservatório, VNI (CPAP/BiPAP) em DPOC exacerbado e edema agudo cardiogênico, intubação quando falha.',
          'Ventilação protetora: volume corrente 6 mL/kg de peso predito, PEEP 5-10 cmH2O, FR 12-20 irpm, FiO2 para SatO2 92-96%, platô < 30 cmH2O.',
          'Enfermagem: fixação e posicionamento do tubo, cuff 20-30 cmH2O, higiene brônquica, cabeceira 30-45°, avaliação diária de desmame, prevenção de pneumonia associada à ventilação.'
        ],
        refs: 'AMIB 2021; ARDSNet; SBPT'
      },
      {
        titulo: 'Asma e DPOC exacerbados',
        itens: [
          'Asma grave: salbutamol 2,5-5 mg nebulizado em doses repetidas, ipratrópio, corticoide sistêmico (prednisona 40-60 mg ou metilprednisolona 40-125 mg IV), O2 para SatO2 93-95%, sulfato de magnésio 2 g IV em casos refratários.',
          'DPOC exacerbado: broncodilatador, corticoide, antibiótico se escarro purulento, VNI precoce em acidose respiratória (pH 7,25-7,35), O2 com alvo de SatO2 88-92%.',
          'Cuidado crítico: em DPOC, O2 em alto fluxo sem controle pode precipitar hipercapnia e narcose.'
        ],
        refs: 'GINA 2024; GOLD 2024; SBPT'
      },
      {
        titulo: 'Anafilaxia',
        itens: [
          'Reconhecimento: início súbito após exposição, com comprometimento de via aérea, respiratório ou circulatório, geralmente com urticária e angioedema.',
          'Primeira linha: adrenalina 0,01 mg/kg IM na face lateral da coxa, máximo 0,5 mg. Repetir a cada 5-15 min se necessário.',
          'Adjuvantes: O2, cristaloide 20 mL/kg, anti-histamínico e corticoide — nunca substituem a adrenalina.',
          'Enfermagem: interromper o agente, decúbito dorsal com pernas elevadas, monitorização, observação por 4-6 h pelo risco de reação bifásica.'
        ],
        refs: 'WAO 2020; ASBAI'
      },
      {
        titulo: 'Intoxicações exógenas',
        itens: [
          'Abordagem: ABCDE, identificação do agente e do tempo de exposição, glicemia, ECG, avaliação de toxíndrome.',
          'Antídotos: naloxona (opioides), flumazenil (benzodiazepínicos — contraindicado em uso crônico e intoxicação mista), N-acetilcisteína (paracetamol), glucagon (betabloqueador), bicarbonato (tricíclicos), azul de metileno (metahemoglobinemia).',
          'Carvão ativado: até 1 h da ingestão, com via aérea protegida.',
          'Enfermagem: não induzir vômito, preservar amostras e embalagens, notificar o Centro de Informação Toxicológica, monitorização cardíaca contínua.'
        ],
        refs: 'MS; ABRACIT'
      },
      {
        titulo: 'Queimaduras',
        itens: [
          'Regra dos nove (adulto): cabeça 9%, cada membro superior 9%, cada membro inferior 18%, tronco anterior 18%, tronco posterior 18%, períneo 1%.',
          'Parkland: 4 mL × peso (kg) × %SCQ de Ringer lactato em 24 h — metade nas primeiras 8 h a partir do momento da queimadura.',
          'Via aérea: suspeitar de lesão inalatória em queimadura facial, rouquidão, fuligem em vias aéreas, queimadura em ambiente fechado.',
          'Enfermagem: resfriamento com água corrente em temperatura ambiente (nunca gelo), cobertura com filme estéril, analgesia, prevenção de hipotermia, controle hídrico rigoroso.'
        ],
        refs: 'ATLS 11ª edição (2025); Sociedade Brasileira de Queimaduras'
      }
    ]
  }];
}