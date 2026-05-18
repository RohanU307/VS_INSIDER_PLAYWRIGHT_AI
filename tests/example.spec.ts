import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should navigate to example.com', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('should find example text', async ({ page }) => {
    await page.goto('https://example.com');
    const textContent = await page.locator('body').textContent();
    expect(textContent).toContain('Example Domain');
  });

  test('should click and interact with elements', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Get the h1 element
    const heading = page.locator('h1');
    
    // Verify it exists and is visible
    await expect(heading).toBeVisible();
    
    // Get text content
    const text = await heading.textContent();
    expect(text).toBe('Example Domain');
  });
});
