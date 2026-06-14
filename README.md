# Desafio de Automação — Cypress + Cucumber

Solução para o teste de automação Web e API utilizando **JavaScript**, **Cypress** e **Cucumber (BDD)**.



## Tecnologias Utilizadas

| Tecnologia | Versão |
|---|---|
| Node.js | v18 ou superior |
| Cypress | v13.17.0 |
| @badeball/cypress-cucumber-preprocessor | v20+ |
| @bahmutov/cypress-esbuild-preprocessor | última |
| Padrão de Projeto | Page Object Model (POM) |
| Linguagem | JavaScript |

---

## Estrutura do Projeto

cypress/

├── e2e/

│   ├── features/

│   │   ├── api_challenge.feature

│   │   └── web_challenge.feature

│   └── step_definitions/

│       ├── api_steps.js

│       └── web_steps.js

└── support/

├── page_objects/

│   ├── BasePage.js

│   ├── CartPage.js

│   ├── HomePage.js

│   └── LoginPage.js

└── e2e.js

├── cypress.config.js

└── package.json



## Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior (testado com v24)
- [Git](https://git-scm.com/)
- NPM (já incluído com o Node.js)



## Instalação do Ambiente

**1. Clone o repositório:**
```bash
git clone https://github.com/GSamueldesousa/cypress-bdd-framework.git
cd cypress-bdd-framework
```

**2. Instale as dependências:**
```bash
npm install
```

> As dependências principais já estão no `package.json`. O `npm install` instala tudo automaticamente, incluindo o `@bahmutov/cypress-esbuild-preprocessor` necessário para processar os arquivos `.feature`.


## Credenciais de Teste

As credenciais estão configuradas no `cypress.config.js` via variáveis de ambiente:

| Campo | Valor |
|---|---|
| E-mail | teste20266@teste.com.br |
| Senha | teste@123 |
| Nome | Teste Automation |

> Conta criada no site [Automation Exercise](https://www.automationexercise.com) para execução dos testes.



## Executando os Testes

### Executar todos os testes (headless):
```bash
npx cypress run
```

### Executar com interface visual (ver o browser em tempo real):
```bash
npx cypress open
```
> Na interface, clique em **E2E Testing** → selecione o browser → clique no `.feature` desejado.

### Executar apenas o Desafio Web:
```bash
npx cypress run --spec "cypress/e2e/features/web_challenge.feature"
```

### Executar apenas o Desafio API:
```bash
npx cypress run --spec "cypress/e2e/features/api_challenge.feature"
```



## Cenários Automatizados

### Desafio Web — [Automation Exercise](https://www.automationexercise.com)

| # | Cenário | Descrição |
|---|---|---|
| 1 | Login válido | Acesso com credenciais válidas e validação do usuário autenticado |
| 2 | Busca de produto | Navega até `/products` e busca por "Dress" |
| 3 | Incluir produto no carrinho | Adiciona o primeiro produto da lista ao carrinho |
| 4 | Validar carrinho no pagamento | Acessa o checkout e valida endereço e produto na tela de pagamento |

### Desafio API — Trello

| # | Cenário | Descrição |
|---|---|---|
| 1 | GET na API do Trello | Envia requisição GET e valida status code 200 |
| 1 | Validar campo `name` da estrutura `list` | Exibe e valida o conteúdo do campo `list.name` retornado |

> Endpoint: `https://api.trello.com/1/actions/592f11060f95a3d3d46a987a`



## Resultado Esperado

√  api_challenge.feature    1/1  

√  web_challenge.feature    4/4  

√  All specs passed!        5/5  



## Observações Técnicas

- O bundler utilizado é o `@bahmutov/cypress-esbuild-preprocessor` (não o webpack), por ser compatível com `@badeball/cypress-cucumber-preprocessor` v20+.
- A opção `experimentalModifyObstructiveThirdPartyCode: true` foi habilitada para evitar travamentos causados por scripts de anúncios do site.
- O `pageLoadTimeout` foi configurado para `120000ms` devido à lentidão do site em carregar páginas com publicidade.
- Erros de JavaScript de terceiros são ignorados via `Cypress.on('uncaught:exception', () => false)` no `e2e.js`.
- O padrão Page Object Model (POM) foi utilizado para organização e manutenção do código.

---

## Autor

*Samuel de Sousa*  
[GitHub](https://github.com/GSamueldesousa/cypress-bdd-framework)