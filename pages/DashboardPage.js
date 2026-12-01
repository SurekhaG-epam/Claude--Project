const { expect } = require('@playwright/test');
const expected = require('../data/expected');

class DashboardPage {
  constructor(page) {
    this.page = page;
    this.activePoliciesLabel = page.getByText('Active Policies', { exact: true });
    this.activePolicyCount = page.getByText(expected.activePolicyCount, { exact: true });
    this.familyCoveredLabel = page.getByText('Family Covered', { exact: true });
    this.familySummary = page.getByText(expected.familySummary, { exact: true });
    this.dialog = page.getByRole('dialog');
  }

  async open() {
    await this.page.goto('/dashboard/');
    await this.waitUntilReady();
  }

  async waitUntilReady() {
    await expect(this.activePoliciesLabel).toBeVisible();
  }

  async openActivePolicies() {
    await expect(this.dialog).toHaveCount(0);
    await this.activePolicyCount.click();
    await expect(this.dialog).toBeVisible();
    await expect(this.dialog.getByText('Your Policies', { exact: true })).toBeVisible();
    return this.dialog;
  }

  async openFamilyCovered() {
    await expect(this.dialog).toHaveCount(0);
    await this.familyCoveredLabel.click();
    await expect(this.dialog).toBeVisible();
    return this.dialog;
  }
}

module.exports = { DashboardPage };
