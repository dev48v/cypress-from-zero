// ============================================================
// STEP 5 — Region Filter Test
// ============================================================
// Tests that the region dropdown filters countries by continent.
//
// Key concept: Testing dropdowns
//   - cy.select(): selects an option from a <select> element
//   - We verify the filtered countries belong to the selected region
// ============================================================

describe('Region Filter', () => {

  beforeEach(() => {
    cy.visit('/');
    cy.get('.country-card').should('have.length.greaterThan', 0);
  });

  it('should have a region filter dropdown', () => {
    cy.get('.region-filter').should('exist');
  });

  it('should show fewer countries when filtering by "Oceania"', () => {
    // Oceania has ~27 countries — much less than the full 250+
    cy.get('.region-filter').select('Oceania');
    cy.get('.country-card').should('have.length.greaterThan', 5);
    cy.get('.country-card').should('have.length.lessThan', 50);
  });

  it('should show European countries when filtering by "Europe"', () => {
    cy.get('.region-filter').select('Europe');
    cy.get('.country-card').should('have.length.greaterThan', 30);
    // Verify a known European country is visible
    cy.contains('.country-card__name', 'Germany');
  });

  it('should work together with search', () => {
    // Filter by Asia, then search for "Japan"
    cy.get('.region-filter').select('Asia');
    cy.get('.search-bar__input').type('japan');
    cy.get('.country-card').should('have.length', 1);
    cy.get('.country-card__name').should('contain', 'Japan');
  });

  it('should show all countries when filter is reset', () => {
    cy.get('.region-filter').select('Africa');
    cy.get('.country-card').should('have.length.lessThan', 60);
    // Reset to "Filter by Region" (empty value)
    cy.get('.region-filter').select('Filter by Region');
    cy.get('.country-card').should('have.length.greaterThan', 100);
  });
});
