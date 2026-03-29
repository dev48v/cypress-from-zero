// ============================================================
// STEP 1 — Cypress Configuration
// ============================================================
// This file tells Cypress how to run your tests.
//
// baseUrl: the app we're testing (our Day 3 React app on Vercel)
//   - All cy.visit('/') calls will go to this URL
//   - No need to type the full URL in every test
//
// viewportWidth/Height: simulates a desktop browser window
//
// Why E2E testing?
//   - Tests the REAL app in a REAL browser
//   - Catches bugs that unit tests miss (routing, API calls, UI)
//   - Gives confidence that everything works together
// ============================================================

const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // The deployed React app from Day 3
    baseUrl: 'https://react-from-zero-mu.vercel.app',

    // Browser viewport size
    viewportWidth: 1280,
    viewportHeight: 720,

    // Timeout settings (REST Countries API can be slow)
    defaultCommandTimeout: 10000,
    requestTimeout: 15000,

    // Don't record video (keeps things fast for learning)
    video: false,
  },
});
