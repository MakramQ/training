Cypress.Commands.add('visitHome', () => {
  cy.visit('/');
});

Cypress.Commands.add('searchFor', (term) => {
  cy.get('input[type="search"], input[aria-label*="search"], input[name*="search"]').first().clear().type(term + '{enter}');
});

Cypress.Commands.add('login', (email, password) => {
  // Navigate to login page - selector may need update for mart.ps
  cy.get('a[href*="login"], a[href*="sign-in"], a').contains(/login|sign in|sign-in|تسجيل دخول/i).first().click({ force: true });
  // Fill credentials - selectors are generic and may need to be adjusted
  cy.get('input[type="email"], input[name*="email"]').first().clear().type(email);
  cy.get('input[type="password"], input[name*="password"]').first().clear().type(password, { log: false });
  cy.get('button[type="submit"], button').contains(/login|sign in|تسجيل دخول/i).first().click({ force: true });
});