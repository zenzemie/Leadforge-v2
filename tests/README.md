# LeadForge AI - Testing Suite

## Overview
This directory contains E2E tests and performance monitoring configuration for the LeadForge AI platform.

## Testing Stack
- **Playwright**: E2E testing for landing pages and dashboard
- **Lighthouse CI**: Performance monitoring (target 90+ score)
- **PostHog**: User behavior and conversion tracking

## Quick Start

### Install Dependencies
```bash
npm install --save-dev playwright @playwright/test @lhci/cli
```

### Install Playwright Browsers
```bash
PLAYWRIGHT_BROWSERS_PATH=/tmp/browsers npx playwright install chromium
```

### Run E2E Tests
```bash
# Run all tests
PLAYWRIGHT_BROWSERS_PATH=/tmp/browsers npx playwright test

# Run with UI
PLAYWRIGHT_BROWSERS_PATH=/tmp/browsers npx playwright test --ui

# Run specific test
PLAYWRIGHT_BROWSERS_PATH=/tmp/browsers npx playwright test tests/e2e.spec.ts
```

### Run Lighthouse CI
```bash
npm run lhci autorun
```

## Test Structure

### E2E Tests (`tests/e2e.spec.ts`)
- Landing page funnel tests
- Dashboard functionality tests  
- Mobile responsiveness tests
- Performance tests

### Lighthouse Configuration (`lighthouserc.json`)
- Performance: minimum 85 score
- Accessibility: minimum 85 score
- Best Practices: minimum 85 score
- SEO: minimum 85 score
- PWA: minimum 85 score

## PostHog Tracking (`src/components/PostHogProvider.tsx`)
The platform tracks:
- Page views
- Lead scoring events
- Funnel step completions
- Payment initiations and completions
- Demo bookings

## CI/CD Integration
Add to your GitHub Actions workflow:

```yaml
- name: Run E2E Tests
  run: |
    npm ci
    PLAYWRIGHT_BROWSERS_PATH=/tmp/browsers npx playwright test

- name: Run Lighthouse CI
  run: npm run lhci autorun
```

## Performance Targets
| Metric | Target | Threshold |
|--------|--------|-----------|
| Performance | 90+ | 85+ |
| LCP | < 2.5s | < 4s |
| CLS | < 0.1 | < 0.1 |
| FID | < 100ms | < 300ms |
| TTFB | < 800ms | < 2000ms |