const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginUrl = process.env.PRUDENT_LOGIN_URL || '/';
    this.username = page.getByRole('textbox', { name: 'Username or email address' });
    this.password = page.getByRole('textbox', { name: 'Password', exact: true });
    this.submit = page.getByRole('button', { name: 'Sign in', exact: true });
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
