# cypress-from-zero

E2E tests for the [React Country Explorer](https://github.com/dev48v/react-from-zero) app using **Cypress** — from scratch, one step at a time.

Tests run against the live app at [react-from-zero-mu.vercel.app](https://react-from-zero-mu.vercel.app). No local server needed.

Part of the [TechFromZero](https://github.com/dev48v) series: learn a new technology every day by building a real project.

## Quick Start

```bash
git clone https://github.com/dev48v/cypress-from-zero.git
cd cypress-from-zero
npm install

# Run tests in terminal (headless)
npm test

# Open Cypress UI (interactive)
npm run test:open
```

## What's Being Tested

The [Day 3 React Country Explorer](https://react-from-zero-mu.vercel.app) — a live app that browses 250+ countries using the REST Countries API.

## Test Files

| File | What it tests |
|------|---------------|
| `homepage.cy.js` | Header loads with title and subtitle |
| `country-cards.cy.js` | Country cards render from API with flag + info |
| `search.cy.js` | Search filters countries, empty state, clear |
| `region-filter.cy.js` | Region dropdown filters, combined with search |
| `navigation.cy.js` | Card click → detail page, back button, header click |
| `detail-page.cy.js` | Full detail info, borders, direct URL access |

## Architecture

```
cypress-from-zero/
├── cypress/
│   ├── e2e/
│   │   ├── homepage.cy.js        ← Header + title tests
│   │   ├── country-cards.cy.js   ← Card rendering tests
│   │   ├── search.cy.js          ← Search filter tests
│   │   ├── region-filter.cy.js   ← Region dropdown tests
│   │   ├── navigation.cy.js      ← Page navigation tests
│   │   └── detail-page.cy.js     ← Detail page tests
│   └── support/
│       └── e2e.js                ← Global test setup
├── cypress.config.js             ← Config (baseUrl → Vercel)
└── package.json
```

## Step-by-Step Commits

1. **Project setup** — Cypress config targeting live Vercel app
2. **Homepage test** — Header loads with title
3. **Country cards test** — Cards render from API with flag, name, info
4. **Search test** — Filters countries by name, empty state, clear
5. **Region filter test** — Dropdown filters, combined with search
6. **Navigation test** — Card click → detail, back button, header click
7. **Detail page test** — Full info, borders, direct URL access
8. **README** — This file

## Key Cypress Concepts Covered

1. **describe/it** — Grouping and defining tests
2. **cy.visit()** — Navigate to a URL
3. **cy.get()** — Find elements (like querySelector)
4. **cy.contains()** — Find element by text content
5. **.should()** — Assert something about an element
6. **cy.type()** — Simulate typing in an input
7. **cy.select()** — Select a dropdown option
8. **cy.click()** — Click an element
9. **cy.url()** — Check the current URL
10. **.within()** — Scope commands to a parent element
11. **beforeEach** — Run setup before every test
12. **Automatic waiting** — Cypress retries until elements appear

## Tech Stack

- **Cypress 15** — E2E testing framework
- **REST Countries API** — Live data (no mocking)
- **Vercel** — Hosted app being tested
