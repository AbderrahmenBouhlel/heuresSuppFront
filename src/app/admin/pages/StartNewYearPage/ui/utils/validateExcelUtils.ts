import { TableData } from "./readCsvUtils";
import { getColumnByName } from "./readCsvUtils";
import { ExcelAdapterMetadata , ColumnMetadata } from "../../data/models/step2.models";
import { ColumnValidator } from "./validator/ColumnValidator";
import { StructureValidationException } from "./errors/StructureValidationException";
import { ExcelFileValidationException } from "./errors/ExcelFileValidationException";


export type ReadExcelException = ExcelFileValidationException | StructureValidationException;


/**
 * @throws ExcelFileValidationException if validation fails
 */
export function validateExcelFileMetaData(maxSize: number, allowedTypes: string[], file: File): void {
    if (file.size > maxSize) {
        throw new ExcelFileValidationException({
            message: `File size exceeds the maximum allowed size.`,
            filePath: file.name,
            invalidType: 'size',
            actual: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
            expected: `<= ${(maxSize / (1024 * 1024)).toFixed(2)} MB`,
            suggestion: 'Upload a smaller file.',
        });
    }
    if (!allowedTypes.includes(file.type)) {
        throw new ExcelFileValidationException({
            message: `File type is not allowed.`,
            filePath: file.name,
            invalidType: 'mime',
            actual: file.type,
            expected: allowedTypes.join(' or '),
            suggestion: 'Upload a file of the correct type.',
        });
    }
}


/**
 * @throws StructureValidationException if validation fails
 */
export function validateExcelHeader(header: string[], sheetColsStructure: ColumnMetadata[]): void {
  const structureColumns = sheetColsStructure.map(col => col.name);

  const requiredColumns = sheetColsStructure
    .filter(col => col.required)
    .map(col => col.name);

  const missingColumns = requiredColumns.filter(col => !header.includes(col));
  const extraColumns = header.filter(col => !structureColumns.includes(col));
  const duplicateColumns = header.filter((col, index, arr) => arr.indexOf(col) !== index);

  // --- 🟥 Missing required columns ---
  if (missingColumns.length > 0) {
    throw new StructureValidationException({
      message: `Missing required columns: ${missingColumns.join(', ')}.`,
      columnName: missingColumns[0],
      invalidValue: missingColumns,
      rowIndex: undefined,
      reason: 'Some required columns are not found in the Excel header.',
      expected: `Required columns: ${requiredColumns.join(', ')}`,
      suggestion: 'Ensure all mandatory columns are present and spelled correctly.'
    });
  }

  // --- 🟧 Extra (unknown) columns ---
  if (extraColumns.length > 0) {
    throw new StructureValidationException({
      message: `Unexpected columns found: ${extraColumns.join(', ')}.`,
      columnName: extraColumns[0],
      invalidValue: extraColumns,
      rowIndex: undefined,
      reason: 'Header contains columns not defined in the expected structure.',
      expected: `Allowed columns: ${structureColumns.join(', ')}`,
      suggestion: 'Remove extra columns or verify the Excel template version.'
    });
  }

  // --- 🟨 Duplicate columns ---
  if (duplicateColumns.length > 0) {
    throw new StructureValidationException({
      message: `Duplicate columns detected: ${[...new Set(duplicateColumns)].join(', ')}.`,
      columnName: duplicateColumns[0],
      invalidValue: duplicateColumns,
      rowIndex: undefined,
      reason: 'Each column name must be unique in the Excel header.',
      expected: 'Each column should appear only once.',
      suggestion: 'Rename or remove duplicate column headers.'
    });
  }
}


/**
 * @throws StructureValidationException if validation of the culmn fails : it fails on the first error (invalid value) encountered
 */
export function validateExcelColumn(columnData: any[], columnMeta: ColumnMetadata): void {
    const validator = new ColumnValidator(columnMeta);

    validator.validateColumn(columnData)
}


/**
 * 
 * @param tableData 
 * @param metadata 
 * @throws StructureValidationException if validation of the structure fails
 * it fails of the header of the table is not valid 
 * it fails on the first error (invalid value inside a column) encountered
 */
export function validateExcelStructure(tableData: TableData, metadata: ExcelAdapterMetadata): void {
    // if no structure is defined then table data is considered valid
    if (metadata.columns.length === 0) {
        return; // No structure to validate against
    }
    const { headers } = tableData;

    // step1 : header validation (already covers missing , extra and duplicate columns)
    // validateExcelHeader garantees that each column in the table has a corresponding column metadata object ins
    validateExcelHeader(headers, metadata.columns);
    // validate each column
    for (const colName of tableData.headers) {
        const colMeta = metadata.columns.find(col => col.name === colName);
        if (!colMeta) {
            // This should never happen, but we handle it safely
            throw new StructureValidationException({
                message: `Internal error: metadata not found for column "${colName}"`,
                columnName: colName,
                reason: 'Header validated but metadata lookup failed.'
            });
        }

      const colValues = tableData.rows.map(row => row[colName] ?? null);
      validateExcelColumn(colValues, colMeta);
    }
}




export function toRegExpString(pattern: string): string {
  if (!pattern) return ".*"; // match anything if empty

  // Remove starting and ending slash if they exist
  if (pattern.startsWith('/') && pattern.endsWith('/')) {
    pattern = pattern.slice(1, -1);
  }

  return pattern;
}