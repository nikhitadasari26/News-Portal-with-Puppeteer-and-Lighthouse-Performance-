# News Portal

A news portal built with React, Vite, and React Router. It includes a performance test suite using Puppeteer and Lighthouse to ensure high performance and accessibility scores.

## Setup and Execution

To install dependencies, start the application server, and make it accessible for testing, run the following single command:

```bash
npm run start
```

This will run `npm install` and start the Vite dev server on port 3000.

## Automated Testing

To build the application and run the entire performance test suite (Puppeteer and Lighthouse) to generate the JSON reports, run:

```bash
npm run setup:and:test
```

This single command will:
1. Install all dependencies (`npm install`).
2. Build the application for production (`npm run build`).
3. Start the production preview server.
4. Run the Puppeteer + Lighthouse test suite to evaluate the `/articles` and `/article/:id` pages.
5. Generate the JSON reports in the `/performance-reports` directory.
6. Automatically close the server when the tests finish.

## Project Structure
- `src/`: React application code.
  - `src/pages/`: Contains the specific routes (`/articles`, `/article/:id`, `/search`).
  - `src/components/`: Reusable UI components.
  - `src/data/`: Mock data for the articles.
- `tests/performance/`: Contains Puppeteer/Lighthouse scripts.
- `performance-reports/`: Output directory for Lighthouse JSON reports.

## Requirements Covered
- Lighthouse Performance score >= 85
- Lighthouse Accessibility score >= 90
- Image Lazy Loading
- Tested with proper `data-testid` attributes.
