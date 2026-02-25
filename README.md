# Cursor AI Course App

A React SPA combining social media, e-commerce, and task management UI patterns. Built with TypeScript, Vite, Tailwind CSS, and React Router.

## Tech Stack

- React 18
- TypeScript 5
- Vite 5
- Tailwind CSS 3
- React Router 6
- Playwright (E2E tests)

## Prerequisites

- Node.js 18+
- npm 9+ or pnpm 8+

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## E2E Tests

```bash
# Install browsers (first time)
npx playwright install

# Run tests
npm run test:e2e

# Run tests and save text report to docs/test_report/report.txt
npm run test:e2e:report
```

## Documentation

- **Screenshots:** [docs/screenshots/](docs/screenshots/) — UI screenshots (user profiles, login, products, dashboard, settings, analytics)
- **Test report:** [docs/test_report/](docs/test_report/) — Playwright E2E test results (HTML and text)

## Project Structure

- `src/components/` - React components (UserProfile, ProductCard, Navbar, Dashboard, Settings, TeamDashboard, Kanban, Feed)
- `src/pages/` - Page components and demos
- `src/types/` - TypeScript interfaces
- `src/contexts/` - React context (Theme)
- `src/hooks/` - Custom hooks
- `e2e-tests/` - Playwright E2E tests

## Features

- **Phase 1:** User profiles, product cards, responsive navbar
- **Phase 2:** Task dashboard, settings panel, data viz, dark mode
- **Phase 3:** E2E tests (auth, tasks, navigation, accessibility, responsive, product search, form validation)
- **Phase 4:** Team dashboard, Kanban board, social feed
