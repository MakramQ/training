/// <reference types="cypress" />

describe('Checkout flow - Mart.ps (generic selectors)', () => {
  beforeEach(() => {
    cy.visitHome();
  });

  it('Add a product to cart and proceed to checkout', () => {
    // Search and open first product
    cy.searchFor('laptop');
    cy.get('a[href*="/product"], .product-item a, a.product-link').first().click({ force: true });
    // Add to cart
    cy.get('button, input[type="button"]').contains(/add to cart|add to basket|buy now|أضف إلى السلة/i).first().click({ force: true });
    // Open cart
    cy.get('a[href*="cart"], .cart, .minicart, .cart-link').first().click({ force: true });
    // Proceed to checkout
    cy.get('a, button').contains(/checkout|pay|إتمام الشراء/i).first().click({ force: true });

    // Fill checkout form from fixture (selectors generic)
    cy.fixture('checkout').then(data => {
      const addr = data.address;
      cy.get('input[name*="first"], input[placeholder*="First"]').first().clear().type(addr.firstName);
      cy.get('input[name*="last"], input[placeholder*="Last"]').first().clear().type(addr.lastName);
      cy.get('input[name*="street"], input[placeholder*="Street"]').first().clear().type(addr.street);
      cy.get('input[name*="city"], input[placeholder*="City"]').first().clear().type(addr.city);
      cy.get('input[name*="postal"], input[placeholder*="Postal"]').first().clear().type(addr.postalCode);
      cy.get('input[name*="phone"], input[placeholder*="Phone"]').first().clear().type(addr.phone);

      // Payment - generic - do not submit with real payment in tests; just validate presence
      cy.get('input[name*="card"], input[placeholder*="Card"]').first().should('exist');
      cy.get('button').contains(/place order|pay now|confirm order|إتمام الطلب/i).first().should('exist');
    });
  });
});