/// <reference types="cypress" />

describe('Auth flows - Mart.ps (generic selectors)', () => {
  beforeEach(() => {
    cy.visitHome();
  });

  it('Should open login page and login with valid credentials', () => {
    cy.fixture('user').then(user => {
      const u = user.validUser;
      cy.login(u.email, u.password);
      // After login, verify user menu or logout link appears
      cy.get('a, button').contains(/logout|sign out|profile|حسابي|تسجيل خروج/i).should('exist');
    });
  });

  it('Login with invalid credentials should show error', () => {
    cy.get('a[href*="login"], a[href*="sign-in"], a').contains(/login|sign in/i).first().click({ force: true });
    cy.get('input[type="email"]').first().type('wrong@example.com');
    cy.get('input[type="password"]').first().type('wrongpass', { log: false });
    cy.get('button[type="submit"]').contains(/login|sign in/i).first().click({ force: true });
    // Expect an error message
    cy.get('body').contains(/invalid|error|credentials|البريد|كلمة المرور/i).should('exist');
  });
});