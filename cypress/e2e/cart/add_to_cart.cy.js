import { cartPage } from "../../Pages/home"

const cartObj = new cartPage()

describe('Cart functionality',()=>{

    before(()=>{
        cy.login()
    })
    it('add to cart',()=>{
        cartObj.addProductToCart('Sauce Labs Backpack')
    })
})