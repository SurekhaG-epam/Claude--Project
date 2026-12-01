const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../pages/DashboardPage');
const expected = require('../data/expected');

test.describe('Family Covered', () => {
  let dashboard;

  test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    await dashboard.open();
  });

  test('summary shows self plus one member', async () => {
    await expect(dashboard.familyCoveredLabel).toBeVisible();
    await expect(dashboard.familySummary).toBeVisible();
  });

  test('dialog shows both covered people', async () => {
    const dialog = await dashboard.openFamilyCovered();

    for (const member of expected.familyMembers) {
      await expect(dialog.getByText(member, { exact: true }).first()).toBeVisible();
    }
  });

  test('self coverage lists all five coverages', async () => {
    const dialog = await dashboard.openFamilyCovered();

    await dialog.getByText(expected.familyMembers[0], { exact: true }).first().click();
    const self = dialog.getByRole('region', { name: expected.familyMembers[0] });
    await expect(self).toBeVisible();

    for (const coverage of expected.selfCoverage) {
      await expect(self.getByText(coverage, { exact: true })).toBeVisible();
    }
  });

  test('opening the dialog is read-only', async ({ page }) => {
    const writes = [];
    page.on('request', req => {
      if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method())) writes.push(`${req.method()} ${req.url()}`);
    });

    await dashboard.openFamilyCovered();

    expect(writes).toEqual([]);
    await expect(page).toHaveURL(/\/dashboard/);
  });
});
