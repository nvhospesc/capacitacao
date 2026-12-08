/**
 * NEP HOSPESC — Conteúdo atualizado 2025/2026
 * Arquivo único com as três funções esperadas por getConteudo():
 *   - questoesConcurso()  → 100 questões
 *   - casosClinicos()     → 6 casos
 *   - mapasMentais()      → 5 mapas
 */

function questoesConcurso() {
  return [
    { id: 1, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Durante atendimento a paciente de 62 anos com dor precordial típica, o enfermeiro identifica no monitor elevação do segmento ST em parede anterior. Considerando a diretriz vigente, o tempo máximo recomendado entre a chegada ao serviço com capacidade de angioplastia e a abertura do vaso é de:',
      alternativas: ['30 minutos', '60 minutos', '90 minutos', '120 minutos'],
      correta: 2,
      comentario: 'O tempo porta-balão recomendado é de até 90 minutos. A alternativa A corresponde ao porta-agulha da trombólise. A alternativa B não corresponde a nenhum alvo de diretriz. A alternativa D é o limite aceitável de transferência antes de optar pela trombólise, não o alvo do porta-balão.',
      ref: 'Diretriz SBC de SCA 2021; ESC ACS 2023' },

    { id: 2, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Em relação ao atendimento inicial da síndrome coronariana aguda, o exame que define a estratégia de reperfusão e deve ser realizado em até 10 minutos da chegada é:',
      alternativas: ['Radiografia de tórax', 'Eletrocardiograma de 12 derivações', 'Ecocardiograma transtorácico', 'Troponina ultrassensível'],
      correta: 1,
      comentario: 'O ECG de 12 derivações é o exame que define a conduta e deve ocorrer em até 10 minutos. A alternativa A não define reperfusão. A alternativa C é complementar e não está disponível de imediato em todos os serviços. A alternativa D confirma necrose, mas não define a necessidade imediata de reperfusão.',
      ref: 'Diretriz SBC de SCA 2021' },

    { id: 3, tema: 'cardiologia', banca: 'estilo FGV',
      enunciado: 'Paciente com infarto agudo do miocárdio de parede inferior apresenta hipotensão grave após administração de nitroglicerina. A conduta mais adequada é:',
      alternativas: ['Aumentar a dose do nitrato para reverter o vasoespasmo', 'Suspender o nitrato e administrar volume', 'Administrar betabloqueador endovenoso', 'Realizar cardioversão sincronizada'],
      correta: 1,
      comentario: 'O IAM inferior frequentemente envolve o ventrículo direito, que é dependente de pré-carga. O nitrato reduz a pré-carga e causa hipotensão. A conduta é suspender e repor volume. A alternativa A agrava o quadro. A alternativa C piora a hipotensão. A alternativa D não tem indicação sem arritmia instável.',
      ref: 'Diretriz SBC de SCA 2021; ESC ACS 2023' },

    { id: 4, tema: 'cardiologia', banca: 'estilo IBFC',
      enunciado: 'Sobre a administração de ácido acetilsalicílico no infarto agudo do miocárdio, é correto afirmar que:',
      alternativas: ['Deve ser evitado em todos os pacientes com dor torácica', 'Deve ser administrado por via intravenosa exclusivamente', 'Deve ser mastigado, na dose de 150 a 300 mg, salvo contraindicação', 'Só deve ser administrado após confirmação de troponina elevada'],
      correta: 2,
      comentario: 'O AAS deve ser mastigado para absorção rápida, na dose de 150 a 300 mg, salvo alergia ou sangramento ativo. A alternativa A priva o paciente de benefício comprovado. A alternativa B não é a via preferencial. A alternativa D atrasa o tratamento sem necessidade.',
      ref: 'Diretriz SBC de SCA 2021' },

    { id: 5, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Segundo a AHA 2025, em parada cardiorrespiratória com ritmo chocável, a adrenalina deve ser considerada:',
      alternativas: ['Antes do primeiro choque', 'Após as tentativas iniciais de desfibrilação falharem', 'Somente após 10 minutos de RCP', 'Não é mais indicada nesse ritmo'],
      correta: 1,
      comentario: 'A AHA 2025 mantém a dose de 1 mg a cada 3-5 minutos, mas orienta que, em ritmo chocável, é razoável administrar adrenalina após as tentativas iniciais de desfibrilação falharem, priorizando o choque precoce. A alternativa A inverte a prioridade. A alternativa C atrasa sem base. A alternativa D é falsa.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 6, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Na parada cardiorrespiratória em ritmo de assistolia, a adrenalina deve ser administrada:',
      alternativas: ['Após o segundo ciclo de RCP', 'O mais cedo possível', 'Somente após intubação', 'Após 10 minutos de RCP'],
      correta: 1,
      comentario: 'Em ritmo não chocável não há choque a esperar, portanto a adrenalina deve ser administrada o mais cedo possível. As alternativas A, C e D criam atrasos sem respaldo na diretriz.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 7, tema: 'cardiologia', banca: 'estilo FGV',
      enunciado: 'Sobre a desfibrilação em fibrilação ventricular refratária, a AHA 2025 estabelece que:',
      alternativas: ['A troca de vetor e a desfibrilação sequencial dupla são recomendadas de rotina', 'A troca de vetor e a desfibrilação sequencial dupla não são recomendadas de rotina', 'Deve-se aumentar progressivamente até 720 J', 'Deve-se suspender os choques após o terceiro'],
      correta: 1,
      comentario: 'A AHA 2025 afirma que troca de vetor e desfibrilação sequencial dupla não são recomendadas para uso rotineiro, por utilidade incerta. A alternativa A é o oposto. A alternativa C não existe na prática. A alternativa D contraria o algoritmo.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 8, tema: 'cardiologia', banca: 'estilo IBFC',
      enunciado: 'A relação compressão-ventilação recomendada para adulto em parada cardiorrespiratória, sem via aérea avançada, é de:',
      alternativas: ['15:2', '30:2', '50:2', 'Contínua, sem ventilações'],
      correta: 1,
      comentario: 'A relação é 30:2 sem via aérea avançada. A alternativa A é usada em pediatria com dois socorristas. A alternativa C não existe. A alternativa D só se aplica após via aérea avançada.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 9, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Sobre a profundidade das compressões torácicas em adulto, recomenda-se:',
      alternativas: ['2 a 3 cm', '3 a 4 cm', '5 a 6 cm', '7 a 8 cm'],
      correta: 2,
      comentario: 'A profundidade recomendada é de 5 a 6 cm, com retorno completo do tórax. As alternativas A e B são insuficientes para gerar fluxo. A alternativa D aumenta o risco de lesão sem benefício.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 10, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Após o retorno da circulação espontânea, o alvo de saturação de oxigênio recomendado é:',
      alternativas: ['100% sempre', '94% a 98%', '88% a 92%', '80% a 85%'],
      correta: 1,
      comentario: 'O alvo é 94% a 98%, evitando hiperóxia. A alternativa A causa lesão por reperfusão. A alternativa C é indicada em DPOC exacerbado, não no pós-parada. A alternativa D é hipoxemia grave.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 11, tema: 'cardiologia', banca: 'estilo FGV',
      enunciado: 'No cuidado pós-parada de paciente que não obedece comandos, a AHA 2025 recomenda controle de temperatura com alvo de:',
      alternativas: ['30 a 32 °C por 12 horas', '32 a 37,5 °C por pelo menos 36 horas', '38 °C por 24 horas', 'Não há indicação de controle'],
      correta: 1,
      comentario: 'A faixa recomendada é 32 a 37,5 °C por pelo menos 36 horas. A alternativa A é faixa antiga e mais restrita. A alternativa C é febre, prejudicial ao cérebro lesado. A alternativa D contraria a recomendação.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 12, tema: 'cardiologia', banca: 'estilo IBFC',
      enunciado: 'Sobre a vasopressina na parada cardíaca, a AHA 2025 afirma que:',
      alternativas: ['Substitui a adrenalina com vantagem', 'Não traz vantagem sobre adrenalina isolada', 'Deve ser usada em todos os ritmos', 'Substitui a amiodarona'],
      correta: 1,
      comentario: 'A vasopressina não oferece vantagem sobre adrenalina isolada. As alternativas A, C e D atribuem funções que ela não tem.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 13, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Na taquicardia supraventricular estável, a primeira droga indicada é:',
      alternativas: ['Amiodarona 300 mg', 'Adenosina 6 mg em bolus rápido', 'Atropina 1 mg', 'Adrenalina 1 mg'],
      correta: 1,
      comentario: 'A adenosina 6 mg em bolus rápido é a primeira escolha na TSV estável, com segunda dose de 12 mg se necessário. A alternativa A é usada em TV. A alternativa C é para bradicardia. A alternativa D é para parada.',
      ref: 'AHA 2025; Diretriz SBC de RCP' },

    { id: 14, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Para cardioversão sincronizada de fibrilação atrial com resposta ventricular rápida, a AHA 2025 indica energia inicial de:',
      alternativas: ['50 J', '100 J', '200 J', '360 J'],
      correta: 2,
      comentario: 'A AHA 2025 indica 200 J para FA e flutter com resposta rápida, evitando choques de baixa energia e cardioversão dupla. As alternativas A e B usam energia insuficiente. A alternativa D é energia de desfibrilação monofásica.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 15, tema: 'cardiologia', banca: 'estilo FGV',
      enunciado: 'Na bradicardia com instabilidade hemodinâmica, a primeira droga indicada é:',
      alternativas: ['Atropina 1 mg IV', 'Adenosina 6 mg IV', 'Amiodarona 150 mg IV', 'Metoprolol 5 mg IV'],
      correta: 0,
      comentario: 'A atropina 1 mg IV a cada 3-5 minutos, até 3 mg, é a primeira escolha. A alternativa B é para taquicardia. A alternativa C é para TV. A alternativa D agrava a bradicardia.',
      ref: 'AHA 2025; Diretriz SBC de RCP' },

    { id: 16, tema: 'cardiologia', banca: 'estilo IBFC',
      enunciado: 'Sobre o edema agudo de pulmão cardiogênico hipertensivo, é correto afirmar que:',
      alternativas: ['A ventilação não invasiva está contraindicada', 'A ventilação não invasiva é benéfica e deve ser considerada precocemente', 'Deve-se administrar volume generosamente', 'O paciente deve permanecer em decúbito dorsal'],
      correta: 1,
      comentario: 'A VNI reduz o trabalho respiratório e melhora a oxigenação no edema agudo hipertensivo. A alternativa A priva o paciente de benefício. A alternativa C agrava a congestão. A alternativa D piora a dispneia.',
      ref: 'Diretriz SBC de IC; ESC HF 2021' },

    { id: 17, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Na emergência hipertensiva com encefalopatia, a redução da pressão arterial na primeira hora deve ser de no máximo:',
      alternativas: ['10%', '25%', '50%', '70%'],
      correta: 1,
      comentario: 'A redução máxima é de 25% na primeira hora, seguida de queda gradual em 24-48 horas. Reduções maiores causam hipoperfusão de órgãos-alvo. As alternativas C e D são perigosas.',
      ref: 'Diretriz SBC de Hipertensão Arterial 2020' },

    { id: 18, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Sobre o uso de nifedipino sublingual na emergência hipertensiva, é correto afirmar que:',
      alternativas: ['É a primeira escolha em todos os casos', 'É contraindicado pelo risco de queda brusca e imprevisível da pressão', 'Deve ser usado apenas em idosos', 'Substitui o nitroprussiato com vantagem'],
      correta: 1,
      comentario: 'O nifedipino sublingual é contraindicado por causar queda brusca e imprevisível, com risco de isquemia. As alternativas A, C e D contrariam a recomendação.',
      ref: 'Diretriz SBC de Hipertensão Arterial 2020' },

    { id: 19, tema: 'cardiologia', banca: 'estilo FGV',
      enunciado: 'Na dissecção aguda de aorta, a meta terapêutica inicial é:',
      alternativas: ['PAS < 120 mmHg e FC < 60 bpm', 'PAS < 180 mmHg e FC < 100 bpm', 'PAS < 90 mmHg e FC < 50 bpm', 'Manter a pressão de admissão'],
      correta: 0,
      comentario: 'Na dissecção, busca-se PAS < 120 mmHg e FC < 60 bpm para reduzir o estresse na parede aórtica. A alternativa B é insuficiente. A alternativa C causa hipoperfusão. A alternativa D permite progressão da dissecção.',
      ref: 'Diretriz SBC de Hipertensão Arterial 2020; ESC 2023' },

    { id: 20, tema: 'cardiologia', banca: 'estilo IBFC',
      enunciado: 'A amiodarona na parada cardíaca por fibrilação ventricular refratária deve ser administrada na dose de:',
      alternativas: ['150 mg em bolus', '300 mg em bolus, com segunda dose de 150 mg', '1 g em infusão contínua', '900 mg em bolus único'],
      correta: 1,
      comentario: 'A dose é 300 mg em bolus após o terceiro choque, com segunda dose de 150 mg. A alternativa A é dose de manutenção em taquicardia estável. As alternativas C e D são doses excessivas.',
      ref: 'AHA 2025; Diretriz SBC de RCP' },

    { id: 21, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Sobre a RCP mecânica na parada cardíaca, a AHA 2025 estabelece que:',
      alternativas: ['Deve ser usada em todos os casos', 'O uso rotineiro é desencorajado, podendo ser considerada quando a RCP manual for insegura ou impraticável', 'Substitui a RCP manual com vantagem comprovada', 'É contraindicada em qualquer situação'],
      correta: 1,
      comentario: 'O uso rotineiro é desencorajado, mas pode ser considerada em situações específicas, como transporte ou ambiente inseguro. As alternativas A e C generalizam. A alternativa D ignora as situações em que é útil.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 22, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Em gestante em parada cardíaca, a cesariana de reanimação deve ter como meta a realização do parto em até:',
      alternativas: ['2 minutos', '5 minutos', '10 minutos', '15 minutos'],
      correta: 1,
      comentario: 'A meta é a realização do parto em até 5 minutos do início da parada, o que melhora a chance de retorno da circulação materna. As demais alternativas atrasam o procedimento além do recomendado.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 23, tema: 'cardiologia', banca: 'estilo FGV',
      enunciado: 'Sobre o uso rotineiro de cálcio, bicarbonato e magnésio durante a parada cardíaca, a AHA 2025 recomenda:',
      alternativas: ['Uso rotineiro em todos os pacientes', 'Não são recomendados de rotina, exceto em causas reversíveis específicas', 'Uso apenas em ritmo chocável', 'Uso obrigatório após o terceiro choque'],
      correta: 1,
      comentario: 'Esses fármacos não são recomendados de rotina, sendo reservados a situações específicas como hipercalemia, acidose grave ou hipomagnesemia. As demais alternativas generalizam o uso.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 24, tema: 'cardiologia', banca: 'estilo IBFC',
      enunciado: 'Sobre o acesso vascular na parada cardíaca, a AHA 2025 recomenda:',
      alternativas: ['Acesso intraósseo como primeira escolha', 'Acesso intravenoso preferencial, com intraósseo se falhar ou atrasar', 'Acesso central obrigatório', 'Acesso intramuscular'],
      correta: 1,
      comentario: 'O acesso intravenoso é preferencial, com intraósseo quando falha ou atrasa. A alternativa A inverte a preferência. A alternativa C atrasa o tratamento. A alternativa D não é via de reanimação.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 25, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'A tríade de Beck, sugestiva de tamponamento cardíaco, é composta por:',
      alternativas: ['Hipotensão, turgência jugular e abafamento de bulhas', 'Hipertensão, bradicardia e respiração irregular', 'Hipotensão, taquicardia e febre', 'Dor torácica, dispneia e hemoptise'],
      correta: 0,
      comentario: 'A tríade de Beck é hipotensão, turgência jugular e abafamento de bulhas. A alternativa B é a tríade de Cushing. A alternativa C sugere choque séptico. A alternativa D sugere tromboembolismo.',
      ref: 'ATLS 11ª edição (2025)' },

    { id: 26, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'Sobre o cuidado imediato após o retorno da circulação espontânea, é correto afirmar que se deve:',
      alternativas: ['Manter hiperventilação profilática', 'Evitar hipotensão, hipóxia e hiperóxia', 'Suspender a monitorização se o paciente acordar', 'Administrar rotineiramente bicarbonato'],
      correta: 1,
      comentario: 'O cuidado pós-parada busca evitar hipotensão, hipóxia e hiperóxia, todas associadas a pior prognóstico neurológico. A alternativa A causa vasoconstrição cerebral. A alternativa C expõe o paciente a recaída. A alternativa D não tem indicação rotineira.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 27, tema: 'neurologia', banca: 'estilo VUNESP',
      enunciado: 'Sobre a janela terapêutica da trombólise no AVC isquêmico, é correto afirmar que é de até:',
      alternativas: ['2 horas', '4,5 horas', '12 horas', '24 horas'],
      correta: 1,
      comentario: 'A janela padrão é de até 4,5 horas do início dos sintomas. A alternativa C confunde com a janela de trombectomia. A alternativa D corresponde à trombectomia em casos selecionados por imagem. A alternativa A é restritiva.',
      ref: 'Diretriz SBC/ABN de AVC 2022; AHA/ASA' },

    { id: 28, tema: 'neurologia', banca: 'estilo FGV',
      enunciado: 'Após trombólise no AVC isquêmico, a meta pressórica nas primeiras 24 horas é:',
      alternativas: ['PA < 180/105 mmHg', 'PA < 120/80 mmHg', 'PA < 220/120 mmHg', 'Sem controle pressórico'],
      correta: 0,
      comentario: 'Manter PA < 180/105 mmHg reduz o risco de transformação hemorrágica. A alternativa B causa hipoperfusão. A alternativa C permite níveis de risco. A alternativa D contraria o cuidado padrão.',
      ref: 'Diretriz SBC/ABN de AVC 2022' },

    { id: 29, tema: 'neurologia', banca: 'estilo IBFC',
      enunciado: 'A tríade de Cushing, indicativa de hipertensão intracraniana, é composta por:',
      alternativas: ['Hipertensão, bradicardia e respiração irregular', 'Hipotensão, taquicardia e febre', 'Hipertensão, taquicardia e sudorese', 'Hipotensão, bradicardia e hipotermia'],
      correta: 0,
      comentario: 'A tríade de Cushing é sinal tardio de herniação iminente: hipertensão, bradicardia e alteração do padrão respiratório. As demais alternativas descrevem choque ou resposta inflamatória.',
      ref: 'AMIB 2021; ATLS 11ª edição' },

    { id: 30, tema: 'neurologia', banca: 'estilo VUNESP',
      enunciado: 'No estado de mal epiléptico, a droga de primeira linha é:',
      alternativas: ['Fenitoína 20 mg/kg', 'Benzodiazepínico', 'Fenobarbital', 'Levetiracetam'],
      correta: 1,
      comentario: 'O benzodiazepínico é a primeira linha. Fenitoína, levetiracetam e ácido valproico são segunda linha. O fenobarbital é reservado a casos refratários.',
      ref: 'ILAE 2015; AMIB 2021' },

    { id: 31, tema: 'neurologia', banca: 'estilo FEPESE',
      enunciado: 'Sobre a administração de fenitoína endovenosa, é correto afirmar que:',
      alternativas: ['Deve ser diluída em soro glicosado', 'Precipita em soro glicosado e exige acesso calibroso com monitorização cardíaca', 'Pode ser administrada em bolus rápido', 'Não exige monitorização'],
      correta: 1,
      comentario: 'A fenitoína precipita em soro glicosado, exige acesso calibroso e infusão lenta (máx 50 mg/min) com monitorização cardíaca. As alternativas A, C e D descrevem práticas de risco.',
      ref: 'AMIB 2021; literatura farmacológica' },

    { id: 32, tema: 'neurologia', banca: 'estilo FGV',
      enunciado: 'A escala de Glasgow avalia:',
      alternativas: ['Abertura ocular, resposta verbal e resposta motora', 'Pupilas, reflexos e força', 'Sensibilidade, coordenação e marcha', 'Frequência respiratória, pulso e pressão'],
      correta: 0,
      comentario: 'O Glasgow pontua abertura ocular (1-4), resposta verbal (1-5) e resposta motora (1-6), total de 3 a 15. As demais alternativas descrevem outros exames.',
      ref: 'ATLS 11ª edição; BTF' },

    { id: 33, tema: 'neurologia', banca: 'estilo IBFC',
      enunciado: 'A indicação de intubação orotraqueal por rebaixamento de consciência costuma ser considerada a partir de Glasgow:',
      alternativas: ['≤ 12', '≤ 10', '≤ 8', '≤ 5'],
      correta: 2,
      comentario: 'Glasgow ≤ 8 é o marco clássico para proteção de via aérea. As alternativas A e B são limiares mais altos, que podem atrasar a proteção. A alternativa D é tardia e aumenta a mortalidade.',
      ref: 'ATLS 11ª edição; AMIB' },

    { id: 34, tema: 'neurologia', banca: 'estilo VUNESP',
      enunciado: 'No AVC isquêmico, a tomografia de crânio sem contraste deve ser realizada, idealmente, em até:',
      alternativas: ['10 minutos', '20 a 25 minutos', '60 minutos', '4 horas'],
      correta: 1,
      comentario: 'A meta é 20 a 25 minutos da chegada. A alternativa A é ideal, mas nem sempre factível. As alternativas C e D atrasam a decisão terapêutica.',
      ref: 'Diretriz SBC/ABN de AVC 2022' },

    { id: 35, tema: 'neurologia', banca: 'estilo FEPESE',
      enunciado: 'Após trombólise no AVC isquêmico, qual procedimento é contraindicado nas primeiras 24 horas?',
      alternativas: ['Avaliação neurológica seriada', 'Punção arterial', 'Controle de glicemia', 'Monitorização de saturação'],
      correta: 1,
      comentario: 'A punção arterial é contraindicada nas primeiras 24 horas pelo risco de sangramento. As demais são condutas recomendadas e seguras.',
      ref: 'Diretriz SBC/ABN de AVC 2022' },

    { id: 36, tema: 'neurologia', banca: 'estilo FGV',
      enunciado: 'Na hipertensão intracraniana, a cabeceira deve ser mantida em:',
      alternativas: ['0°', '15°', '30°', '90°'],
      correta: 2,
      comentario: 'A cabeceira a 30° favorece o retorno venoso sem comprometer a perfusão cerebral. A alternativa A aumenta a pressão intracraniana. A alternativa B é insuficiente. A alternativa D pode reduzir a perfusão.',
      ref: 'AMIB 2021; Neurocritical Care Society' },

    { id: 37, tema: 'neurologia', banca: 'estilo IBFC',
      enunciado: 'Sobre o AVC hemorrágico, é correto afirmar que:',
      alternativas: ['A trombólise é indicada', 'O controle rigoroso da pressão arterial é parte essencial do tratamento', 'A heparina é a primeira escolha', 'A cabeceira deve ficar a 0°'],
      correta: 1,
      comentario: 'O controle pressórico rigoroso é essencial. A alternativa A é contraindicada. A alternativa C agrava o sangramento. A alternativa D aumenta a pressão intracraniana.',
      ref: 'Diretriz SBC/ABN de AVC 2022' },

    { id: 38, tema: 'neurologia', banca: 'estilo VUNESP',
      enunciado: 'A trombectomia mecânica no AVC isquêmico pode ser realizada em até 24 horas quando:',
      alternativas: ['O paciente tiver menos de 50 anos', 'Houver seleção por imagem de perfusão', 'A pressão estiver acima de 200 mmHg', 'O paciente estiver anticoagulado'],
      correta: 1,
      comentario: 'A janela estendida até 24 horas depende de seleção por imagem (DAWN e DEFUSE-3). A alternativa A não é critério. A alternativa C é contraindicação. A alternativa D aumenta o risco hemorrágico.',
      ref: 'Diretriz SBC/ABN de AVC 2022; DAWN; DEFUSE-3' },

    { id: 39, tema: 'neurologia', banca: 'estilo FEPESE',
      enunciado: 'No atendimento inicial ao AVC, a glicemia capilar é realizada principalmente para:',
      alternativas: ['Definir a dose de trombolítico', 'Excluir hipoglicemia, que simula déficit focal', 'Calcular o NIHSS', 'Indicar trombectomia'],
      correta: 1,
      comentario: 'A hipoglicemia pode simular AVC e deve ser excluída imediatamente. A alternativa A não depende da glicemia. A alternativa C é escala clínica. A alternativa D depende de imagem.',
      ref: 'Diretriz SBC/ABN de AVC 2022' },

    { id: 40, tema: 'neurologia', banca: 'estilo FGV',
      enunciado: 'Sobre o trauma raquimedular, o choque neurogênico caracteriza-se por:',
      alternativas: ['Hipotensão com taquicardia e pele fria', 'Hipotensão com bradicardia e pele quente', 'Hipertensão com bradicardia', 'Hipertensão com taquicardia'],
      correta: 1,
      comentario: 'O choque neurogênico cursa com hipotensão, bradicardia e pele quente por perda do tônus simpático. As demais alternativas descrevem choque hemorrágico ou outras condições.',
      ref: 'ATLS 11ª edição (2025)' },

    { id: 41, tema: 'clinicas', banca: 'estilo VUNESP',
      enunciado: 'Segundo a Surviving Sepsis Campaign 2026, em choque séptico possível, provável ou definido, o antibiótico deve ser administrado:',
      alternativas: ['Em até 6 horas', 'Imediatamente, idealmente em até 1 hora do reconhecimento', 'Após confirmação microbiológica', 'Em até 24 horas'],
      correta: 1,
      comentario: 'A SSC 2026 recomenda antibiótico imediatamente, idealmente em até 1 hora, no choque séptico. A alternativa A é prazo antigo. A alternativa C atrasa o tratamento. A alternativa D é incompatível com a gravidade.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 42, tema: 'clinicas', banca: 'estilo FEPESE',
      enunciado: 'Na sepse possível SEM choque, a SSC 2026 sugere antibiótico em até:',
      alternativas: ['1 hora', '3 horas, após investigação rápida e tempo-limitada', '6 horas', '12 horas'],
      correta: 1,
      comentario: 'Sem choque, a diretriz sugere investigação rápida e tempo-limitada, com antibiótico em até 3 horas se a preocupação com infecção persistir. A alternativa A aplica-se ao choque. As alternativas C e D atrasam sem base.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 43, tema: 'clinicas', banca: 'estilo FGV',
      enunciado: 'Sobre o início do vasopressor no choque séptico, a SSC 2026 sugere:',
      alternativas: ['Aguardar acesso venoso central', 'Iniciar por via periférica para restaurar a PAM, sem atrasar até acesso central', 'Usar apenas dopamina', 'Iniciar apenas após normalizar o lactato'],
      correta: 1,
      comentario: 'A SSC 2026 sugere iniciar vasopressor periférico para restaurar a PAM, sem atrasar até acesso central. A alternativa A é a prática antiga que a diretriz mudou. A alternativa C contraria a recomendação por noradrenalina. A alternativa D inverte a lógica do tratamento.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 44, tema: 'clinicas', banca: 'estilo IBFC',
      enunciado: 'O vasopressor de primeira escolha no choque séptico é:',
      alternativas: ['Dopamina', 'Noradrenalina', 'Adrenalina', 'Dobutamina'],
      correta: 1,
      comentario: 'A noradrenalina é primeira linha, com recomendação forte e alta certeza contra a dopamina. A adrenalina é reservada a casos refratários ou disfunção cardíaca. A dobutamina é inotrópico.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 45, tema: 'clinicas', banca: 'estilo VUNESP',
      enunciado: 'Sobre o alvo de pressão arterial média no choque séptico, a SSC 2026 recomenda:',
      alternativas: ['Exatamente 65 mmHg, sem variação', 'Uma faixa razoável, por exemplo dentro de 5 mmHg de 65 mmHg', 'PAM ≥ 90 mmHg em todos', 'PAM ≥ 50 mmHg'],
      correta: 1,
      comentario: 'A diretriz reconhece que não é factível manter exatamente 65 mmHg e recomenda uma faixa razoável. A alternativa A é impraticável. A alternativa C é excessiva. A alternativa D é insuficiente.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 46, tema: 'clinicas', banca: 'estilo FEPESE',
      enunciado: 'Sobre a ACEP e as diretrizes da Surviving Sepsis Campaign 2026, é correto afirmar que:',
      alternativas: ['A ACEP endossou integralmente', 'A ACEP anunciou em fevereiro de 2026 que não endossa as diretrizes', 'A ACEP participou da governança da SSC', 'Não houve posicionamento'],
      correta: 1,
      comentario: 'A ACEP anunciou em fevereiro de 2026 que não endossa as diretrizes, citando preocupação com o dano de fluidos e antibióticos agressivos em população ampla para cumprir prazos, e divergência entre as versões adulta e pediátrica. A alternativa C é justamente a crítica feita.',
      ref: 'ACEP, fev/2026' },

    { id: 47, tema: 'clinicas', banca: 'estilo FGV',
      enunciado: 'Sobre a reposição volêmica na sepse segundo a SSC 2026, é correto afirmar que:',
      alternativas: ['Deve continuar até a normalização completa do lactato', 'Deve ser individualizada após o bolus inicial, guiando-se pela queda do lactato', 'Está contraindicada em todos os casos', 'Deve ser feita apenas com albumina'],
      correta: 1,
      comentario: 'A diretriz orienta individualizar após o bolus inicial, guiando-se pela queda do lactato e não pela normalização. A alternativa A é explicitamente desaconselhada. A alternativa C é falsa. A alternativa D não é a recomendação geral.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 48, tema: 'clinicas', banca: 'estilo IBFC',
      enunciado: 'Sobre a infusão de antibióticos beta-lactâmicos na sepse, a SSC 2026 recomenda:',
      alternativas: ['Bolus rápido sempre', 'Infusão prolongada após dose de ataque', 'Infusão intramuscular', 'Suspender após 24 horas'],
      correta: 1,
      comentario: 'A diretriz recomenda infusão prolongada após dose de ataque, o que melhora o tempo acima da concentração inibitória mínima. A alternativa A é a prática antiga. A alternativa C não é via adequada. A alternativa D ignora o tempo de tratamento.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 49, tema: 'clinicas', banca: 'estilo VUNESP',
      enunciado: 'Na cetoacidose diabética, a insulina só deve ser iniciada quando o potássio estiver:',
      alternativas: ['Acima de 3,3 mEq/L', 'Acima de 5,5 mEq/L', 'Abaixo de 3,0 mEq/L', 'Independente do valor'],
      correta: 0,
      comentario: 'A insulina desloca potássio para o intracelular. Iniciar com K+ < 3,3 mEq/L pode causar arritmia grave. A alternativa B atrasa desnecessariamente. A alternativa C é a condição de risco. A alternativa D ignora o risco de hipocalemia fatal.',
      ref: 'Diretriz SBD 2023; ADA 2024' },

    { id: 50, tema: 'clinicas', banca: 'estilo FEPESE',
      enunciado: 'Na anafilaxia, a via e a dose de adrenalina recomendadas são:',
      alternativas: ['IV, 1 mg em bolus', 'IM, 0,01 mg/kg na face lateral da coxa', 'SC, 0,5 mg no braço', 'IM, 1 mg na região glútea'],
      correta: 1,
      comentario: 'A adrenalina IM na face lateral da coxa (0,01 mg/kg, máx 0,5 mg) é a primeira linha pela absorção rápida. A alternativa A é reservada a ambiente controlado. A via SC tem absorção errática. A alternativa D usa dose e local inadequados.',
      ref: 'WAO 2020; ASBAI' },

    { id: 51, tema: 'clinicas', banca: 'estilo FGV',
      enunciado: 'Na fórmula de Parkland para queimaduras, o volume calculado deve ser infundido com Ringer lactato, sendo:',
      alternativas: ['Metade nas primeiras 8 horas e metade nas 16 horas seguintes', 'Tudo nas primeiras 8 horas', 'Metade nas primeiras 12 horas', 'Tudo em 24 horas de forma linear'],
      correta: 0,
      comentario: 'Parkland: 4 mL × peso × %SCQ em 24 h, com metade nas primeiras 8 horas contadas do momento da queimadura. A alternativa B causa sobrecarga. As alternativas C e D não correspondem à fórmula.',
      ref: 'ATLS 11ª edição; Sociedade Brasileira de Queimaduras' },

    { id: 52, tema: 'clinicas', banca: 'estilo IBFC',
      enunciado: 'Na hipercalemia grave com alterações eletrocardiográficas, a primeira medida é:',
      alternativas: ['Insulina com glicose', 'Gluconato de cálcio intravenoso', 'Furosemida', 'Beta-agonista inalatório'],
      correta: 1,
      comentario: 'O cálcio estabiliza a membrana miocárdica e é a primeira medida quando há alteração no ECG. As alternativas A, C e D reduzem o potássio, mas não protegem o coração imediatamente.',
      ref: 'AMIB; literatura nefrológica' },

    { id: 53, tema: 'clinicas', banca: 'estilo VUNESP',
      enunciado: 'Sobre a reposição de potássio por via intravenosa, é correto afirmar que:',
      alternativas: ['Pode ser feita em bolus', 'Deve ser feita em acesso calibroso, com velocidade controlada e monitorização', 'Não exige monitorização', 'Deve ser feita em via periférica de pequeno calibre'],
      correta: 1,
      comentario: 'A reposição exige acesso calibroso, velocidade controlada e monitorização cardíaca. A alternativa A causa arritmia fatal. A alternativa C ignora o risco. A alternativa D causa flebite e não permite velocidade adequada.',
      ref: 'AMIB; diretrizes de eletrólitos' },

    { id: 54, tema: 'clinicas', banca: 'estilo FEPESE',
      enunciado: 'Na ventilação mecânica protetora do paciente com síndrome do desconforto respiratório agudo, o volume corrente recomendado é de:',
      alternativas: ['4 mL/kg de peso predito', '6 mL/kg de peso predito', '10 mL/kg de peso predito', '12 mL/kg de peso real'],
      correta: 1,
      comentario: 'O volume corrente é 6 mL/kg de peso predito, com platô abaixo de 30 cmH2O. A alternativa A pode ser usada em casos selecionados, mas não é o alvo padrão. As alternativas C e D causam volutrauma.',
      ref: 'ARDSNet; AMIB 2021' },

    { id: 55, tema: 'clinicas', banca: 'estilo FGV',
      enunciado: 'Em paciente com DPOC exacerbado, o alvo de saturação de oxigênio é:',
      alternativas: ['88% a 92%', '94% a 98%', '100%', '80% a 85%'],
      correta: 0,
      comentario: 'No DPOC, o alvo é 88% a 92% para evitar hipercapnia e narcose. A alternativa B é o alvo geral. A alternativa C causa hiperóxia. A alternativa D é hipoxemia grave.',
      ref: 'GOLD 2024; SBPT' },

    { id: 56, tema: 'clinicas', banca: 'estilo IBFC',
      enunciado: 'Sobre a pressão do cuff do tubo orotraqueal, recomenda-se manter entre:',
      alternativas: ['10 e 15 cmH2O', '20 e 30 cmH2O', '40 e 50 cmH2O', '60 e 70 cmH2O'],
      correta: 1,
      comentario: 'A faixa de 20 a 30 cmH2O evita aspiração e isquemia da mucosa traqueal. A alternativa A permite microaspiração. As alternativas C e D causam isquemia e estenose.',
      ref: 'AMIB; SBPT' },

    { id: 57, tema: 'clinicas', banca: 'estilo VUNESP',
      enunciado: 'Na intoxicação por opioide com depressão respiratória, o antídoto indicado é:',
      alternativas: ['Flumazenil', 'Naloxona', 'N-acetilcisteína', 'Azul de metileno'],
      correta: 1,
      comentario: 'A naloxona reverte a depressão respiratória por opioide. O flumazenil é antídoto de benzodiazepínico. A N-acetilcisteína é para paracetamol. O azul de metileno é para metahemoglobinemia.',
      ref: 'MS; ABRACIT' },

    { id: 58, tema: 'clinicas', banca: 'estilo FEPESE',
      enunciado: 'Sobre o carvão ativado na intoxicação exógena, é correto afirmar que:',
      alternativas: ['Deve ser administrado em todos os casos', 'É mais eficaz quando administrado até 1 hora da ingestão, com via aérea protegida', 'Substitui a lavagem gástrica em todos os casos', 'Deve ser administrado por via intravenosa'],
      correta: 1,
      comentario: 'O carvão é mais eficaz até 1 hora da ingestão e exige via aérea protegida pelo risco de aspiração. A alternativa A ignora contraindicações. A alternativa C generaliza. A alternativa D não existe.',
      ref: 'MS; ABRACIT' },

    { id: 59, tema: 'clinicas', banca: 'estilo FGV',
      enunciado: 'Na asma grave refratária ao tratamento inicial, pode-se considerar:',
      alternativas: ['Sulfato de magnésio 2 g IV', 'Betabloqueador endovenoso', 'Adenosina 6 mg IV', 'Morfina em dose alta'],
      correta: 0,
      comentario: 'O sulfato de magnésio 2 g IV é opção em asma grave refratária. O betabloqueador causa broncoespasmo. A adenosina pode desencadear broncoespasmo. A morfina deprime a respiração.',
      ref: 'GINA 2024; SBPT' },

    { id: 60, tema: 'clinicas', banca: 'estilo IBFC',
      enunciado: 'Sobre a insuficiência respiratória tipo II, é correto afirmar que:',
      alternativas: ['Cursa com PaO2 baixa e PaCO2 normal', 'Cursa com PaCO2 acima de 50 mmHg', 'É sempre de origem cardíaca', 'Não responde à ventilação não invasiva'],
      correta: 1,
      comentario: 'A tipo II é hipercápnica, com PaCO2 > 50 mmHg. A alternativa A descreve a tipo I. A alternativa C ignora causas pulmonares e neuromusculares. A alternativa D é falsa — a VNI é justamente útil na acidose respiratória.',
      ref: 'AMIB 2021; SBPT' },

    { id: 61, tema: 'trauma', banca: 'estilo VUNESP',
      enunciado: 'Na ATLS 11ª edição, o que representa o "x" no xABCDE?',
      alternativas: ['Exame neurológico', 'Controle da hemorragia exsanguinante, antes da via aérea', 'Exposição e prevenção de hipotermia', 'Radiografia de tórax'],
      correta: 1,
      comentario: 'O "x" representa o controle da hemorragia exsanguinante, que vem antes da via aérea em sangramento externo catastrófico. A alternativa A corresponde ao D. A alternativa C corresponde ao E. A alternativa D é exame de imagem.',
      ref: 'ATLS 11ª edição (ACS, 2025)' },

    { id: 62, tema: 'trauma', banca: 'estilo FEPESE',
      enunciado: 'Sobre a reanimação com controle de danos formalizada na ATLS 11ª edição, é correto afirmar que prioriza:',
      alternativas: ['Grandes volumes de cristaloide', 'Controle do sangramento, hipotensão permissiva, sangue total e limitação de cristaloides', 'Transfusão apenas após tipagem completa', 'Controle de hemorragia apenas em centro cirúrgico'],
      correta: 1,
      comentario: 'A ATLS 11 formalizou a reanimação com controle de danos com esses quatro pilares. A alternativa A é o oposto. A alternativa C atrasa a transfusão. A alternativa D ignora o controle precoce no local.',
      ref: 'ATLS 11ª edição (ACS, 2025)' },

    { id: 63, tema: 'trauma', banca: 'estilo FGV',
      enunciado: 'A tríade letal do trauma é composta por:',
      alternativas: ['Hipotermia, acidose e coagulopatia', 'Hipotensão, taquicardia e anemia', 'Hipóxia, hipercapnia e acidose', 'Hemorragia, infecção e falência de órgãos'],
      correta: 0,
      comentario: 'Hipotermia, acidose metabólica e coagulopatia formam um ciclo que agrava mutuamente e aumenta a mortalidade. As demais alternativas descrevem outros quadros.',
      ref: 'ATLS 11ª edição; ABRAMEDE' },

    { id: 64, tema: 'trauma', banca: 'estilo IBFC',
      enunciado: 'Diante de suspeita de pneumotórax hipertensivo com instabilidade, a conduta imediata é:',
      alternativas: ['Aguardar radiografia de tórax', 'Descompressão com agulha seguida de drenagem torácica', 'Intubação orotraqueal isolada', 'Pericardiocentese'],
      correta: 1,
      comentario: 'O pneumotórax hipertensivo é diagnóstico clínico e exige descompressão imediata, sem aguardar imagem. A alternativa A pode levar a óbito. A alternativa C não resolve a causa. A alternativa D é para tamponamento.',
      ref: 'ATLS 11ª edição' },

    { id: 65, tema: 'trauma', banca: 'estilo VUNESP',
      enunciado: 'A dose de ácido tranexâmico no trauma hemorrágico é:',
      alternativas: ['500 mg IV em 5 minutos', '1 g IV em 10 minutos, seguido de 1 g em 8 horas', '3 g em bolus único', '2 g por via oral'],
      correta: 1,
      comentario: 'A dose é 1 g IV em 10 minutos, até 3 horas do trauma, seguida de 1 g em 8 horas. A alternativa A é subdose. A alternativa C é excessiva. A alternativa D não é via adequada no trauma grave.',
      ref: 'CRASH-2; ATLS 11ª edição' },

    { id: 66, tema: 'trauma', banca: 'estilo FEPESE',
      enunciado: 'Sobre o hemotórax maciço, a indicação cirúrgica ocorre quando a drenagem inicial é superior a:',
      alternativas: ['200 mL', '500 mL', '1.500 mL', '3.000 mL'],
      correta: 2,
      comentario: 'Drenagem > 1.500 mL imediatos ou > 200 mL/h por 2-4 horas indica cirurgia. As alternativas A e B são volumes esperados. A alternativa D é volume já incompatível com sobrevida sem intervenção.',
      ref: 'ATLS 11ª edição' },

    { id: 67, tema: 'trauma', banca: 'estilo FGV',
      enunciado: 'Na amputação traumática, o segmento amputado deve ser:',
      alternativas: ['Colocado diretamente em gelo', 'Envolvido em gaze estéril, em saco plástico, com gelo indireto', 'Mergulhado em soro fisiológico gelado', 'Descartado, pois não há possibilidade de reimplante'],
      correta: 1,
      comentario: 'O segmento deve ser envolto em gaze estéril, colocado em saco plástico e mantido com gelo indireto. A alternativa A causa lesão por congelamento. A alternativa C causa maceração. A alternativa D é incorreta.',
      ref: 'ATLS 11ª edição; ABRAMEDE' },

    { id: 68, tema: 'trauma', banca: 'estilo IBFC',
      enunciado: 'A síndrome compartimental caracteriza-se por:',
      alternativas: ['Dor desproporcional, parestesia, palidez e paralisia', 'Dor proporcional ao trauma e pulso amplo', 'Rubor, calor e edema leve', 'Ausência de dor'],
      correta: 0,
      comentario: 'O quadro clássico inclui dor desproporcional, parestesia, palidez, paralisia e ausência de pulso em fase tardia. As demais alternativas não descrevem a síndrome.',
      ref: 'ATLS 11ª edição' },

    { id: 69, tema: 'trauma', banca: 'estilo VUNESP',
      enunciado: 'Na classificação do choque hemorrágico pela ATLS, a classe III corresponde a perda de:',
      alternativas: ['Até 15%', '15% a 30%', '30% a 40%', 'Mais de 40%'],
      correta: 2,
      comentario: 'A classe III corresponde a 30% a 40% de perda, com hipotensão e confusão. A alternativa A é classe I. A alternativa B é classe II. A alternativa D é classe IV, com letargia e pulso filiforme.',
      ref: 'ATLS 11ª edição' },

    { id: 70, tema: 'trauma', banca: 'estilo FEPESE',
      enunciado: 'Sobre a fratura de pelve com instabilidade hemodinâmica, a medida inicial é:',
      alternativas: ['Tração cutânea', 'Imobilização com cinta pélvica na altura dos trocanteres', 'Cirurgia imediata sem estabilização', 'Apenas analgesia'],
      correta: 1,
      comentario: 'A cinta pélvica reduz o volume da pelve e o sangramento retroperitoneal. A alternativa A não estabiliza a pelve. A alternativa C ignora a estabilização inicial. A alternativa D é insuficiente.',
      ref: 'ATLS 11ª edição' },

    { id: 71, tema: 'trauma', banca: 'estilo FGV',
      enunciado: 'No trauma cranioencefálico grave, deve-se evitar:',
      alternativas: ['Normocapnia', 'Hipotensão e hipóxia', 'Cabeceira a 30°', 'Controle de temperatura'],
      correta: 1,
      comentario: 'Hipotensão e hipóxia agravam a lesão cerebral secundária e devem ser evitadas. As demais são condutas recomendadas.',
      ref: 'ATLS 11ª edição; Brain Trauma Foundation' },

    { id: 72, tema: 'trauma', banca: 'estilo IBFC',
      enunciado: 'Sobre a exposição no atendimento ao politraumatizado, é correto afirmar que:',
      alternativas: ['O paciente deve permanecer exposto durante todo o atendimento', 'Deve-se prevenir a hipotermia com manta térmica e fluidos aquecidos', 'A hipotermia não interfere no prognóstico', 'O exame do dorso é dispensável'],
      correta: 1,
      comentario: 'A exposição deve ser breve e acompanhada de prevenção de hipotermia. A alternativa A agrava a tríade letal. A alternativa C é falsa. A alternativa D ignora lesões posteriores.',
      ref: 'ATLS 11ª edição' },

    { id: 73, tema: 'trauma', banca: 'estilo VUNESP',
      enunciado: 'No trauma, a hipotensão permissiva é indicada:',
      alternativas: ['Em todos os pacientes', 'Em pacientes com sangramento ativo não controlado, até o controle cirúrgico', 'Em pacientes com TCE grave isolado', 'Em gestantes'],
      correta: 1,
      comentario: 'A hipotensão permissiva é usada em sangramento ativo não controlado, até o controle definitivo. A alternativa A generaliza. A alternativa C é contraindicada no TCE, pois a perfusão cerebral é crítica. A alternativa D exige cuidado especial.',
      ref: 'ATLS 11ª edição (2025)' },

    { id: 74, tema: 'trauma', banca: 'estilo FEPESE',
      enunciado: 'O FAST no trauma abdominal avalia principalmente:',
      alternativas: ['Fraturas ósseas', 'Líquido livre em cavidades', 'Pneumotórax', 'Função renal'],
      correta: 1,
      comentario: 'O FAST busca líquido livre em peritônio, pericárdio e pleura. As demais alternativas não são o objetivo principal do exame.',
      ref: 'ATLS 11ª edição' },

    { id: 75, tema: 'trauma', banca: 'estilo FGV',
      enunciado: 'Sobre o tórax instável, é correto afirmar que:',
      alternativas: ['Ocorre com fratura de dois arcos costais', 'Envolve três ou mais arcos costais fraturados em dois pontos, com movimento paradoxal', 'Não requer analgesia', 'Dispensa oxigenoterapia'],
      correta: 1,
      comentario: 'O tórax instável envolve três ou mais arcos costais em dois pontos, com movimento paradoxal. A alternativa A é insuficiente. As alternativas C e D contrariam o tratamento, que inclui analgesia e oxigênio.',
      ref: 'ATLS 11ª edição' },

    { id: 76, tema: 'psiquiatria', banca: 'estilo VUNESP',
      enunciado: 'Sobre a contenção física em paciente agitado, é correto afirmar que:',
      alternativas: ['Pode ser feita por decisão isolada da enfermagem', 'Exige prescrição médica, registro e reavaliação periódica', 'Deve ser mantida até a alta', 'Dispensa monitorização'],
      correta: 1,
      comentario: 'A contenção exige prescrição, registro detalhado, equipe treinada e reavaliação a cada 15 minutos. A alternativa A contraria a legislação. A alternativa C viola direitos. A alternativa D expõe o paciente a risco.',
      ref: 'Lei 10.216/2001; COFEN 564/2017' },

    { id: 77, tema: 'psiquiatria', banca: 'estilo FEPESE',
      enunciado: 'Na síndrome serotoninérgica, o achado neuromuscular característico é:',
      alternativas: ['Rigidez em roda denteada', 'Clônus e hiperreflexia', 'Flacidez generalizada', 'Fasciculações isoladas'],
      correta: 1,
      comentario: 'Clônus e hiperreflexia são marcadores da síndrome serotoninérgica. A rigidez em roda denteada é típica da síndrome neuroléptica maligna. As demais não correspondem ao quadro.',
      ref: 'ABP; Hunter Criteria' },

    { id: 78, tema: 'psiquiatria', banca: 'estilo FGV',
      enunciado: 'Na síndrome neuroléptica maligna, o achado característico é:',
      alternativas: ['Clônus e hiperreflexia', 'Rigidez muscular intensa com hipertermia', 'Hipotermia', 'Flacidez'],
      correta: 1,
      comentario: 'A síndrome neuroléptica maligna cursa com rigidez intensa, hipertermia, alteração de consciência e disautonomia. As demais alternativas não correspondem.',
      ref: 'ABP; literatura psiquiátrica' },

    { id: 79, tema: 'psiquiatria', banca: 'estilo IBFC',
      enunciado: 'Na abstinência alcoólica grave, a tiamina deve ser administrada:',
      alternativas: ['Após a glicose', 'Antes da glicose, para prevenir encefalopatia de Wernicke', 'Somente por via oral', 'Apenas se houver convulsão'],
      correta: 1,
      comentario: 'A tiamina deve preceder a glicose para prevenir a encefalopatia de Wernicke. A alternativa A inverte a ordem. A alternativa C não é adequada na urgência. A alternativa D atrasa a prevenção.',
      ref: 'ABP; AMIB' },

    { id: 80, tema: 'psiquiatria', banca: 'estilo VUNESP',
      enunciado: 'Sobre a tentativa de suicídio no Brasil, é correto afirmar que:',
      alternativas: ['Não é de notificação compulsória', 'É de notificação compulsória imediata', 'Só é notificada se houver internação', 'Depende de autorização da família'],
      correta: 1,
      comentario: 'A tentativa de suicídio é de notificação compulsória imediata. As demais alternativas contrariam a legislação vigente.',
      ref: 'Portaria GM/MS 1.061/2020; MS' },

    { id: 81, tema: 'psiquiatria', banca: 'estilo FEPESE',
      enunciado: 'Na abordagem inicial do paciente agitado, a primeira medida é:',
      alternativas: ['Contenção física imediata', 'Abordagem verbal e redução de estímulos', 'Sedação profunda', 'Isolamento em quarto escuro'],
      correta: 1,
      comentario: 'A abordagem verbal com redução de estímulos é a primeira medida, sendo a contenção o último recurso. As demais alternativas antecipam medidas restritivas.',
      ref: 'ABP; COFEN 564/2017' },

    { id: 82, tema: 'psiquiatria', banca: 'estilo FGV',
      enunciado: 'Na intoxicação por benzodiazepínicos, o antídoto é:',
      alternativas: ['Naloxona', 'Flumazenil, com cautela', 'N-acetilcisteína', 'Atropina'],
      correta: 1,
      comentario: 'O flumazenil reverte benzodiazepínicos, mas deve ser usado com cautela pelo risco de convulsão, especialmente em uso crônico ou intoxicação mista. As demais alternativas são antídotos de outras substâncias.',
      ref: 'ABRACIT; literatura toxicológica' },

    { id: 83, tema: 'psiquiatria', banca: 'estilo IBFC',
      enunciado: 'Sobre a contenção química em idosos agitados, é correto afirmar que:',
      alternativas: ['Deve-se usar o dobro da dose do adulto', 'Deve-se usar metade da dose do adulto', 'Não há diferença de dose', 'É contraindicada em qualquer situação'],
      correta: 1,
      comentario: 'Em idosos, recomenda-se metade da dose pela maior sensibilidade e risco de efeitos adversos. A alternativa A aumenta o risco. A alternativa C ignora as diferenças farmacocinéticas. A alternativa D é absoluta demais.',
      ref: 'ABP; literatura geriátrica' },

    { id: 84, tema: 'psiquiatria', banca: 'estilo VUNESP',
      enunciado: 'A internação psiquiátrica involuntária, segundo a Lei 10.216/2001, exige:',
      alternativas: ['Apenas vontade da família', 'Laudo médico e comunicação ao Ministério Público em 72 horas', 'Autorização judicial prévia em todos os casos', 'Nada além do registro em prontuário'],
      correta: 1,
      comentario: 'A internação involuntária exige laudo médico e comunicação ao Ministério Público em até 72 horas. A alternativa A ignora a exigência legal. A alternativa C não é exigência geral. A alternativa D é insuficiente.',
      ref: 'Lei 10.216/2001' },

    { id: 85, tema: 'legislacao', banca: 'estilo FEPESE',
      enunciado: 'A classificação de risco no acolhimento com avaliação e classificação de risco é atribuição:',
      alternativas: ['Exclusiva do médico', 'Do enfermeiro', 'Do técnico de enfermagem', 'Do agente administrativo'],
      correta: 1,
      comentario: 'A classificação de risco é atribuição do enfermeiro, conforme a Política Nacional de Atenção às Urgências e protocolos institucionais. As demais categorias não têm competência legal.',
      ref: 'Portaria 2.048/2009; COFEN; MS' },

    { id: 86, tema: 'legislacao', banca: 'estilo FGV',
      enunciado: 'Segundo a Lei 7.498/1986, é atribuição privativa do enfermeiro:',
      alternativas: ['Administrar medicação prescrita', 'Realizar curativos simples', 'Planejar e coordenar a assistência de enfermagem', 'Verificar sinais vitais'],
      correta: 2,
      comentario: 'O planejamento, a organização, a coordenação e a avaliação da assistência são privativos do enfermeiro. As demais atividades podem ser executadas por técnicos e auxiliares, sob supervisão.',
      ref: 'Lei 7.498/1986; Decreto 94.406/1986' },

    { id: 87, tema: 'legislacao', banca: 'estilo IBFC',
      enunciado: 'No Protocolo de Manchester, a cor laranja corresponde a atendimento em até:',
      alternativas: ['Imediato', '10 minutos', '60 minutos', '120 minutos'],
      correta: 1,
      comentario: 'Laranja é muito urgente, com atendimento em até 10 minutos. Vermelho é imediato, amarelo 60 minutos e verde 120 minutos.',
      ref: 'Protocolo de Manchester; MS' },

    { id: 88, tema: 'legislacao', banca: 'estilo VUNESP',
      enunciado: 'Sobre a Sistematização da Assistência de Enfermagem, a Resolução COFEN 358/2009 estabelece que:',
      alternativas: ['É facultativa', 'É obrigatória em todas as instituições que prestam cuidados de enfermagem', 'Aplica-se apenas a hospitais', 'Dispensa registro'],
      correta: 1,
      comentario: 'A SAE é obrigatória em todas as instituições que prestam cuidados de enfermagem. As demais alternativas contrariam a resolução.',
      ref: 'Resolução COFEN 358/2009' },

    { id: 89, tema: 'legislacao', banca: 'estilo FEPESE',
      enunciado: 'Sobre a regulação médica no SAMU, é correto afirmar que:',
      alternativas: ['O enfermeiro atua de forma autônoma', 'A regulação médica é obrigatória', 'Não há necessidade de médico regulador', 'O técnico pode regular as chamadas'],
      correta: 1,
      comentario: 'A regulação médica é obrigatória no SAMU. O enfermeiro integra a equipe de suporte avançado, mas atua sob regulação. As demais alternativas contrariam a Portaria 2.048/2009.',
      ref: 'Portaria 2.048/2009; MS' },

    { id: 90, tema: 'legislacao', banca: 'estilo FGV',
      enunciado: 'Sobre o registro no prontuário em situações de urgência, é correto afirmar que:',
      alternativas: ['Pode ser feito apenas ao final do plantão', 'Deve ser contemporâneo ao atendimento e completo', 'Pode ser rasurado se houver erro', 'É dispensável em casos graves'],
      correta: 1,
      comentario: 'O registro deve ser contemporâneo e completo, sendo o principal instrumento de defesa profissional. A alternativa A compromete a fidedignidade. A alternativa C é vedada. A alternativa D contraria a ética e a lei.',
      ref: 'COFEN 564/2017; Código Civil' },

    { id: 91, tema: 'legislacao', banca: 'estilo IBFC',
      enunciado: 'A notificação compulsória de agravos em urgência é atribuição:',
      alternativas: ['Exclusiva do médico', 'De qualquer profissional de saúde', 'Exclusiva do enfermeiro', 'Do setor administrativo'],
      correta: 1,
      comentario: 'A notificação é atribuição de qualquer profissional de saúde. As demais alternativas restringem indevidamente a competência.',
      ref: 'Portaria GM/MS 217/2023; MS/SINAN' },

    { id: 92, tema: 'legislacao', banca: 'estilo VUNESP',
      enunciado: 'Sobre a responsabilidade civil do enfermeiro, é correto afirmar que exige:',
      alternativas: ['Apenas o dano', 'Dano, nexo causal e culpa', 'Apenas a culpa', 'Apenas o nexo causal'],
      correta: 1,
      comentario: 'A responsabilidade civil exige dano, nexo causal e culpa (negligência, imprudência ou imperícia). As demais alternativas apresentam apenas um dos elementos.',
      ref: 'Código Civil; COFEN 564/2017' },

    { id: 93, tema: 'legislacao', banca: 'estilo FEPESE',
      enunciado: 'Segundo o Código de Ética, negar assistência em situação de urgência, mesmo fora do horário de trabalho, configura:',
      alternativas: ['Conduta permitida', 'Infração ética grave', 'Falta leve', 'Não há previsão'],
      correta: 1,
      comentario: 'Negar assistência em urgência é infração ética grave. As demais alternativas minimizam ou ignoram a previsão do Código de Ética.',
      ref: 'Resolução COFEN 564/2017' },

    { id: 94, tema: 'legislacao', banca: 'estilo FGV',
      enunciado: 'Sobre a atuação do técnico de enfermagem em urgência, é correto afirmar que:',
      alternativas: ['Atua sem supervisão', 'Executa atividades de nível médio sob supervisão do enfermeiro', 'Pode classificar risco', 'Pode prescrever medicamentos'],
      correta: 1,
      comentario: 'O técnico executa atividades de nível médio sob supervisão do enfermeiro. A alternativa A contraria a lei. As alternativas C e D são atribuições privativas de outras categorias.',
      ref: 'Decreto 94.406/1986' },

    { id: 95, tema: 'legislacao', banca: 'estilo IBFC',
      enunciado: 'A Rede de Atenção às Urgências e Emergências (RUE) é composta por:',
      alternativas: ['Apenas hospitais', 'Componentes pré-hospitalar, hospitalar e pós-hospitalar', 'Apenas SAMU', 'Apenas UPAs'],
      correta: 1,
      comentario: 'A RUE organiza-se em componentes pré-hospitalar, hospitalar e pós-hospitalar. As demais alternativas reduzem a rede a um único ponto de atenção.',
      ref: 'Portaria 1.863/2003; Portaria 2.048/2009; MS' },

    { id: 96, tema: 'cardiologia', banca: 'estilo VUNESP',
      enunciado: 'Sobre a RCP de alta qualidade, recomenda-se minimizar as interrupções das compressões para no máximo:',
      alternativas: ['5 segundos', '10 segundos', '20 segundos', '30 segundos'],
      correta: 1,
      comentario: 'As interrupções devem ser inferiores a 10 segundos. As demais alternativas comprometem a pressão de perfusão e reduzem a chance de retorno da circulação.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 97, tema: 'cardiologia', banca: 'estilo FEPESE',
      enunciado: 'A frequência de compressões torácicas recomendada em adulto é de:',
      alternativas: ['60 a 80/min', '80 a 100/min', '100 a 120/min', '120 a 140/min'],
      correta: 2,
      comentario: 'A frequência é 100 a 120/min. Frequências menores reduzem o débito; maiores reduzem a profundidade das compressões.',
      ref: 'AHA 2025 Guidelines for CPR and ECC' },

    { id: 98, tema: 'clinicas', banca: 'estilo FGV',
      enunciado: 'Sobre a monitorização invasiva de pressão arterial na sepse, a SSC 2026 indica quando:',
      alternativas: ['Em todos os pacientes com sepse', 'Em choque com doses intermediárias a altas de vasopressor ou medidas não invasivas inconsistentes', 'Apenas em pacientes idosos', 'Nunca é indicada'],
      correta: 1,
      comentario: 'A monitorização invasiva é indicada em choque com doses intermediárias a altas de vasopressor, doses escalonadas, múltiplos vasopressores, coletas arteriais frequentes ou medidas não invasivas inconsistentes. As demais alternativas generalizam ou negam a indicação.',
      ref: 'Surviving Sepsis Campaign 2026' },

    { id: 99, tema: 'trauma', banca: 'estilo IBFC',
      enunciado: 'Segundo a ATLS 11ª edição, a restrição espinhal deve ser:',
      alternativas: ['Aplicada a todos os pacientes com trauma', 'Seletiva, com imagem criteriosa e priorizando a via aérea sobre a coluna', 'Sempre dispensada', 'Feita apenas em trauma penetrante'],
      correta: 1,
      comentario: 'A ATLS 11 adota restrição espinhal seletiva, com imagem criteriosa e prioridade da via aérea sobre a coluna. A alternativa A generaliza. A alternativa C é insegura. A alternativa D restringe indevidamente.',
      ref: 'ATLS 11ª edição (ACS, 2025)' },

    { id: 100, tema: 'clinicas', banca: 'estilo VUNESP',
      enunciado: 'Sobre a desescalada antimicrobiana na sepse, a SSC 2026 recomenda:',
      alternativas: ['Manter o esquema inicial até a alta', 'Desescalar quando houver diagnóstico microbiológico e perfil de sensibilidade', 'Nunca desescalar', 'Desescalar apenas após 14 dias'],
      correta: 1,
      comentario: 'A desescalada é recomendada quando há diagnóstico microbiológico e antibiograma disponíveis. A alternativa A perpetua espectro desnecessário. A alternativa C ignora o princípio de stewardship. A alternativa D atrasa sem base.',
      ref: 'Surviving Sepsis Campaign 2026' }
  ];
}

