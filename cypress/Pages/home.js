export class cartPage{

    locatorts = {
        no_of_products: '.inventory_list .inventory_item',
        product_name: '.inventory_item_name',
        product_desc: '.inventory_item_desc',
        product_price: '.inventory_item_price',
        add_to_cart: '[id^="add-to-cart-"]',
        remove_from_cart:'[id^="remove-"]',
        filter_product:'.product_sort_container',
        cart: '.shopping_cart_link',
        cart_qty: '.shopping_cart_link .shopping_cart_badge',
    }

    countProducts(expected_count){
        cy.get(this.locatorts.no_of_products).should('have.length', expected_count)
    }

    filterZtoA(){
        cy.get(this.locatorts.filter_product).select('za')

        
        // Wait for the products to be sorted and visible
        cy.get(this.locatorts.product_name).then(($items) => {
            const names = [...$items].map(item => item.innerText.trim());
            const sortedNames = [...names].sort().reverse(); // Z to A
            expect(names).to.deep.equal(sortedNames);
        });

    }

     filterLowToHigh(){
        cy.get(this.locatorts.filter_product).select('lohi')

        
        // Wait for the products to be sorted and visible
        
        // Assert that product prices are sorted in ascending order
        cy.get(this.locatorts.product_price).then(($items) => {
            const prices = [...$items].map(item => 
                parseFloat(item.innerText.replace('$', '').trim())
            );
            const sortedPrices = [...prices].sort((a, b) => a - b); // Ascending
            expect(prices).to.deep.equal(sortedPrices);
        });


    }

    filterHighToLow() {
    // Select the 'High to Low' filter
    cy.get(this.locatorts.filter_product).select('hilo');

    // Assert that product prices are sorted in descending order
    cy.get(this.locatorts.product_price).then(($items) => {
        const prices = [...$items].map(item => 
            parseFloat(item.innerText.replace('$', '').trim())
        );
        const sortedPrices = [...prices].sort((a, b) => b - a); // Descending
        expect(prices).to.deep.equal(sortedPrices);
    });
    }

    isFilterVisible(expected_count) {
        cy.get(this.locatorts.filter_product)
          .should('be.visible')
          .find('option')
          .should('have.length', expected_count);
    }

    addProductToCart(productName) {
    cy.contains('.inventory_item', productName)
      .within(() => {
          cy.get('[id^="add-to-cart-"]').click();
      });

    cy.get(this.locatorts.cart_qty).should('have.length',1)
    }

    addMultipleProductsToCart(productNames) {
    productNames.forEach((name) => {
        cy.contains('.inventory_item', name)
          .within(() => {
              cy.get('[id^="add-to-cart-"]').click();
          });
    });

    // Assert total cart quantity matches number of products added
    cy.get(this.locatorts.cart_qty).should('have.text', productNames.length.toString());
    }

    removeSingleProductsFromCart() {
        cy.get(this.locatorts.cart_qty).invoke('text').then((qtyBefore) => {
            const initialQty = parseInt(qtyBefore);

            // Remove the first product
            cy.get(this.locatorts.remove_from_cart).first().click();

            const expectedQty = initialQty - 1;

            if (expectedQty > 0) {
                cy.get(this.locatorts.cart_qty)
                .should('have.text', expectedQty.toString());
            } else {
                cy.get(this.locatorts.cart_qty).should('not.exist');
            }
        });
    }

    
    removeAllProductsFromCart() {
        cy.get(this.locatorts.remove_from_cart).each(($btn) => {
            cy.wrap($btn).click();
        });

        // Assert cart is empty (badge disappears or shows 0)
        cy.get(this.locatorts.cart_qty).should('not.exist');
    }

    cartStateAfterRefresh(){
        
    //Assert cart quantity before refresh
    cy.get(this.locatorts.cart_qty).should('have.text', '3')

    // Refresh the page
    cy.reload();

    // Assert cart quantity after refresh
    cy.get(this.locatorts.cart_qty).should('have.text', '3')

    }


}

