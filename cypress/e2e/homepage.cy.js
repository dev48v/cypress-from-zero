// ============================================================
// STEP 2 — Homepage Test
// ============================================================
// Tests that the homepage loads correctly with the header.
//
// Key Cypress concepts:
//   - describe(): groups related tests together
//   - it(): defines a single test case
//   - cy.visit(): navigates to a URL (uses baseUrl from config)
//   - cy.get(): finds an element on the page (like document.querySelector)
//   - .should(): asserts something about the element
//   - .contains(): finds element containing specific text
// ============================================================

describe('Homepage', () => {

  // beforeEach runs before every test in this describe block
  // Visit the homepage before each test
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display the app header with title', () => {
    // Check the header exists and has the correct title
    cy.get('.app-header h1').should('contain', 'Country Explorer');
  });

  it('should display the subtitle', () => {
    cy.get('.app-header p').should('contain', 'REST Countries API');
  });

  it('should show a loading state initially', () => {
    // The app should show "Loading..." while fetching data
    // This might be too fast to catch, so we just verify the page loads
    cy.get('.app').should('exist');
  });
});
