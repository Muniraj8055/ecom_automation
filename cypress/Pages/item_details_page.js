export class ItemDetails{

    locators = {
        back_to_products : '#back-to-products',
        product_name: '.inventory_item_name',
        item_name:'.inventory_details_name',
        item_desc: 'inventory_details_desc',
        item_price:'inventory_details_price',
        remove_from_cart:'#remove',
        add_to_cart:'#add-to-cart'
    }

    clickOnProductName(productName) {
    cy.contains('.inventory_item', productName)
      .find(this.locators.product_name)
      .click();

    cy.get(this.locators.item_name).should('have.text', productName);
}



}