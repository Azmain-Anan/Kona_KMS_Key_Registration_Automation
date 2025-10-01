// pages/keyProfileManagement.js
export class KeyProfileManagementPage {
  constructor(page) {
    this.page = page;

    // Links
    this.registerLink = page.getByRole('link', { name: ' Register' });
    this.searchIcon = page.getByRole('link', { name: '' });
    this.saveButton = page.getByRole('link', { name: ' Save' });

    // Headings
    this.registerHeading = page.getByRole('heading', { name: 'Register Key Profile' });

    // Inputs
    this.searchNameInput = page.locator('#searchName');
    this.keyVersionInput = page.locator('#keyVersion');
    this.keyIdentifierInput = page.locator('#keyIdentifier');
    this.keySizeSelect = page.locator('#keySize');
    this.keyProfileNameInput = page.getByRole('row', { name: 'Profile ID' }).locator('#keyProfileName');
    this.descriptionInput = page.getByRole('row', { name: 'Profile Version 1.0.0' }).locator('#description');

    // Gridcell
    this.gridcellResult = page.getByRole('gridcell', { name: 'MY_COM_01' });

    // Success message and OK button
    this.successMessage = page.getByLabel('Success').getByRole('paragraph');
    this.okButton = page.getByRole('button', { name: 'OK' });
  }
}
