import { cartPage } from "../../Pages/home"

const cartObj = new cartPage()

describe('Verify Sorting Options',()=>{

     before(()=>{
        cy.login()
    })

    it('Verify that four filter options visble',()=>{
        cartObj.isFilterVisible(4)
    })
})