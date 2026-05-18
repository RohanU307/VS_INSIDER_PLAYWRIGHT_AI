# Playwright Automation Project

A comprehensive Playwright testing framework with TypeScript support for browser automation and end-to-end testing.

## Project Structure

```
├── tests/                 # Test files directory
│   └── example.spec.ts   # Example test file
├── playwright.config.ts  # Playwright configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies
└── README.md           # This file
```

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

- **Run all tests**: `npm test`
- **Run tests in UI mode**: `npm run test:ui`
- **Run tests with visible browser**: `npm run test:headed`
- **Debug tests**: `npm run test:debug`
- **Run specific browser**: 
  - Chrome: `npm run test:chrome`
  - Firefox: `npm run test:firefox`
  - WebKit: `npm run test:webkit`

## Generate Tests

Use Playwright Inspector to record tests:
```bash
npm run codegen <url>
```

Example:
```bash
npm run codegen https://example.com
```

## View Test Results

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Configuration

Edit `playwright.config.ts` to:
- Change browser configurations
- Adjust timeouts and retries
- Configure base URL
- Set up test directories
- Configure reporters

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