function casosClinicos() {
  return [
    {
      titulo: 'Caso 1 — Dor torácica em homem de 58 anos',
      apresentacao: 'Masculino, 58 anos, hipertenso e tabagista, com dor precordial opressiva há 40 minutos, irradiada para mandíbula, sudorese intensa. PA 150/95 mmHg, FC 98 bpm, FR 22 irpm, SatO2 96% em ar ambiente.',
      perguntas: [
        { q: 'Qual a primeira conduta de enfermagem?', r: 'Monitorização contínua, acesso venoso calibroso, ECG em até 10 minutos da chegada e coleta de troponina. O ECG é o exame que define a conduta.' },
        { q: 'Se o ECG mostrar supradesnivelamento de ST em parede anterior, qual o próximo passo?', r: 'Acionar a equipe médica para angioplastia primária com alvo porta-balão ≤ 90 minutos. Administrar AAS 300 mg mastigável e preparar dupla antiagregação conforme protocolo.' },
        { q: 'Que cuidado deve ser evitado nesse paciente?', r: 'Nitrato em dose plena sem avaliar a parede inferior e a pressão. Se houver envolvimento de ventrículo direito, o nitrato pode causar hipotensão grave.' }
      ],
      desfecho: 'Paciente submetido a angioplastia primária em 62 minutos, com reversão da dor e alta em 5 dias.'
    },
    {
      titulo: 'Caso 2 — Déficit focal súbito em mulher de 72 anos',
      apresentacao: 'Feminino, 72 anos, hipertensa e fibrilatória, com hemiparesia direita e afasia de instalação súbita há 1 hora e 20 minutos. PA 178/96 mmHg, FC 88 bpm, glicemia 112 mg/dL.',
      perguntas: [
        { q: 'Qual o fluxo imediato?', r: 'Código AVC: TC de crânio sem contraste em até 20-25 minutos, NIHSS, glicemia e acesso venoso. A TC exclui hemorragia antes da trombólise.' },
        { q: 'A paciente é elegível para trombólise?', r: 'Sim, está dentro da janela de 4,5 horas e a PA está abaixo de 185/110 mmHg. Deve-se confirmar ausência de contraindicações e iniciar alteplase 0,9 mg/kg.' },
        { q: 'Quais cuidados nas primeiras 24 horas?', r: 'PA < 180/105 mmHg, monitorização neurológica a cada 15 minutos na primeira hora, não puncionar artéria nem passar sonda vesical, vigiar sangramento e manter jejum até avaliação de deglutição.' }
      ],
      desfecho: 'Trombólise realizada em 2 horas e 10 minutos do início dos sintomas, com melhora parcial do déficit em 24 horas.'
    },
    {
      titulo: 'Caso 3 — Sepse de foco urinário',
      apresentacao: 'Masculino, 66 anos, diabético, com febre de 39,2 °C, confusão mental, PA 88/54 mmHg, FC 118 bpm, FR 26 irpm, SatO2 94%. Lactato inicial 4,8 mmol/L. Suspeita de infecção urinária.',
      perguntas: [
        { q: 'Quais critérios de triagem estão presentes?', r: 'qSOFA positivo: FR ≥ 22, alteração de consciência e PAS ≤ 100. Associado a lactato elevado, configura sepse com hipoperfusão.' },
        { q: 'Segundo a SSC 2026, qual o prazo do antibiótico?', r: 'Imediatamente, idealmente em até 1 hora do reconhecimento, por se tratar de choque séptico possível. As hemoculturas devem preceder o antibiótico sem atrasá-lo.' },
        { q: 'A hipotensão persiste após o bolus inicial. Qual a conduta?', r: 'Iniciar noradrenalina, que pode ser por via periférica para restaurar a PAM, sem esperar acesso central. Alvo em faixa ao redor de 65 mmHg.' }
      ],
      desfecho: 'Antibiótico administrado em 38 minutos, noradrenalina periférica iniciada precocemente, alta da UTI em 6 dias.'
    },
    {
      titulo: 'Caso 4 — Motociclista politraumatizado',
      apresentacao: 'Masculino, 24 anos, colisão de moto contra carro. Chega inconsciente, Glasgow 7, PA 82/50 mmHg, FC 132 bpm, FR 30 irpm, SatO2 89%, ferida sangrante ativa em membro inferior esquerdo e deformidade em fêmur direito.',
      perguntas: [
        { q: 'Qual a primeira prioridade segundo a ATLS 11ª edição?', r: 'O "x" do xABCDE: controle da hemorragia exsanguinante, com compressão direta e torniquete se indicado, antes da via aérea, porque o sangramento externo catastrófico mata mais rápido.' },
        { q: 'Após controlar o sangramento, qual a sequência?', r: 'A: via aérea com estabilização cervical e intubação (Glasgow ≤ 8). B: ventilação com O2. C: circulação com dois acessos calibrosos e hipotensão permissiva. D: neurológico. E: exposição com prevenção de hipotermia.' },
        { q: 'Como conduzir a reposição volêmica?', r: 'Reanimação com controle de danos: limitar cristaloides, priorizar sangue total e transfusão balanceada, ácido tranexâmico precoce e controle rápido do sangramento.' }
      ],
      desfecho: 'Hemorragia controlada no pré-hospitalar, laparotomia de controle de danos, estabilizado e transferido para a UTI.'
    },
    {
      titulo: 'Caso 5 — Agitação psicomotora grave',
      apresentacao: 'Masculino, 34 anos, histórico de esquizofrenia, agitado, com alucinações auditivas, agressividade verbal e tentativa de agredir a equipe. Recusa medicação oral.',
      perguntas: [
        { q: 'Qual a primeira abordagem?', r: 'Abordagem verbal, ambiente calmo, redução de estímulos e oferta de medicação oral. A contenção é o último recurso, após falha dessas medidas.' },
        { q: 'Se houver falha da abordagem verbal, qual a conduta?', r: 'Contenção química com haloperidol 5 mg IM ± prometazina, ou midazolam 5 mg IM. A contenção física só com prescrição, equipe treinada e reavaliação a cada 15 minutos.' },
        { q: 'O que deve ser registrado?', r: 'Indicação, horário de início e término, equipe presente, medicações administradas, monitorização de sinais vitais, condição do paciente e reavaliação.' }
      ],
      desfecho: 'Paciente sedado, monitorizado, reavaliado em 30 minutos com melhora da agitação e encaminhado à saúde mental.'
    },
    {
      titulo: 'Caso 6 — Crise convulsiva prolongada',
      apresentacao: 'Feminino, 41 anos, trazida pelo SAMU em crise convulsiva tônico-clônica há 8 minutos, sem recuperação de consciência entre as crises. SatO2 88%, glicemia 96 mg/dL.',
      perguntas: [
        { q: 'Qual o diagnóstico e a primeira conduta?', r: 'Estado de mal epiléptico. Primeira conduta: benzodiazepínico — midazolam 10 mg IM ou diazepam 10 mg IV — associado a O2 e proteção da via aérea.' },
        { q: 'E se a crise persistir após o benzodiazepínico?', r: 'Segunda linha: fenitoína 20 mg/kg IV com monitorização cardíaca, levetiracetam 60 mg/kg ou ácido valproico 40 mg/kg. Se refratário, intubação e infusão contínua em UTI.' },
        { q: 'Quais cuidados de enfermagem durante a crise?', r: 'Proteger a cabeça, não introduzir objetos na boca, decúbito lateral após a crise, aspirar secreções, administrar O2, cronometrar a duração e registrar tudo.' }
      ],
      desfecho: 'Crise controlada após segunda dose de benzodiazepínico, paciente monitorizada e internada para investigação etiológica.'
    }
  ];
}

