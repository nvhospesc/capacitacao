# Educação Permanente – HOSPESC

Site de capacitação nos protocolos do Hospital dos Pescadores (NSP · CCIH · NEP).

## Publicar no GitHub Pages (uma vez)

1. Crie uma conta em github.com com o e-mail do NEP (não use conta pessoal).
2. Crie um repositório **público** chamado `capacitacao`.
3. Em "Add file > Upload files", arraste **todo o conteúdo desta pasta** (index.html, config.js, README.md e as pastas assets e dados) e clique em "Commit changes".
4. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)` e salve.
5. Em 1 a 2 minutos o site fica em `https://<usuario>.github.io/capacitacao/`.

## Conteúdo dos treinamentos

O conteúdo fica no arquivo `dados/conteudo.json` (trilhas, treinamentos, pontos-chave, passo a passo, casos e consulta rápida). O site não depende de planilha. Para mudar um texto, edite esse arquivo no GitHub (ícone de lápis) e salve: o site atualiza em 1 a 2 minutos.

## Avaliações e indicadores

- Ao abrir o site, o profissional se **identifica pelo COREN** (se o número não bater, pelo nome completo) e vai para a **trilha do momento** escolhida pelo NEP, vendo o que já fez e o que falta.
- Cada treinamento ativo tem uma **avaliação no próprio site**, com correção comentada. O resultado é o registro oficial.
- Capacitações feitas **fora do site** (presenciais, palestras, simulações) são registradas no painel por setor e entram na frequência e nas horas de capacitação.
- A página **Indicadores** (`#/indicadores`) mostra o percentual em dia e a frequência em capacitações por setor, por categoria e por treinamento, sem nomes.
- O **Painel do NEP** (`nep.html`, com login) traz a lista nominal por setor, as avaliações a conferir, o registro de treinamento presencial e o cadastro da equipe.
- Os registros ficam num banco de dados gratuito (Supabase). Para configurar, veja `supabase/LEIA-ME.md`.

**Nunca publique dados de profissionais ou o gabarito no GitHub:** este repositório é público. A equipe e as questões vão direto para o banco, pelo arquivo `dados_privados.sql` que fica só com o NEP.

## Biblioteca

A página Biblioteca mostra a pasta do Drive **PROTOCOLOS E ROTINAS** (ID em `config.js`). Para a lista aparecer para todos, a pasta precisa estar como "Qualquer pessoa com o link pode ver".

## Links diretos (para QR codes)

- Início: `.../capacitacao/`
- Uma trilha: `.../capacitacao/#/trilha/iras`
- Um treinamento: `.../capacitacao/#/t/IRAS-01`
- Trilha de uma categoria: `.../capacitacao/#/minha/Técnico(a) de enfermagem`
- Indicadores: `.../capacitacao/#/indicadores`
- Biblioteca: `.../capacitacao/#/biblioteca`

## Urgência e Emergência (pasta `urgencia/`)

Material de estudo e simulador clínico do NEP, que antes ficava só no Google Apps Script. Endereço: `.../capacitacao/urgencia/`. O site principal mostra um atalho no início e na trilha Urgência e emergência.

- `urgencia/apps-script/`: os arquivos originais do Apps Script (`Code.gs`, `Conteudo1.gs`, `Conteudo2.gs`, `Conteudo3.gs`, `Simulador.gs` e `index.html`). É aqui que o conteúdo é editado.
- `urgencia/dados.json`: o conteúdo pronto que a página lê no GitHub Pages. **Não edite à mão**: ele é gerado a partir dos `.gs`.
- `urgencia/index.html`: a página. Funciona no GitHub Pages (lê `dados.json`) e também colada no Apps Script (usa `getConteudo()`).

Para atualizar o conteúdo: edite o `.gs` em `urgencia/apps-script/`, rode `node urgencia/gerar-dados.js` e envie o `dados.json` novo. O script avisa se algum arquivo `.gs` estiver faltando.
