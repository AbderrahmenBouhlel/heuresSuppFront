
export interface DownloadedFile {
  blob: Blob;
  filename: string;
  mimeType: string;
}



export enum ColumnType {
  STRING = 'string',
  INTEGER = 'integer',
  FLOAT = 'float',
  BOOLEAN = 'boolean',
  DATE = 'date'
}

export type ColumnTypeValue = `${ColumnType}`; // 'string' | 'integer' | 'float' | 'boolean' | 'date'


export interface ColumnMetadata {
  name: string;
  type: ColumnType | ColumnTypeValue;
  required: boolean;
  min: number | null;
  max: number | null;
  pattern?: string;
  dateFormat?: string;
  allowedValues?: any[];
  mustBeUniform?: boolean;
  mustBeUnique?: boolean;
}




export interface ExcelAdapterMetadata {
  columns: ColumnMetadata[];
  maxFileSize: number;
  allowedMimeTypes: string[];
}





export type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };




