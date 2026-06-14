import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    get searchInput() { return 'input[id="search_product"]'; }
    get btnSearch() { return 'button[id="submit_search"]'; }
    get productItems() { return '.productinfo.text-center'; }
    get btnAddToCart() { return '.productinfo.text-center a.add-to-cart'; }
    get btnContinueModal() { return 'button[data-dismiss="modal"]'; }
    get btnCart() { return 'a[href="/view_cart"]'; }

    buscarProduto(produto) {
        cy.visit('/products'); 
        this.type(this.searchInput, produto);
        this.click(this.btnSearch);
    }

    adicionarPrimeiroProdutoAoCarrinho() {
        cy.get(this.productItems).first().scrollIntoView();
        cy.get(this.btnAddToCart).first().click();
        cy.get(this.btnContinueModal).click();
    }

irParaOCarrinho() {
    cy.get(this.btnCart).first().click();
}
}