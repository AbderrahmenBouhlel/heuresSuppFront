
import * as Xlsx from 'xlsx';
import { validateExcelStructure , validateExcelFileMetaData } from './validateExcelUtils';
import { ExcelAdapterMetadata } from '../../data/models/step2.models';
import { Result } from '../../data/models/step2.models';
import { StructureValidationException } from './errors/StructureValidationException';
import { ExcelFileValidationException } from './errors/ExcelFileValidationException';
import { ReadExcelException} from './validateExcelUtils';
import { validationResult } from '../../data/models/models';
import { tr } from 'date-fns/locale';

export interface TableData {
  headers: string[];             // column names
  rows: Array<Record<string, any>>; // each row is an object: { headerName: value }
}

async function readExcelFileAsArray(file: File, maxRowsToShow: number): Promise<Result<TableData, ExcelFileValidationException>> {
  try {
    const data = await file.arrayBuffer();
    const workbook = Xlsx.read(data, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const workSheet = workbook.Sheets[firstSheetName];
    const jsonData = Xlsx.utils.sheet_to_json(workSheet, { defval: '', header: 1 }) as any[][];

    if (jsonData.length === 0) {
      return {
        ok: false,
        error: new ExcelFileValidationException({ message: 'No data found in the Excel file', filePath: file.name, invalidType: 'empty', suggestion: 'Re-upload file', actual: '', expected: 'Non-empty file' })
      };
    }

    const headers = jsonData[0] as string[];
    const rows = jsonData.slice(1, maxRowsToShow + 1).map((row) => {
      const rowObj: Record<string, any> = {};
      row.forEach((v, i) => {
        const h = headers[i] || `Column${i + 1}`;
        rowObj[h] = v ?? '';
      });
      return rowObj;
    });

    return { ok: true, value: { headers, rows } };
  } catch (err) {
    return {
      ok: false,
      error: new ExcelFileValidationException({
        message: `Unexpected error reading Excel file: ${err}`,
        filePath: file.name,
        invalidType: 'read',
        suggestion: 'Try re-uploading the file.',
        actual: err?.toString() || 'Unknown',
        expected: 'Readable Excel file'
      })
    };
  }
}


// retrun undefined if the column does not exist
export function getColumnByName(name:string, tableData:TableData): any[] | undefined {
    const colIndex = tableData.headers.indexOf(name);
    if (colIndex === -1) {
        return undefined;
    };
    return tableData.rows.map(row => row[name]);
}


export async function validateAndReadExcelFile(
    file:File , 
    excelMetaData:ExcelAdapterMetadata , 
    maxRowsToShow:number = 5
) :Promise<Result<TableData, ReadExcelException>> {
    
    try {
        validateExcelFileMetaData(excelMetaData.maxFileSize, excelMetaData.allowedMimeTypes, file); // can throw ExcelFileValidationException
        const tableDataReadingResult= await readExcelFileAsArray(file, maxRowsToShow);
        if (!tableDataReadingResult.ok){
            return { ok: false, error: tableDataReadingResult.error as ExcelFileValidationException};
        }

        // if excelMeta has no structure defined then this will skip structure validation and consider the table data valid
        validateExcelStructure(tableDataReadingResult.value, excelMetaData); // can throw StructureValidationException
        return { ok: true, value: tableDataReadingResult.value};
    } catch (error) {
        if (error instanceof ExcelFileValidationException || error instanceof StructureValidationException){
            return { ok: false, error };
        }
        else {
            return {
                ok: false, 
                error: new ExcelFileValidationException({
                    message: `Unexpected error: ${error}`,
                    filePath: file.name,
                    invalidType: 'unknown',
                    suggestion: 'Try re-uploading the file.',
                    actual: error?.toString() || 'Unknown error',
                    expected: 'No error'
                })
            }
        }

    }
}



// type validationResult = {
//     valid: boolean;
//     error?: string[] | undefined;
// }

export async function validateExcelFile(file:File , excelMetaData:ExcelAdapterMetadata) : Promise<validationResult> {
    try {
      validateExcelFileMetaData(excelMetaData.maxFileSize, excelMetaData.allowedMimeTypes, file); // can throw ExcelFileValidationException
      const tableDataReadingResult= await readExcelFileAsArray(file, 5);
      if (!tableDataReadingResult.ok){
          return { valid: false, error: [tableDataReadingResult.error.message]};
      }
      validateExcelStructure(tableDataReadingResult.value, excelMetaData); // can throw StructureValidationException
      return { valid: true };
    } catch (error) {
      if (error instanceof ExcelFileValidationException || error instanceof StructureValidationException){
          return { valid: false, error: [error.message]};
      }
      else {
          return { valid: false, error: [`Unexpected error: ${error}`]};
      }
    }
}


