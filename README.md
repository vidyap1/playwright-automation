# GreenKart Playwright Automation

TypeScript end-to-end tests for the GreenKart storefront powered by Playwright Test.

## Setup

```powershell
npm install
npx playwright install
```

Allure Report 2 requires Java to be installed and available on `PATH`.

Install only Chromium when that is the only browser you need:

```powershell
npx playwright install chromium
```

## Run Tests

```powershell
npm test
npm run test:chromium
npm run test:headed
npm run test:ui
npm run test:debug
npm run typecheck
```

Set `BASE_URL` to target another host. The tests navigate to `/seleniumPractise/#/`. For example, in PowerShell:

```powershell
$env:BASE_URL = 'https://rahulshettyacademy.com'
npm test
```

## Allure Reports

Each Playwright run writes Allure result files to `allure-results/`. Generate the HTML report after running tests:

```powershell
npm run report
npm run report:open
```

The generated report is written to `allure-report/`. Both result and generated report folders are excluded from Git.

The five smoke tests cover catalog loading, search filtering, quantity changes, cart count updates, and cart contents. Tests live in `tests/`; reusable page objects belong in `pages/`. The cart scenarios do not submit an order.