// pages/loginPage.js
export class LoginPage {
  constructor(page) {
    this.page = page;
    this.idInput = page.getByRole('textbox', { name: 'ID Key' });
    this.passwordInput = page.getByRole('textbox', { name: 'PASSWORD Key' });
    this.loginButton = page.getByRole('button', { name: 'login' });
    this.keyProfileHeading = page.getByRole('heading', { name: 'Key Profile Management' });
  }
}
