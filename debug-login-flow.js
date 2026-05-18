const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.check('input[value="user"]');
  await page.evaluate(() => {
    const terms = document.querySelector('#terms');
    if (terms) terms.checked = true;
  });
  await page.click('label[for="terms"]', { force: true });
  await page.evaluate(() => document.querySelectorAll('.modal-backdrop, #myModal').forEach(el => el.remove()));
  await page.click('#signInBtn', { force: true });
  await page.waitForTimeout(5000);
  console.log('cards', await page.locator('.card').count());
  console.log('url', page.url());
  console.log('bodyText', (await page.locator('body').textContent()).slice(0,300));
  await browser.close();
})();
