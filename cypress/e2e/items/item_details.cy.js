import { ItemDetails } from "../../Pages/item_details_page";
const ItemObj = new ItemDetails


describe('Verify Items',()=>{

     before(()=>{
        cy.login()
    })

    it('to check item details displayed',()=>{
        ItemObj.clickOnProductName('Sauce Labs Backpack')
        
    })
})