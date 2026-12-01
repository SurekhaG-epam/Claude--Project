const { expect } = require('@playwright/test');

// The login form markup is not documented in CP-3. If a locator below does not match the
// live page, adjust it here only; the specs go through this class.
class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginUrl = process.env.PRUDENT_LOGIN_URL || '/';
    this.username = page.getByLabel(/user ?name|e-?mail|login id/i).first();
    this.password = page.getByLabel(/password/i).first();
    this.submit = page.getByRole('button', { name: /log ?in|sign ?in|submit|continue/i }).first();
  }

  async open() {
    await this.page.goto(this.loginUrl);
    await expect(this.username).toBeVisible();
  }

  async signIn(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}

module.exports = { LoginPage };
