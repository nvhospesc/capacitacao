# Banco de dados do site (Supabase)

O site guarda quem fez cada avaliação e calcula os indicadores num banco de dados gratuito no Supabase. Não há planilha: tudo está nos arquivos desta pasta.

| Arquivo | O que é | Vai para o GitHub? |
|---|---|---|
| `01_schema.sql` | Tabelas, regras de acesso, correção das avaliações e cálculo dos indicadores | Sim |
| `02_treinamentos.sql` | Lista de treinamentos (código, versão do POP, categorias obrigatórias) | Sim |
| `03_identificacao_capacitacoes.sql` | Identificação pelo COREN na entrada, trilha ativa e capacitações feitas fora do site | Sim |
| `dados_privados.sql` | Questões com gabarito e a equipe de enfermagem | **Não.** Fica só com o NEP |

## Configurar (uma vez, cerca de 15 minutos)

1. Em **supabase.com**, crie uma conta com o e-mail do NEP e clique em **New project**. Nome: `nep-hospesc`. Região: **South America (São Paulo)**. Guarde a senha do banco.
2. Abra **SQL Editor > New query**, cole o conteúdo de `01_schema.sql` e clique em **Run**. Repita com `02_treinamentos.sql`, `dados_privados.sql` e `03_identificacao_capacitacoes.sql`.
3. Em **Authentication > Sign In / Providers**, desligue **Allow new users to sign up**.
4. Em **Authentication > Users > Add user**, crie o login do NEP (e-mail e senha, com **Auto Confirm User** marcado).
5. No **SQL Editor**, rode, trocando pelo e-mail do passo 4:
   `insert into nep_admins values ('email-do-nep@gmail.com');`
6. Em **Project Settings > API Keys** (ou **API**), copie a **Project URL** e a chave pública (**anon public** ou **publishable**). Cole as duas em `config.js`, nos campos `supabase.url` e `supabase.chave`. Essa chave pode ficar pública: o banco só aceita as funções liberadas no `01_schema.sql`.
7. Abra o site, entre num treinamento e confira se aparece **Fazer a avaliação**. O painel do NEP fica em `.../capacitacao/nep.html`.

## No dia a dia

- **Painel do NEP** (`nep.html`, com login): situação de cada profissional por setor (com horas de capacitação), avaliações e COREN a conferir, capacitações feitas fora do site, trilha ativa e cadastro da equipe (colando uma tabela do Excel).
- **Capacitação fora do site** (aba Capacitações): informe título, data, carga horária, modalidade e os setores treinados, e desmarque quem faltou. Ela entra na frequência e nas horas. Se cumprir um treinamento do catálogo, também conta como "em dia".
- **Trilha ativa** (aba Trilha ativa): a trilha escolhida aparece em destaque, e quem se identifica é levado direto para ela.
- **Mudou a versão de um POP?** No Supabase, abra **Table Editor > treinamentos** e troque a versão. Quem fez a versão anterior passa a aparecer como "versão anterior" até refazer.
- **Novo treinamento com avaliação:** cadastre as questões em **Table Editor > questoes** (código, número, pergunta, alternativas A a D, letra correta e comentário) e marque `ativo = true` na tabela `treinamentos`.
- **Plano gratuito:** o Supabase pausa projetos gratuitos que ficam vários dias sem nenhum acesso. Com o uso diário da equipe isso não deve acontecer. Se acontecer, entre no painel do Supabase e clique em **Restore project**.

## Como funciona a identificação

Ao abrir o site, o profissional digita o COREN. Se o número está na lista, ele confirma o nome e entra; o aparelho lembra dele até ele tocar em "Trocar profissional". Se o COREN não está na lista, o site pede o nome completo e procura na lista; quando acha, a diferença de COREN aparece em **A conferir** no painel para o NEP corrigir o cadastro.

Sem o arquivo 03, a avaliação pede COREN e nome completo na hora: O banco procura o COREN na equipe e confere o primeiro nome e mais um sobrenome. Se conferir, o resultado conta na hora. Se não conferir, fica gravado em **A conferir** no painel, para o NEP ligar à pessoa certa. As questões chegam ao site sem o gabarito, e a correção é feita no banco. Os indicadores públicos mostram só números, e setores com menos de 3 profissionais aparecem juntos em "Outros setores".

## Calendário da saúde no painel

Rode o arquivo `04_calendario.sql` no SQL Editor do Supabase. Ele cria o registro das ações realizadas, do status de cada material e etapa, das edições e das sugestões (só o NEP acessa). O texto original do calendário fica em `dados/calendario.json`; depois que uma ação é editada no painel, vale o que está no banco. Se você já rodou uma versão anterior deste arquivo, rode de novo: nada é apagado.
