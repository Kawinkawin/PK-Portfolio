import { expect, test } from '@playwright/test';

test.describe('PK Portfolio E2E Verification', () => {
  test('renders all grid sections, assets, and interactions cleanly without console or network errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message);
    });
    page.on('response', (response) => {
      const url = response.url();
      if (url.startsWith('http://127.0.0.1:4173') && response.status() >= 400) {
        failedResponses.push(`${response.status()} ${url}`);
      }
    });

    // Stub external third-party hosts (GTM, Google Fonts, contact endpoint) so E2E is deterministic offline
    await page.route('**/*', async (route) => {
      const request = route.request();
      const url = request.url();
      if (!url.startsWith('http://127.0.0.1:4173')) {
        if (request.method() === 'POST') {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ success: true }),
          });
          return;
        }
        await route.fulfill({ status: 200, contentType: 'text/plain', body: '' });
        return;
      }
      await route.continue();
    });

    await page.goto('/');

    // Primary sections
    await expect(page.getByRole('heading', { name: /Kawin Prabhakaran/i })).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#internships')).toBeVisible();
    await expect(page.locator('#education')).toBeVisible();
    await expect(page.locator('#projects')).toBeVisible();
    await expect(page.locator('#skills')).toBeVisible();
    await expect(page.locator('#certifications')).toBeVisible();
    await expect(page.locator('#achievements')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();

    // Verify immediate, accurate hero stat numbers (no 0-flash)
    await expect(page.locator('.hero-stat-number').nth(0)).toHaveText('300+');
    await expect(page.locator('.hero-stat-number').nth(1)).toHaveText('180+');
    await expect(page.locator('.hero-stat-number').nth(2)).toHaveText('9');

    // Verify 9 credential cards, 9 project cards, and 3 experience tiles
    await expect(page.locator('.credential-card')).toHaveCount(9);
    await expect(page.locator('.project-card')).toHaveCount(9);
    await expect(page.locator('.exp-tile')).toHaveCount(3);

    // Check horizontal overflow on current viewport
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    // Verify above-the-fold Hero primary CTA on Laptop/Desktop viewports
    const viewport = page.viewportSize();
    if (viewport && viewport.width >= 1024) {
      const ctaBox = await page.locator('.hero-actions .btn-primary').boundingBox();
      expect(ctaBox).not.toBeNull();
      expect(ctaBox!.y + ctaBox!.height).toBeLessThanOrEqual(viewport.height);
    }

    // Theme toggle persistence
    const themeToggle = page.locator('#themeToggle');
    await themeToggle.click();
    await expect(page.locator('body')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('body')).toHaveAttribute('data-theme', 'dark');
    await themeToggle.click();
    await expect(page.locator('body')).toHaveAttribute('data-theme', 'light');

    // Experience modal interactions across tiles
    await page.locator('#expTile1').click();
    const modal = page.locator('#expModalOverlay');
    await expect(modal).toHaveClass(/active/);
    await expect(page.locator('#expModalRole')).toHaveText('AIML Engineer');
    await page.locator('#expModalClose').click();
    await expect(modal).not.toHaveClass(/active/);

    await page.locator('#expTile2').click();
    await expect(modal).toHaveClass(/active/);
    await expect(page.locator('#expModalRole')).toHaveText('Data Science Intern');
    await expect(page.locator('#expModalDuration')).toHaveText('2024 (6 Months)');
    await page.keyboard.press('Escape');
    await expect(modal).not.toHaveClass(/active/);

    // Projects filter grid interaction
    const tabs = page.locator('.filter-tab');
    await expect(tabs).toHaveCount(5);
    await page.getByRole('tab', { name: /RAG & MCP/i }).click();
    await expect(page.locator('.project-card')).toHaveCount(2);
    await page.getByRole('tab', { name: /All Projects/i }).click();
    await expect(page.locator('.project-card')).toHaveCount(9);

    // Back to top button appears after scrolling
    await page.evaluate(() => window.scrollTo(0, 700));
    await expect(page.locator('#backToTop')).toHaveClass(/visible/);

    // Contact form validation & submission
    await page.locator('#contactForm button[type="submit"]').click();
    await expect(page.locator('.form-error').first()).toBeVisible();

    await page.locator('#name').fill('Kawin Tester');
    await page.locator('#email').fill('tester@example.com');
    await page.locator('#phone').fill('+91 9876543210');
    await page.locator('#message').fill('Testing Playwright form submission');
    await page.locator('#contactForm button[type="submit"]').click();
    await expect(page.locator('#contactForm button[type="submit"]')).toContainText('Message Sent!', {
      timeout: 5000,
    });

    // 404 route check and return home
    await page.goto('/missing-page');
    await expect(page.getByText('404')).toBeVisible();
    await page.getByRole('link', { name: /Back to Portfolio/i }).click();
    await expect(page.getByRole('heading', { name: /Kawin Prabhakaran/i })).toBeVisible();

    expect(failedResponses).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
