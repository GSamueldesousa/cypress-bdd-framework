import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { LoginPage } from '../../support/page_objects/LoginPage';
import { HomePage } from '../../support/page_objects/HomePage';
import { CartPage } from '../../support/page_objects/CartPage';

const loginPage = new LoginPage();
const homePage = new HomePage();
const cartPage = new CartPage();

// ─── Cenário 1: Login ───────────────────────────────────────────────────────

Given('que eu acesse o site da Automation Exercise', () => {
    loginPage.visit('/login');
});

When('eu realizar o login com usuário e senha válidos', () => {
    loginPage.realizarLogin(
        Cypress.env('USER_EMAIL'),
        Cypress.env('USER_PASSWORD')
    );
});

Then('devo ser redirecionado para a página inicial autenticado', () => {
    loginPage.validarLoginComSucesso();
});

// ─── Cenário 2: Busca ───────────────────────────────────────────────────────

Given('que eu esteja logado no site', () => {
    loginPage.realizarLogin(
        Cypress.env('USER_EMAIL'),
        Cypress.env('USER_PASSWORD')
    );
});

When('eu buscar pelo produto {string}', (produto) => {
    homePage.buscarProduto(produto);
});

Then('devo visualizar os resultados da busca para {string}', (produto) => {
    cy.get('.productinfo.text-center').should('have.length.greaterThan', 0);
    cy.get('.productinfo.text-center p').contains(produto).should('be.visible');
});

// ─── Cenário 3: Carrinho ────────────────────────────────────────────────────

When('eu adicionar o primeiro produto da lista ao carrinho', () => {
    homePage.adicionarPrimeiroProdutoAoCarrinho();
});

Then('devo ver a confirmação de produto adicionado', () => {
    cy.get('a[href="/view_cart"]').should('be.visible');
});

// ─── Cenário 4: Pagamento ───────────────────────────────────────────────────

Given('que eu tenha adicionado o produto {string} ao carrinho', (produto) => {
    cy.clearCookies();
    cy.clearLocalStorage();
    loginPage.realizarLogin(
        Cypress.env('USER_EMAIL'),
        Cypress.env('USER_PASSWORD')
    );
    homePage.buscarProduto(produto);
    homePage.adicionarPrimeiroProdutoAoCarrinho();
});

When('eu acessar a página do carrinho', () => {
    cy.visit('/view_cart');
});

Then('devo visualizar o produto adicionado na lista de pagamento', () => {
    cartPage.validarProdutoNoCarrinho();
    cartPage.validarTelaDePagamento();
});