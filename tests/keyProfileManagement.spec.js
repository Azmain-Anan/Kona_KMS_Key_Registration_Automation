// tests/login.spec.js
import { test } from '@playwright/test';
import { login } from '../common/commonFunction.js';
import { sdKey } from '../common/keyFunction.js';
import { readExcelData } from '../excelHandler/readExcel.js';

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
});

