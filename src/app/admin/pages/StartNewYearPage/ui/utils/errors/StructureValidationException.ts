




export interface StructureValidationError {
  message: string;
  columnName: string;
  invalidValue?: any;
  rowIndex?: number | null;
  reason: string;
  expected?: string;
  suggestion?: string;
}

export class StructureValidationException extends Error {
  constructor(public details: StructureValidationError) {
    super(details.message);
    Object.setPrototypeOf(this, StructureValidationException.prototype);
  }
}