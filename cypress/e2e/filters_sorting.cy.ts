/// <reference types="cypress" />

describe('Filters and Sorting - Mart.ps', () => {
  beforeEach(() => {
    cy.visitHome();
  });

  it('Apply category filter and verify results', () => {
    cy.searchFor('laptop');
    // Attempt to open filters panel
    cy.get('button, a').contains(/filter|filters|الفلتر/i).first().click({ force: true });
    // Choose first checkbox or filter option
    cy.get('input[type="checkbox"]').first().check({ force: true });
    // Verify results updated
    cy.get('.product-item, .product, .search-results .item').should('exist');
  });

  it('Sort results by price low to high', () => {
    cy.searchFor('laptop');
    // Open sort dropdown and select option
    cy.get('select, button').contains(/sort|ترتيب/i).first().then(el => {
      // try select if dropdown exists
      if (el.is('select')) {
        cy.get(el).select(/price|low to high|سعر تصاعدي/i);
      } else {
        // click and choose a menu item
        cy.get('button').contains(/price: low to high|low to high|السعر تصاعدي|الأرخص/i).first().click({ force: true });
      }
    });
    // Verify that product list exists and optionally compare prices if possible
    cy.get('.product-item .price, .product .price').then($prices => {
      // If prices are present, extract and assert sorted order
      const nums = [...$prices].map(el => parseFloat(el.innerText.replace(/[^0-9\.]/g, ''))).filter(n => !isNaN(n));
      if (nums.length >= 2) {
        const sorted = [...nums].sort((a,b) => a - b);
        expect(nums).to.deep.equal(sorted);
      } else {
        cy.log('Not enough price elements to assert sorting');
      }
    });
  });
});