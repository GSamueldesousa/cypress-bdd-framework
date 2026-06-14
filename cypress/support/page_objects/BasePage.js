export class BasePage {
    visit(url = '') { 
        cy.visit(url); 
    }
    
    click(selector) { 
        cy.get(selector).click(); 
    }
    
    type(selector, text) { 
        cy.get(selector).type(text); 
    }
    
    shouldBeVisible(selector) { 
        cy.get(selector).should('be.visible'); 
    }
}