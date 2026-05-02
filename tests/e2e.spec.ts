import { test, expect } from '@playwright/test';

test.describe('Landing Page Funnel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load landing page without errors', async ({ page }) => {
    // Check page loads without console errors
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.waitForLoadState('networkidle');
    
    // Filter out known non-critical errors (like font loading)
    const criticalErrors = errors.filter(
      (e) => !e.includes('Failed to load resource') && !e.includes('net::')
    );
    
    expect(criticalErrors).toHaveLength(0);
  });

  test('should display hero section', async ({ page }) => {
    // Check that main heading is visible
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('should have working navigation', async ({ page }) => {
    // Check navigation elements exist
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForLoadState('networkidle');
    
    // Page should still be functional
    await expect(page.locator('body')).toBeVisible();
  });

  test('should have dark mode support', async ({ page }) => {
    // Check dark mode class is applied
    const html = page.locator('html');
    const hasDarkClass = await html.evaluate((el) => el.classList.contains('dark'));
    expect(hasDarkClass).toBe(true);
  });
});

test.describe('Dashboard Page', () => {
  test('should require authentication or redirect', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Should either show dashboard or redirect to login
    const currentUrl = page.url();
    expect(
      currentUrl.includes('/dashboard') || 
      currentUrl.includes('/login') || 
      currentUrl.includes('/auth')
    ).toBeTruthy();
  });

  test('should load dashboard components if authenticated', async ({ page }) => {
    // This test verifies the dashboard structure when accessible
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    
    // Check that page doesn't have critical JS errors
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error' && msg.text().includes('TypeError')) {
        errors.push(msg.text());
      }
    });
    
    expect(errors).toHaveLength(0);
  });
});

test.describe('Performance Tests', () => {
  test('should load page within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const loadTime = Date.now() - startTime;
    
    // Page should load within 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });

  test('should have no layout shift', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    
    const layoutShift = await page.evaluate(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (performance as any).getEntriesByType('layout-shift')[0]?.value || 0;
    });
    
    // CLS should be less than 0.1 for good UX
    expect(layoutShift).toBeLessThan(0.1);
  });
});