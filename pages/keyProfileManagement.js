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



    //Transport Key 
    this.searchName = page.locator('#searchName');
    this.searchButton = page.getByRole('link', { name: '' });
    this.companyGrid = page.getByRole('gridcell', { name: 'MY_COM_01' });
    this.keyRoleCode = page.locator('#keyRoleCode');
    this.numberOnly = page.getByRole('textbox', { name: 'number only' });
    this.keySize = page.locator('#keySize');
    this.keyProfileName = page.getByRole('row', { name: 'Profile ID' }).locator('#keyProfileName');
    this.description = page.getByRole('row', { name: 'Profile Version 1.0.0' }).locator('#description');


    //Issuer Public and Private Key
    this.keyTypeCode = page.locator('#keyTypeCode');
    this.keySize1 = page.locator('select[name="keySize1"]');
    this.privateKeyProfileName = page.getByRole('cell', { name: ' Private Key Profile Profile' }).locator('#keyProfileName');
    this.privateKeyDescription = page.getByRole('cell', { name: ' Private Key Profile Profile' }).locator('#description');
    this.publicKeyProfileName = page.locator('#keyProfileName1');
    this.publicKeyDescription = page.locator('#description1');


    //Set Value locators
        // Search form
    this.companyName = page.locator('#companyName');
    this.moreButton = page.getByText('More');
    this.keyProfileNm = page.locator('#keyProfileName');
    this.searchBtn = page.getByRole('link', { name: ' Search' });
    this.searchClearButton = page.getByRole('link', { name: ' Search Clear' });

    // Grid
    this.companyRow = page.getByRole('row', { name: 'MY_COM_01 2050111009' });
    

    // Popup
    this.popupHeading = page.getByRole('heading', { name: 'Set Key Value' });
    this.keyValueInput = page.locator('#thalesKeyValue');
    this.saveBtn = page.getByRole('link', { name: ' Save' });
    this.successMssg = page.getByLabel('Success').getByRole('paragraph');
    this.okBtn = page.getByRole('button', { name: 'OK' });
    this.closeButton = page.getByRole('link', { name: ' Close' });


    //SET PAIR VALUE
    this.publicKeyValue = page.getByRole('textbox', { name: 'HSM returned public key value' });
    this.publicKeyLength = page.getByRole('textbox', { name: 'HSM returned key length e.g.' });
    this.privateKeyValue = page.getByRole('textbox', { name: 'HSM returned private key value' });
    this.imgRow = page.getByRole('row', { name: 'MY_COM_01 2050111009' }).locator('img');
    
  }
}
