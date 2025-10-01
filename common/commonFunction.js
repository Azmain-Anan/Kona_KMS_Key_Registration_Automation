// common/commonFunction.js
import { LoginPage } from '../pages/loginPage.js';
import { credentials } from '../configuration/credentials.js';
import { expect } from '@playwright/test';

export async function login(page) {
  const loginPage = new LoginPage(page);

//   await page.goto('https://kms-qa.konasl.net/');
  await page.goto(credentials.baseURL);
  await loginPage.idInput.fill(credentials.username);
  await loginPage.passwordInput.fill(credentials.password);
  await loginPage.loginButton.click();

  //Assert heading is visible
  await expect(loginPage.keyProfileHeading).toBeVisible();
}
