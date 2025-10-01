// common/keyFunction.js
import { expect } from '@playwright/test';
import { KeyProfileManagementPage } from '../pages/keyProfileManagement.js';

export async function sdKey(page) {
  // Step 3: Click Register and wait for new page
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),  // wait for popup
    page.getByRole('link', { name: ' Register' }).click() // click opens new tab
  ]);

  const keyProfilePage = new KeyProfileManagementPage(newPage);

  // Step 4: Verify heading on the new page
  await expect(keyProfilePage.registerHeading).toBeVisible();

  // Step 5: Search for company
  await keyProfilePage.searchNameInput.fill('MY_COM_01');
  await keyProfilePage.searchIcon.click();

  // Step 6: Select the company
  await keyProfilePage.gridcellResult.dblclick();

  // Step 7: Fill key details
  await keyProfilePage.keyVersionInput.fill('01');
  await keyProfilePage.keyIdentifierInput.fill('01');
  await keyProfilePage.keySizeSelect.selectOption('128');
  await keyProfilePage.keyProfileNameInput.fill('Key200');
  await keyProfilePage.descriptionInput.fill('Key200');

  // Step 8: Save
  await keyProfilePage.saveButton.click();

  // Step 9: Verify success message
  await expect(keyProfilePage.successMessage).toContainText(
    'Key profile successfully created.'
  );

  // Step 10: Click OK
  await keyProfilePage.okButton.click();
}
