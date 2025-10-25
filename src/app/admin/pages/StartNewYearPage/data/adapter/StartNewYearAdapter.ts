import { HttpClient } from "@angular/common/http";
import { StartNewYearPort } from "../port/StartNewYearPort";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";

import { ExcelAdapterMetadata, DownloadedFile } from "../models/step2.models";
import { mapToApiError } from "../../../../../core/response/ApiResponse.types";
import { ColumnType } from "../models/step2.models";
import { GetExcelAdapterMetadataResponse } from "./responsesTypes";



@Injectable()
export class StartNewYearAdapter implements StartNewYearPort {
    readonly baseUrl = "http://127.0.0.1:8000/api/v1/admin"


    constructor(private http : HttpClient) {}


    /**
     * 
     * @returns Promise<DownloadedFile>
     * @throws Error if the download fails
     * this downloads the template file from the backend
     */
    public async downloadTemplate(): Promise<DownloadedFile> {
        try {
            const response = await firstValueFrom(
                this.http.get(`${this.baseUrl}/download-assignment-template`, { responseType: 'blob', observe: 'response' })
            );

            if (!response.body) throw new Error("No file received");

            // Extract filename from Content-Disposition header
            let filename = 'template.xlsx';
            const contentDisposition = response.headers.get('Content-Disposition');
            if (contentDisposition) {
                const match = contentDisposition.match(/filename="?(.+)"?/);
                if (match) filename = match[1];
            }

            const mimeType = response.body.type; // Blob type

            return {
                filename,
                blob: response.body,
                mimeType
            } as DownloadedFile;

        } catch (error) {
            throw mapToApiError(error);
        }
    }



    // get-excel-validation-rules

    public async getExcelAdapterMetadata(): Promise<ExcelAdapterMetadata> {
      try {
          const response = await firstValueFrom(
            this.http.get<GetExcelAdapterMetadataResponse>(
              `${this.baseUrl}/get-excel-validation-rules`,
        )
          );
          // Create an actual TeacherYearData object
          console.log('Received adapter metadata from API:', response.data);
          return response.data;
        } catch (error) {
          console.error(`Error fetching teacher academic year data:`, error);
          throw mapToApiError(error);
        }
    }
}