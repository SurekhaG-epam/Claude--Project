const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const AUTH_FILE = 'playwright/.auth/user.json';

setup('sign in and save authenticated session', async ({ page }) => {
  const { PRUDENT_USERNAME: username, PRUDENT_PASSWORD: password } = process.env;
  if (!username || !password) {
    throw new Error('Set PRUDENT_USERNAME and PRUDENT_PASSWORD (see .env.example) before running.');
  }

  const login = new LoginPage(page);
  await login.open();
  await login.signIn(username, password);

  await expect(page).toHaveURL(/\/dashboard/);
  await page.context().storageState({ path: AUTH_FILE });
});
