import { cartPage } from "../../Pages/home"

const cartObj = new cartPage()

describe('Cart functionality',()=>{

    before(()=>{
        cy.login()
        cy.add_products([
            'Sauce Labs Backpack',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Bike Light'
        ])
    })

    it('Verify that cart retains items after refresh',()=>{
        cartObj.cartStateAfterRefresh()
    })
})  