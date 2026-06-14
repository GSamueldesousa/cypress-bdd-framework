import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('que eu envie uma requisição GET para a API do Trello', () => {
    const endpoint = 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a';

    cy.request({
        method: 'GET',
        url: endpoint,
        failOnStatusCode: false
    }).as('trelloResponse');
});

Then('o status code da resposta deve ser válido', () => {
    cy.get('@trelloResponse').then((response) => {
        cy.log(`Status Code retornado: ${response.status}`);
        expect(response.status).to.eq(200);
    });
});

Then('eu devo exibir e validar o conteúdo do campo {string} da estrutura {string}', (fieldName, structName) => {
    cy.get('@trelloResponse').then((response) => {
        const targetValue = response.body.data[structName][fieldName]; // 👈 corrigido
        cy.log(`Conteúdo de ${structName}.${fieldName}: ${targetValue}`);
        expect(targetValue).to.exist;
    });
});