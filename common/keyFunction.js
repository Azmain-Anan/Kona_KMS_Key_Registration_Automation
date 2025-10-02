// common/keyFunction.js
import { expect } from '@playwright/test';
import { KeyProfileManagementPage } from '../pages/keyProfileManagement.js';

export async function sdKey(page, { keyVersion, keyIdentifier, profileName, description }) {
  // Step 3: Click Register and wait for new page
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: ' Register' }).click()
  ]);

  const keyProfilePage = new KeyProfileManagementPage(newPage);

  // Step 4: Verify heading
  await expect(keyProfilePage.registerHeading).toBeVisible();

  // Step 5: Search for company
  await keyProfilePage.searchNameInput.fill('MY_Com');
  await keyProfilePage.searchIcon.click();

  // Step 6: Select the company
  await keyProfilePage.gridcellResult.dblclick();

  // Step 7: Fill key details from Excel data
  await keyProfilePage.keyVersionInput.fill(keyVersion);
  await keyProfilePage.keyIdentifierInput.fill(keyIdentifier);
  await keyProfilePage.keySizeSelect.selectOption('128');
  await keyProfilePage.keyProfileNameInput.fill(profileName);
  await keyProfilePage.descriptionInput.fill(description);

  // Step 8: Save
  await keyProfilePage.saveButton.click();

  // Step 9: Verify success message
  await expect(keyProfilePage.successMessage).toContainText(
    'Key profile successfully created.'
  );

  // Step 10: Click OK
  await keyProfilePage.okButton.click();
}