function mapasMentais() {
  return [
    {
      titulo: 'RCP / ACLS — AHA 2025',
      ramos: [
        { nome: 'Reconhecimento', filhos: ['Inconsciência', 'Ausência de respiração', 'Ausência de pulso em 10 s'] },
        { nome: 'Compressões de qualidade', filhos: ['100-120/min', '5-6 cm', 'Retorno completo do tórax', 'Troca de compressor a cada 2 min'] },
        { nome: 'Ritmo chocável', filhos: ['FV / TVSP', 'Desfibrilação imediata', 'Adrenalina após falha das tentativas iniciais', 'Amiodarona ou lidocaína se refratária'] },
        { nome: 'Ritmo não chocável', filhos: ['Assistolia / AESP', 'Adrenalina o mais cedo possível', 'RCP contínua', 'Buscar 5H e 5T'] },
        { nome: 'Não recomendado de rotina', filhos: ['Troca de vetor', 'Desfibrilação sequencial dupla', 'Vasopressina isolada', 'Cálcio, bicarbonato, magnésio', 'RCP mecânica', 'Head-up CPR'] },
        { nome: 'Pós-parada', filhos: ['PAM ≥ 65 mmHg', 'SatO2 94-98%', 'Temperatura 32-37,5 °C por ≥ 36 h', 'EEG para convulsão'] }
      ]
    },
    {
      titulo: 'Sepse — SSC 2026',
      ramos: [
        { nome: 'Triagem', filhos: ['qSOFA: FR ≥ 22', 'Alteração de consciência', 'PAS ≤ 100'] },
        { nome: 'Antibiótico', filhos: ['Choque: até 1 h', 'Sem choque: até 3 h se suspeita persistir', 'Ambulância se > 60 min até avaliação'] },
        { nome: 'Fluido', filhos: ['Bolus inicial de cristaloide', '30 mL/kg em até 3 h como sugestão', 'Reavaliar sempre', 'Guiar por queda do lactato'] },
        { nome: 'Vasopressor', filhos: ['Noradrenalina primeira linha', 'Pode iniciar periférico', 'Vasopressina se doses crescentes', 'PAM em faixa ao redor de 65'] },
        { nome: 'Antimicrobiano', filhos: ['Beta-lactâmico em infusão prolongada', 'Desescalada com antibiograma'] },
        { nome: 'Divergência', filhos: ['ACEP não endossou em fev/2026', 'Preocupação com dano de fluidos e antibióticos', 'Adulto e pediátrico divergentes'] }
      ]
    },
    {
      titulo: 'xABCDE do Trauma — ATLS 11',
      ramos: [
        { nome: 'x — Hemorragia exsanguinante', filhos: ['Compressão direta', 'Torniquete se indicado', 'Agente hemostático', 'Antes da via aérea'] },
        { nome: 'A — Via aérea', filhos: ['Colar cervical', 'Tração mandibular', 'Se falhar: cabeça e queixo'] },
        { nome: 'B — Ventilação', filhos: ['O2 alto fluxo', 'Pneumotórax hipertensivo'] },
        { nome: 'C — Circulação', filhos: ['Hipotensão permissiva', 'Sangue total', 'Limitar cristaloide', 'Ácido tranexâmico'] },
        { nome: 'D — Neurológico', filhos: ['Glasgow', 'Pupilas'] },
        { nome: 'E — Exposição', filhos: ['Rolamento em bloco', 'Prevenir hipotermia'] }
      ]
    },
    {
      titulo: 'AVC isquêmico',
      ramos: [
        { nome: 'Reconhecimento', filhos: ['Déficit focal súbito', 'FAST / Cincinnati', 'Glicemia capilar'] },
        { nome: 'Fluxo', filhos: ['Código AVC', 'TC em 20-25 min', 'NIHSS', 'Acesso venoso'] },
        { nome: 'Trombólise', filhos: ['Até 4,5 h', 'Alteplase 0,9 mg/kg', 'Tenecteplase 0,25 mg/kg'] },
        { nome: 'Trombectomia', filhos: ['Até 6 h', 'Até 24 h com seleção por imagem'] },
        { nome: 'Cuidados pós', filhos: ['PA < 180/105 mmHg', 'Avaliação neurológica seriada', 'Não puncionar artéria 24 h', 'Jejum até deglutição'] }
      ]
    },
    {
      titulo: 'Emergências psiquiátricas',
      ramos: [
        { nome: 'Agitação', filhos: ['Abordagem verbal primeiro', 'Contenção química', 'Contenção física com registro'] },
        { nome: 'Risco de suicídio', filhos: ['Avaliação de risco', 'Ambiente seguro', 'Vigilância contínua', 'Notificação compulsória'] },
        { nome: 'Síndromes', filhos: ['Serotoninérgica: clônus e hiperreflexia', 'Neuroléptica maligna: rigidez e febre'] },
        { nome: 'Abstinência alcoólica', filhos: ['Tremor 6-12 h', 'Convulsão 12-48 h', 'Delirium tremens 48-96 h', 'Tiamina antes da glicose'] },
        { nome: 'Base legal', filhos: ['Lei 10.216/2001', 'COFEN 564/2017', 'Registro obrigatório'] }
      ]
    }
  ];
}