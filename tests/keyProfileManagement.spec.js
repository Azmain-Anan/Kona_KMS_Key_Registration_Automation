// tests/login.spec.js
import { test } from '@playwright/test';
import { login } from '../common/commonFunction.js';
import { sdKey,transportKey,appKey,pairKey,setValue,setPairValue} from '../common/keyFunction.js';
import { readExcelData } from '../excelHandler/readExcel.js';


test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1536, height: 704 });
});


test('Login and create multiple SD Keys from Excel', async ({ page }) => {
  // Step 1: Login
  await login(page);

  // Step 2: Read Excel data
  const data = readExcelData('./testData/KeyInfo.xlsx', 'SD Key');

  // Step 3: Loop through rows and create SD Keys
  for (const row of data) {
    await sdKey(page, {
      keyVersion: row.KeyVersion.toString(),
      keyIdentifier: row.KeyIdentifier.toString(),
      profileName: row.ProfileName,
      description: row.Description
    });
  }

  //Transport key
    // Read data
  const data1 = readExcelData('./testData/KeyInfo.xlsx', 'Transport Key');

  // Loop through each row
  for (const row of data1) {
    await transportKey(page, {
      keyIndex: row.KeyIndex,
      profileName: row.ProfileName,
      description: row.Description
    });
  }

  //Application Key
    // Step 2: Read Excel
  const data2 = readExcelData('./testData/KeyInfo.xlsx', 'Application Key');

  // Step 3: Loop through rows and register keys
  for (const row of data2) {
    await appKey(page, {
      profileName: row.ProfileName,
      description: row.Description
    });
  }

  //Issuer Public Key Private Key
  // Step 2: Read Excel
  const data3 = readExcelData('./testData/KeyInfo.xlsx', 'Pair Key');

 
  // Step 3: Register Pair Key with Excel values
  for (const row of data3) {
    await pairKey(page, {
      keyIndex: row.KeyIndex,
      privateName: row.PrivateName,
      privateDesc: row.PrivateDescription,
      publicName: row.PublicName,
      publicDesc: row.PublicDescription
   });
  }


  //Key value set
   // Step 2: Load data from Excel
  const data4 = readExcelData('./testData/KeyInfo.xlsx', 'Set Value');

  // Step 3: Loop through rows (14 rows = 14 keys)
  for (const row of data4) {
    const { ProfileName, KeyValue } = row;
    console.log(`Setting value for profile: ${ProfileName}`);

    await setValue(page, {
      companyName: 'MY_COM_01', // or take from Excel too if needed
      profileName: ProfileName,
      keyValue: KeyValue
    });
  }



  //PAIR KEY
    const data5 = readExcelData('./testData/KeyInfo.xlsx', 'Pair Value');

  // Step 3: Loop through rows 
  for (const row of data5) {
    const { ProfileName, PublicKey, KeyLength, PrivateKey } = row;
    console.log(`Setting value for profile: ${ProfileName}`);

    await setPairValue(page, {
      companyName: 'MY_COM_01', // or take from Excel too if needed
      profileName: ProfileName,
      PublicKey: PublicKey,
      KeyLength: KeyLength,
      PrivateKey: PrivateKey
    });
  }
});

