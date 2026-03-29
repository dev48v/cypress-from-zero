// ============================================================
// STEP 6 — Navigation Test
// ============================================================
// Tests that clicking a country card navigates to the detail page.
//
// Key concept: Testing navigation
//   - cy.click(): clicks an element
//   - cy.url(): checks the current URL
//   - cy.go('back'): simulates browser back button
// ============================================================

describe('Navigation', () => {

  beforeEach(() => {
    cy.visit('/');
    cy.get('.country-card').should('have.length.greaterThan', 0);
  });

  it('should navigate to detail page when clicking a country card', () => {
    // Click the first country card
    cy.get('.country-card').first().click();
    // URL should change to /country/{code}
    cy.url().should('include', '/country/');
  });

  it('should show the detail page content after clicking', () => {
    cy.get('.country-card').first().click();
    // Detail page should have a back button and country info
    cy.get('.detail__back').should('exist');
    cy.get('.detail__flag').should('exist');
    cy.get('.detail__info h2').should('not.be.empty');
  });

  it('should navigate back to home when clicking back button', () => {
    cy.get('.country-card').first().click();
    cy.url().should('include', '/country/');
    // Click the back button
    cy.get('.detail__back').click();
    // Should be back on the homepage
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
    cy.get('.country-card').should('have.length.greaterThan', 0);
  });

  it('should navigate back home when clicking the header title', () => {
    cy.get('.country-card').first().click();
    cy.url().should('include', '/country/');
    // Click the header title
    cy.get('.app-header h1').click();
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });
});
