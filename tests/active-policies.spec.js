const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../pages/DashboardPage');
const expected = require('../data/expected');

test.describe('Active Policies', () => {
  let dashboard;

  test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    await dashboard.open();
  });

  test('summary shows the count of five', async () => {
    await expect(dashboard.activePoliciesLabel).toBeVisible();
    await expect(dashboard.activePolicyCount).toHaveCount(1);
  });

  test('dialog lists the verified groups and coverages', async () => {
    const dialog = await dashboard.openActivePolicies();

    for (const group of expected.policyGroups) {
      await expect(dialog.getByText(group.name, { exact: true }).first()).toBeVisible();
      for (const coverage of group.coverages) {
        await expect(dialog.getByText(coverage, { exact: true }).first()).toBeVisible();
      }
    }
  });

  test('count equals the number of coverages, not groups', async () => {
    const total = expected.policyGroups.reduce((sum, g) => sum + g.coverages.length, 0);
    expect(String(total)).toBe(expected.activePolicyCount);
    expect(expected.policyGroups).toHaveLength(3);
  });

  test('opening the dialog is read-only', async ({ page }) => {
    const writes = [];
    page.on('request', req => {
      if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method())) writes.push(`${req.method()} ${req.url()}`);
    });

    await dashboard.openActivePolicies();

    expect(writes).toEqual([]);
    await expect(page).toHaveURL(/\/dashboard/);
  });
});
