import { cartPage } from "../../Pages/home"

const cartObj = new cartPage()

describe('Cart functionality',()=>{

    before(()=>{
        cy.login()
    })
    it('add multiple items to cart',()=>{
        cartObj.addMultipleProductsToCart([
            'Sauce Labs Backpack',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Bike Light'
        ])
    })
})