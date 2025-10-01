// tests/login.spec.js
import { test } from '@playwright/test';
import { login } from '../common/commonFunction.js';
import { sdKey } from '../common/keyFunction.js';

test('Login Test using credentials from configuration', async ({ page }) => {
  
  //login to portal
  await login(page);

  // //Create page object
  // const loginPage = new LoginPage(page);

  // //Assert heading is visible
  // await expect(loginPage.keyProfileHeading).toBeVisible();


  // Step 2: Create Key Profile (sdKey function)
  await sdKey(page);
});
