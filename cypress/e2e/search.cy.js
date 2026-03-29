// ============================================================
// STEP 4 — Search Filter Test
// ============================================================
// Tests that the search bar filters countries by name.
//
// Key concept: Simulating user input
//   - cy.type(): types text into an input (simulates real keystrokes)
//   - cy.clear(): clears the input field
//   - After typing, we check that the filtered results are correct
// ============================================================

describe('Search Filter', () => {

  beforeEach(() => {
    cy.visit('/');
    // Wait for countries to load before testing search
    cy.get('.country-card').should('have.length.greaterThan', 0);
  });

  it('should have a search input', () => {
    cy.get('.search-bar__input').should('exist');
  });

  it('should filter countries when typing "india"', () => {
    cy.get('.search-bar__input').type('india');
    // After typing "india", only India should show (maybe Indonesia too)
    cy.get('.country-card').should('have.length.lessThan', 5);
    cy.get('.country-card__name').first().should('contain', 'India');
  });

  it('should filter countries when typing "united"', () => {
    cy.get('.search-bar__input').type('united');
    // Should show United States, United Kingdom, UAE, etc.
    cy.get('.country-card').should('have.length.greaterThan', 0);
    cy.get('.country-card').should('have.length.lessThan', 10);
  });

  it('should show "No countries found" for gibberish search', () => {
    cy.get('.search-bar__input').type('xyzabc123');
    cy.contains('No countries found');
  });

  it('should restore all countries when search is cleared', () => {
    cy.get('.search-bar__input').type('india');
    cy.get('.country-card').should('have.length.lessThan', 5);
    // Clear the input → all countries should come back
    cy.get('.search-bar__input').clear();
    cy.get('.country-card').should('have.length.greaterThan', 100);
  });
});
