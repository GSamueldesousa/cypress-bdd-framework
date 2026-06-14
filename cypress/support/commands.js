// Realiza login no site Automation Exercise
Cypress.Commands.add('login', (email, password) => {
    cy.visit('/login');
    cy.get('input[data-qa="login-email"]').type(email);
    cy.get('input[data-qa="login-password"]').type(password);
    cy.get('button[data-qa="login-button"]').click();
    cy.contains('Logged in as').should('be.visible');
});

// Busca um produto pelo nome
Cypress.Commands.add('buscarProduto', (produto) => {
    cy.get('input[id="search_product"]').type(produto);
    cy.get('button[id="submit_search"]').click();
    cy.get('.productinfo.text-center').should('have.length.greaterThan', 0);
});

// Adiciona o primeiro produto da lista ao carrinho
Cypress.Commands.add('adicionarPrimeiroProduto', () => {
    cy.get('.productinfo.text-center').first().scrollIntoView();
    cy.get('.productinfo.text-center a.add-to-cart').first().click();
    cy.get('button[data-dismiss="modal"]').click();
});