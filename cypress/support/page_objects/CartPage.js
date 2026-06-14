import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    get cartItems() { return '#cart_info_table tbody tr'; }
    get btnProceedPagamento() { return '.col-sm-6.pull-right a'; } 

    validarProdutoNoCarrinho() {
        cy.visit('/view_cart');
        cy.get(this.cartItems, { timeout: 15000 }).should('have.length.greaterThan', 0);
        cy.contains('Proceed To Checkout').scrollIntoView().click(); 
    }

    validarTelaDePagamento() {
        cy.url().should('include', '/checkout');
        cy.get('#address_delivery').should('be.visible');
    }
}