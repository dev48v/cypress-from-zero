// ============================================================
// STEP 3 — Country Cards Test
// ============================================================
// Tests that country cards load from the API and display correctly.
//
// Key concept: Testing async data
//   - The app fetches data from REST Countries API on load
//   - Cypress automatically waits for elements to appear
//   - cy.get() retries until the element exists (up to timeout)
//   - No need for manual waits or sleep()
// ============================================================

describe('Country Cards', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('should display country cards after loading', () => {
    // Cypress waits up to defaultCommandTimeout (10s) for cards to appear
    // .should('have.length.greaterThan', 0) ensures at least 1 card loaded
    cy.get('.country-card').should('have.length.greaterThan', 0);
  });

  it('should display at least 100 countries', () => {
    // REST Countries API returns 250+ countries
    // We check for 100+ to allow for API changes
    cy.get('.country-card').should('have.length.greaterThan', 100);
  });

  it('each card should have a flag image', () => {
    // .first() selects the first matching element
    // Check that the flag image has a src attribute (not empty)
    cy.get('.country-card__flag').first().should('have.attr', 'src').and('not.be.empty');
  });

  it('each card should display country name', () => {
    cy.get('.country-card__name').first().should('not.be.empty');
  });

  it('each card should show population, region, and capital', () => {
    // .within() scopes all cy commands to inside the first card
    cy.get('.country-card').first().within(() => {
      cy.contains('Population');
      cy.contains('Region');
      cy.contains('Capital');
    });
  });
});
