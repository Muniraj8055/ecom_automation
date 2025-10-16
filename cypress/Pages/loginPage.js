export class loginPage{

    locators = {
        userName: '#user-name',
        password: '#password',
        loginButton: '#login-button',
        title:'.header_secondary_container .title'
    }

    openUrl(){
         cy.visit(Cypress.env('URL'))
    }

    enterUserName(username){
        cy.get(this.locators.userName).type(username)   
    }

    enterPassword(password){
        cy.get(this.locators.password).type(password)
    }

    clickLogin(){
        cy.get(this.locators.loginButton).click()
    }

    emptyusernamefield(){
        cy.get('#user-name').invoke('val', '')
    }
    
    emptypasswordfield(){
        cy.get('#password').invoke('val', '')
    }

    successfulLoginAssersion(){
        cy.get('.header_secondary_container .title')
        .should('be.visible')
        .and('have.text', 'Products');
    }

    productTextAssersion(){
        cy.get('.header_secondary_container .title')
        .should('be.visible')
        .and('have.text', 'Products');
    }

    logoAssertion(){
         cy.get('.app_logo')
        .should('be.visible')
    }

    productLogoAssersion(){
        cy.get('.header_secondary_container .title')
        .should('be.visible')
        .and('have.text', 'Products');
    }

    invalidEntryAsserion(){
        cy.get('[data-test="error"]')
        .should('be.visible')
        .and('have.text', 'Epic sadface: Username and password do not match any user in this service');
    }

    emptyFieldAssertion(){
        cy.get('[data-test="error"]')
        .should('be.visible')
        .and('have.text', 'Epic sadface: Username is required');
    }

}

