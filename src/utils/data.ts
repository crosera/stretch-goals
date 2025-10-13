import * as XLSX from 'xlsx';
import { Stretch } from '@/types/stretch';

const SHEET_ID = '1ERVPfDrGKrR_hxvXQHNQ4A3xhBIAllli7e8u7_1bfc4';
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv`;

export async function loadLocalExcelData(): Promise<Stretch[]> {
  const response = await fetch('/files/Test exercises.xlsx');
  const arrayBuffer = await response.arrayBuffer();
  const data = new Uint8Array(arrayBuffer);
  
  const workbook = XLSX.read(data, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json<Stretch>(worksheet);
}

export async function loadGoogleSheetData(): Promise<Stretch[]> {
  const response = await fetch(SHEET_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch Google Sheet data');
  }
  
  const csvText = await response.text();
  const workbook = XLSX.read(csvText, { type: 'string' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json<Stretch>(worksheet);
}