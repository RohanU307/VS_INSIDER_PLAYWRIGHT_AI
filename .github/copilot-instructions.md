<!-- Playwright Automation Testing Project -->

## Project Overview

This is a **Playwright test automation project** with full TypeScript support for browser automation and end-to-end testing across Chromium, Firefox, and WebKit browsers.

## Key Technologies

- **Playwright**: Modern browser automation framework
- **TypeScript**: Type-safe test development
- **Multiple Browsers**: Chrome, Firefox, Safari
- **Mobile Testing**: Mobile Chrome and Safari viewports
- **HTML Reporting**: Built-in test result reporting

## Quick Start

1. Install dependencies:
   ```
   npm install
   ```

2. Install Playwright browsers:
   ```
   npx playwright install
   ```

3. Run tests:
   ```
   npm test
   ```

4. View results:
   ```
   npx playwright show-report
   ```

## Available Commands

- `npm test` - Run all tests
- `npm run test:ui` - Run tests in interactive UI mode
- `npm run test:headed` - Run tests with visible browser
- `npm run test:debug` - Debug tests with Playwright Inspector
- `npm run test:chrome` - Run tests in Chrome only
- `npm run codegen <url>` - Record tests using Playwright Inspector

## Project Structure

- **tests/** - All test files (.spec.ts)
- **playwright.config.ts** - Global test configuration
- **tsconfig.json** - TypeScript settings
- **package.json** - Dependencies and scripts

## Test Configuration

Edit `playwright.config.ts` to customize:
- Base URL for tests
- Browser configurations
- Retry settings
- Reporting options
- Trace collection

## Documentation Links

- [Playwright Docs](https://playwright.dev)
- [Test Configuration](https://playwright.dev/docs/test-configuration)
- [Selectors](https://playwright.dev/docs/locators)
- [Assertions](https://playwright.dev/docs/test-assertions)

## Next Steps

1. Update `baseURL` in playwright.config.ts with your test application URL
2. Add more tests in the `tests/` directory
3. Configure CI/CD in your CI platform
4. Review and customize the configuration as needed
