import { cartPage } from "../../Pages/home"

const cartObj = new cartPage()

describe('Home page',()=>{

    before(()=>{
        cy.login()
    })
    it('Product Listing Count',()=>{
        cartObj.countProducts(6)
    })
})

