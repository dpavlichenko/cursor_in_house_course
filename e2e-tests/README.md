# E2E Tests

Playwright end-to-end tests for the Course App.

## Run tests

```bash
# Run all tests (starts dev server automatically)
npx playwright test

# Run with UI
npx playwright test --ui

# Run specific file
npx playwright test tests/navigation.spec.ts

# Run in headed mode
npx playwright test --headed
```

## Install browsers (first time)

```bash
npx playwright install
```
