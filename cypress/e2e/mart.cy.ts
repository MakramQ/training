/// <reference types="cypress" />

describe('Mart.ps basic e2e flows', () => {

  it('Home page loads and has expected title or logo', () => {
    cy.visit('/');
    // check status by asserting an element likely present (logo or nav)
    cy.get('header, nav').should('exist');
    cy.title().then(t => {
      cy.log('Page title: ' + t);
    });
  });

  it('Search for a product and check results', () => {
    cy.visit('/');
    // try common selectors for search input
    cy.get('input[type="search"], input[aria-label*="search"], input[name*="search"]').first().should('be.visible').type('laptop{enter}');
    // wait for results and assert existence
    cy.get('main, .products, .product-list, .search-results').first().should('exist');
  });

  it('Open product details and add to cart flow (if available)', () => {
    cy.visit('/');
    cy.get('input[type="search"], input[aria-label*="search"], input[name*="search"]').first().type('laptop{enter}');
    // pick first product link
    cy.get('a[href*="/product"], a.product-link, .product-item a').first().click();
    // assert product details present
    cy.get('h1, .product-title').first().should('exist');
    // attempt to add to cart (button common names)
    cy.get('button, input[type="button"]').contains(/add to cart|add to basket|buy now/i).first().click({ force: true });
    // check cart icon or cart page
    cy.get('[href*="cart"], .cart, .minicart, .cart-count').first().should('exist');
  });

});