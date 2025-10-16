// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/// <reference types="Cypress" />
import './commands';

//custom cammand for login functionality
import { loginPage } from "../Pages/loginPage"
import loginData from '../fixtures/loginData.json'
const loginObj = new loginPage()

Cypress.Commands.add('login', () => {
        loginObj.openUrl()
        loginObj.enterUserName(loginData.username)
        loginObj.enterPassword(loginData.password)
        loginObj.clickLogin()
});

Cypress.Commands.add('add_products',(productNames)=>{
    productNames.forEach((name) => {
        cy.contains('.inventory_item', name)
          .within(() => {
              cy.get('[id^="add-to-cart-"]').click();
          });
    });
})
