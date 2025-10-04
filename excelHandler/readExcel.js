// common/readExcel.js
import * as XLSX from 'xlsx';

export function readExcelData(filePath, sheetName) {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet);  // Converts rows into array of objects
}

