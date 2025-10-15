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


//transport Key
export async function transportKey(page, { keyIndex, profileName, description }) {
  const [page1] = await Promise.all([
    page.context().waitForEvent('page'), // wait for new popup
    page.getByRole('link', { name: ' Register' }).click()
  ]);

  const keyPage = new KeyProfileManagementPage(page1);

  // Verify heading
  await expect(keyPage.registerHeading).toBeVisible();

  // Search and select company (hardcoded here, but can also come from Excel if needed)
  await keyPage.searchName.fill('MY_COM');
  await keyPage.searchButton.click();
  await keyPage.companyGrid.dblclick();

  // Fill form with dynamic data
  await keyPage.keyRoleCode.selectOption('Transport Key');
  await keyPage.numberOnly.fill(keyIndex.toString());  // from Excel
  await keyPage.keySize.selectOption('128');
  await keyPage.keyProfileName.fill(profileName);      // from Excel
  await keyPage.description.fill(description);         // from Excel

  // Save
  await keyPage.saveButton.click();

  // Verify success
  await expect(keyPage.successMessage).toContainText('Key profile successfully created.');
  await keyPage.okButton.click();
}


//Application Key
export async function appKey(page, { profileName, description }) {
  // wait for popup page after clicking Register
  const [page1] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: ' Register' }).click()
  ]);

  const keyPage = new KeyProfileManagementPage(page1);

  // Verify heading
  await expect(keyPage.registerHeading).toBeVisible();

  // Search and select company
  await keyPage.searchName.fill('MY_COM');
  await keyPage.searchButton.click();
  await keyPage.companyGrid.dblclick();

  // Fill form with dynamic values
  await keyPage.keyRoleCode.selectOption('Application Key');
  await keyPage.keySize.selectOption('128');
  await keyPage.keyProfileName.fill(profileName);   // from Excel
  await keyPage.description.fill(description);      // from Excel

  // Save
  await keyPage.saveButton.click();

  // Verify success
  await expect(keyPage.successMessage).toContainText('Key profile successfully created.');
  await keyPage.okButton.click();
}

//Issuer Public and Private key
export async function pairKey(page, { keyIndex, privateName, privateDesc, publicName, publicDesc }) {
  // Wait for popup after clicking Register
  const [page1] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: ' Register' }).click()
  ]);

  const keyPage = new KeyProfileManagementPage(page1);

  // Verify heading
  await expect(keyPage.registerHeading).toBeVisible();

  // Search and select company
  await keyPage.searchName.fill('MY_COm');
  await keyPage.searchButton.click();
  await keyPage.companyGrid.dblclick();

  // Fill Pair Key form
  await keyPage.keyTypeCode.selectOption('PAIRKEY');
  await keyPage.numberOnly.fill(keyIndex);
  await keyPage.keySize.selectOption('1408');
  await keyPage.keySize1.selectOption('1408');

  // Private Key
  await keyPage.privateKeyProfileName.fill(privateName);
  await keyPage.privateKeyDescription.fill(privateDesc);

  // Public Key
  await keyPage.publicKeyProfileName.fill(publicName);
  await keyPage.publicKeyDescription.fill(publicDesc);

  // Save
  await keyPage.saveButton.click();

  // Verify success
  await expect(keyPage.successMessage).toContainText('Key profile successfully created.');
  await keyPage.okButton.click();
}


//Set value function
export async function setValue(page, { companyName, profileName, keyValue }) {
  const keyPage = new KeyProfileManagementPage(page);

  // Search company
  await keyPage.companyName.fill(companyName);
  await keyPage.moreButton.click();
  await keyPage.keyProfileNm.fill(profileName);
  await keyPage.searchBtn.click();

  // Open popup
  const [page1] = await Promise.all([
    page.waitForEvent('popup'),
    keyPage.companyRow.getByRole('img').click()
  ]);

  const popup = new KeyProfileManagementPage(page1);
  await expect(popup.popupHeading).toBeVisible();

  // Set Key Value
  await popup.keyValueInput.fill(keyValue);
  await popup.saveBtn.click();

  await expect(popup.successMssg).toContainText('Key value successfully created.');
  await popup.okBtn.click();
  await popup.closeButton.click();

  await keyPage.searchClearButton.click();
  await page.goto('https://kms-qa.konasl.net/KeyProfile/search.do');
}


//SET PAIR KEY✅
export async function setPairValue(page, { companyName, profileName, PublicKey, KeyLength, PrivateKey}) {
  const keyPage = new KeyProfileManagementPage(page);

  // Search company
  await keyPage.companyName.fill(companyName);
  await keyPage.moreButton.click();
//   await keyPage.keyProfileName.fill(profileName);
  await keyPage.keyProfileNm.fill(profileName);
  await keyPage.searchBtn.click();

  // Open popup
  const [page1] = await Promise.all([
    page.waitForEvent('popup'),
    keyPage.imgRow.click()
  ]);

  const popup = new KeyProfileManagementPage(page1);
  await expect(popup.popupHeading).toBeVisible();

   // Fill data from Excel
    await popup.publicKeyValue.fill(PublicKey);
    await popup.publicKeyLength.fill(KeyLength);
    await popup.privateKeyValue.fill(PrivateKey);


  await popup.saveBtn.click();

  await expect(popup.successMssg).toContainText('Key value successfully created.');
  await popup.okBtn.click();
//   await popup.closeButton.click();

  await keyPage.searchClearButton.click();
  await page.goto('https://kms-qa.konasl.net/KeyProfile/search.do');
}
