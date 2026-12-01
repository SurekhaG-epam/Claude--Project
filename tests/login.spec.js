const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test.describe('Login', () => {
  test('valid credentials land on the dashboard', async ({ page }) => {
    const { PRUDENT_USERNAME: username, PRUDENT_PASSWORD: password } = process.env;
    test.skip(!username || !password, 'PRUDENT_USERNAME / PRUDENT_PASSWORD not set');

    const login = new LoginPage(page);
    await login.open();
    await login.signIn(username, password);

    await expect(page).toHaveURL(/\/dashboard/);
    await new DashboardPage(page).waitUntilReady();
  });

  test('invalid password is rejected and the dashboard stays hidden', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn(process.env.PRUDENT_USERNAME || 'ganamanthi_surekha@epam.com', 'not-the-password');

    await expect(page).not.toHaveURL(/\/dashboard/);
    await expect(page.getByText('Active Policies', { exact: true })).toHaveCount(0);
  });

  test('dashboard is not reachable without a session', async ({ page }) => {
    await page.goto('/dashboard/');
    await expect(page.getByText('Active Policies', { exact: true })).toHaveCount(0);
  });
});
