import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    get inputSignupName() { return 'input[data-qa="signup-name"]'; }
    get inputSignupEmail() { return 'input[data-qa="signup-email"]'; }
    get btnSignup() { return 'button[data-qa="signup-button"]'; }
    get inputLoginEmail() { return 'input[data-qa="login-email"]'; }
    get inputLoginPassword() { return 'input[data-qa="login-password"]'; }
    get btnLogin() { return 'button[data-qa="login-button"]'; }

    preencherCadastro(nome, email) {
        this.type(this.inputSignupName, nome);
        this.type(this.inputSignupEmail, email);
        this.click(this.btnSignup);
    }

    completarCadastroForm(password = 'Teste123') {
        cy.get('#id_gender1').check();
        this.type('#password', password);
        cy.get('#days').select('15');
        cy.get('#months').select('June');
        cy.get('#years').select('1990');
        cy.get('#newsletter').check();
        cy.get('#optin').check();
        this.type('#first_name', 'QA');
        this.type('#last_name', 'Automation');
        this.type('#company', 'Empresa Teste');
        this.type('#address1', 'Rua dos Testes, 123');
        this.type('#address2', 'Apto 456');
        cy.get('#country').select('United States');
        this.type('#state', 'Sao Paulo');
        this.type('#city', 'Sao Bernardo');
        this.type('#zipcode', '09780670');
        this.type('#mobile_number', '11999999999');
        cy.get('button[data-qa="create-account-button"]').click();
    }

    realizarLogin(email, password = 'Teste123') {
        this.visit('/login');
        this.type(this.inputLoginEmail, email);
        this.type(this.inputLoginPassword, password);
        this.click(this.btnLogin);
    }

    validarLoginComSucesso() {
        cy.contains('Logged in as').should('be.visible');
    }
}