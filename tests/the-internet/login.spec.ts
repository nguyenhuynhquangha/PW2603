import { test, expect } from './fixtures/the-internet.fixture';
import{ LoginPage } from './pages/login.page';
// test('test locator', async ({ page }) => {
//   await page.goto('https://the-internet.herokuapp.com/login');


//   await page.locator('#username').fill('tomsmith');
//   await page.locator('#password').fill('SuperSecretPassword!');
//   await page.locator('#password').click();
//   await page.locator('button[type="submit"]').click();
//   await expect(page.locator('h4')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');

// });

// test('test getByRole', async ({ page }) => {
//   await page.goto('https://the-internet.herokuapp.com/login');

//   await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
//   await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
//   await page.getByRole('button', { name: 'Login' }).click();
//   await expect(page.locator('h4')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');
// });

// test('test by xpath', async ({ page }) => {
//   await page.goto('https://the-internet.herokuapp.com/login');
//   await page.locator('//input[@id="username"]').fill('tomsmith');
//   await page.locator('//input[@id="password"]').fill('SuperSecretPassword!');
//   await page.locator('//button[@type="submit"]').click();
//   await expect(page.locator('//h4')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');
// });




test('should successfully login with valid credentials', async ({loginPage }) =>{
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(await loginPage.getSuccessFlashMessage())
  .toContainText('You logged into a secure area!');

  await expect(await loginPage.getWelcomeMessage())
  .toContainText('Welcome to the Secure Area. When you are done click logout below.');
});