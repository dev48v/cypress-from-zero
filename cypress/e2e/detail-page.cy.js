// ============================================================
// STEP 7 — Detail Page Test
// ============================================================
// Tests the country detail page with full information.
//
// Key concept: Testing a specific route directly
//   - cy.visit('/country/IND') goes straight to India's detail page
//   - No need to click through from the homepage
//   - Tests the page in isolation
// ============================================================

describe('Detail Page', () => {

  it('should display full info for India', () => {
    // Visit India's detail page directly using its 3-letter code
    cy.visit('/country/IND');

    // Check country name
    cy.get('.detail__info h2').should('contain', 'India');

    // Check flag exists
    cy.get('.detail__flag').should('have.attr', 'src').and('not.be.empty');

    // Check key facts are displayed
    cy.contains('Population');
    cy.contains('Region');
    cy.contains('Capital');
    cy.contains('Currencies');
    cy.contains('Languages');
  });

  it('should show border countries for India', () => {
    cy.visit('/country/IND');
    // India has borders: Pakistan, China, Nepal, Bangladesh, Myanmar, Bhutan
    cy.get('.detail__border-btn').should('have.length.greaterThan', 3);
  });

  it('should navigate to border country when clicked', () => {
    cy.visit('/country/IND');
    // Click the first border country button
    cy.get('.detail__border-btn').first().click();
    // URL should change to a different country
    cy.url().should('include', '/country/');
    cy.url().should('not.include', '/country/IND');
    // New detail page should load
    cy.get('.detail__info h2').should('not.be.empty');
  });

  it('should display official name', () => {
    cy.visit('/country/USA');
    cy.get('.detail__official').should('contain', 'United States of America');
  });

  it('should handle back button from direct URL visit', () => {
    cy.visit('/country/GBR');
    cy.get('.detail__info h2').should('contain', 'United Kingdom');
    cy.get('.detail__back').click();
    // Should go to homepage
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });
});
