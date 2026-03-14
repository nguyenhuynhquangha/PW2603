import { test, expect } from '@playwright/test';

test('test locator', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.locator('#password').click();
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('h4')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');

});

test('test getByRole', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('h4')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');
});

test('test by xpath', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.locator('//input[@id="username"]').fill('tomsmith');
  await page.locator('//input[@id="password"]').fill('SuperSecretPassword!');
  await page.locator('//button[@type="submit"]').click();
  await expect(page.locator('//h4')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');
});