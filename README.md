Desafio de Automação — Cypress + Cucumber

Solução para o teste de automação Web e API utilizando JavaScript, Cypress e Cucumber (BDD).


Tecnologias Utilizadas

TecnologiaVersãoNode.jsv18 ou superiorCypressv13.17.0@badeball/cypress-cucumber-preprocessorv20+@bahmutov/cypress-esbuild-preprocessorúltimaPadrão de ProjetoPage Object Model (POM)LinguagemJavaScript


Estrutura do Projeto

cypress-bdd-framework/
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── api_challenge.feature
│   │   │   └── web_challenge.feature
│   │   └── step_definitions/
│   │       ├── api_steps.js
│   │       └── web_steps.js
│   └── support/
│       ├── page_objects/
│       │   ├── BasePage.js
│       │   ├── CartPage.js
│       │   ├── HomePage.js
│       │   └── LoginPage.js
│       ├── commands.js
│       └── e2e.js
├── babel.config.js
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md


A pasta node_modules/ não faz parte do repositório — ela é gerada automaticamente ao rodar npm install (passo descrito abaixo).




Pré-requisitos


Node.js v18 ou superior (testado com v24)
Git
NPM (já incluído com o Node.js)



Instalação do Ambiente

1. Clone o repositório:

bashgit clone https://github.com/GSamueldesousa/cypress-bdd-framework.git
cd cypress-bdd-framework

2. Instale as dependências:

bashnpm install


As dependências principais já estão no package.json. O npm install instala tudo automaticamente, incluindo o @bahmutov/cypress-esbuild-preprocessor necessário para processar os arquivos .feature.




Credenciais de Teste

As credenciais estão configuradas no cypress.config.js via variáveis de ambiente:

CampoValorE-mailteste20266@teste.com.brSenhateste@123NomeTeste Automation


Conta criada no site Automation Exercise para execução dos testes.




Executando os Testes

Executar todos os testes (headless):

bashnpx cypress run

Executar com interface visual (ver o browser em tempo real):

bashnpx cypress open


Na interface, clique em E2E Testing → selecione o browser → clique no .feature desejado.



Executar apenas o Desafio Web:

bashnpx cypress run --spec "cypress/e2e/features/web_challenge.feature"

Executar apenas o Desafio API:

bashnpx cypress run --spec "cypress/e2e/features/api_challenge.feature"


Cenários Automatizados

Desafio Web — Automation Exercise

#CenárioDescrição1Login válidoAcesso com credenciais válidas e validação do usuário autenticado2Busca de produtoNavega até /products e busca por "Dress"3Incluir produto no carrinhoAdiciona o primeiro produto da lista ao carrinho4Validar carrinho no pagamentoAcessa o checkout e valida endereço e produto na tela de pagamento

Desafio API — Trello

#CenárioDescrição1GET na API do TrelloEnvia requisição GET e valida status code 2002Validar campo name da estrutura listExibe e valida o conteúdo do campo list.name retornado


Endpoint: https://api.trello.com/1/actions/592f11060f95a3d3d46a987a




Resultado Esperado

√  api_challenge.feature    1/1
√  web_challenge.feature    4/4

√  All specs passed!        5/5


Observações Técnicas


O bundler utilizado é o @bahmutov/cypress-esbuild-preprocessor (não o webpack), por ser compatível com @badeball/cypress-cucumber-preprocessor v20+.
A opção experimentalModifyObstructiveThirdPartyCode: true foi habilitada para evitar travamentos causados por scripts de anúncios do site.
O pageLoadTimeout foi configurado para 120000ms devido à lentidão do site em carregar páginas com publicidade.
Erros de JavaScript de terceiros são ignorados via Cypress.on('uncaught:exception', () => false) no e2e.js.
O padrão Page Object Model (POM) foi utilizado para organização e manutenção do código.



Autor

Samuel de Sousa
GitHub