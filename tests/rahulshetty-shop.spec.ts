import { test, expect } from '@playwright/test';

test('should log in, add iPhone X to cart, and verify checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.check('input[value="user"]');

  const modal = page.locator('#myModal');
  if (await modal.count() && await modal.isVisible()) {
    await modal.locator('button:has-text("OK"), button:has-text("Close"), button:has-text("Okay")').click({ force: true });
  }

  await page.evaluate(() => {
    const terms = document.querySelector('#terms') as HTMLInputElement | null;
    if (terms) terms.checked = true;
  });
  await page.click('label[for="terms"]', { force: true });

  await page.evaluate(() => {
    document.querySelectorAll('.modal-backdrop, #myModal').forEach(el => el.remove());
  });

  await page.click('#signInBtn', { force: true });
  await expect(page.locator('.card')).toHaveCount(4, { timeout: 15000 });

  const productCard = page.locator('.card', { hasText: 'iPhone X' });
  await expect(productCard).toBeVisible();
  await productCard.locator('button:has-text("Add To Cart")').click();

  const cartLink = page.locator('a:has-text("Checkout"), a:has-text("Cart"), button:has-text("Cart")').first();
  if (await cartLink.count() > 0) {
    await cartLink.click();
  }

  const checkoutButton = page.locator('button:has-text("Checkout"), a:has-text("Checkout")').first();
  await expect(checkoutButton).toBeVisible({ timeout: 10000 });
  await checkoutButton.click();

  const productInCart = page.locator('h4:has-text("iPhone X"), .cartSection:has-text("iPhone X"), .product-name:has-text("iPhone X")').first();
  await expect(productInCart).toBeVisible({ timeout: 10000 });
});
