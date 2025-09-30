# Mart.ps Cypress Automation Suite (TypeScript)

This repository is a starter Cypress + TypeScript test suite aimed at automating basic e2e flows for mart.ps.

## Requirements
- Node.js (16+ recommended)
- npm

## Setup
1. Extract the project folder.
2. In project root, install dependencies:
   ```bash
   npm install
   ```
3. Open Cypress Test Runner:
   ```bash
   npx cypress open
   ```
   or run headless:
   ```bash
   npx cypress run
   ```

## Structure
- `cypress/e2e/mart.cy.ts` - Example tests (home, search, product, add to cart)
- `cypress/fixtures` - sample test data
- `cypress/support` - custom commands & setup
- `cypress.config.ts` - Cypress configuration

## Notes
- Selectors used in tests are intentionally generic to work across typical e-commerce sites.
- You may need to update selectors to match mart.ps actual DOM structure.
- To run a single spec:
  ```bash
  npx cypress run --spec "cypress/e2e/mart.cy.ts"
  ```

## Additional tests added
- `cypress/e2e/auth.cy.ts` - Auth tests (login positive/negative)
- `cypress/e2e/checkout.cy.ts` - Checkout flow
- `cypress/e2e/filters_sorting.cy.ts` - Filters and sorting tests

Note: Selectors in tests are intentionally generic; update them to match mart.ps DOM for reliable runs.
