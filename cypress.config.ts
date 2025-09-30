import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://mart.ps',
    specPattern: 'cypress/e2e/**/*.cy.{ts,js}',
    supportFile: 'cypress/support/e2e.ts',
    setupNodeEvents(on, config) {
      // implement node event listeners here if needed
    }
  },
  video: false,
  screenshotOnRunFailure: true,
  retries: { runMode: 1, openMode: 0 }
});