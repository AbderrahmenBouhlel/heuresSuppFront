



export interface ExcelFileValidationError {
    message: string;
    filePath: string;
    invalidType: string; // e.g., 'mime', 'extension', 'size',
    actual?: string;  // The actual value (e.g., 'text/html', '7MB', 'zip')
    expected?: string;   // Human-readable expectation (e.g., 'application/vnd.ms-excel or text/csv')
    suggestion: string;   // Short hint to fix
};


export class ExcelFileValidationException extends Error {
  constructor(public details: ExcelFileValidationError) {
    super(details.message);
    Object.setPrototypeOf(this, ExcelFileValidationException.prototype);
  }
}