import { DownloadedFile } from "../models/step2.models";
import { ExcelAdapterMetadata } from "../models/step2.models";


export interface StartNewYearPort {
    downloadTemplate(): Promise<DownloadedFile>;
    getExcelAdapterMetadata(): Promise<ExcelAdapterMetadata>
}