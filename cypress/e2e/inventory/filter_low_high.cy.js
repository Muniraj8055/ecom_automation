
import { cartPage } from "../../Pages/home"

const cartObj = new cartPage()

describe('filter functions',()=>{

    before(()=>{
        cy.login()
    })
    it('Product Listing Count',()=>{
        cartObj.filterLowToHigh()
    })
})


