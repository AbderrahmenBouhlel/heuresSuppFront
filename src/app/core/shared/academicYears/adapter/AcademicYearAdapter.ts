

import { AcademicYear } from "../models/models";
import { LastNAcademicYearsResponse } from "../../../response/AcademicYearResponse.types";
import {HttpClient , HttpParams } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import { Injectable } from "@angular/core";
import { mapToApiError } from "../../../response/ApiResponse.types";



@Injectable({ providedIn: 'root' } )
export class AcademicYearAdapter {
    constructor(private http: HttpClient) {}
    lastNAcademicYearUrl :string = "http://127.0.0.1:8000/api/v1/shared/academic-years/last-academic-years/";

    public async getLastNAcademicYear(n: number): Promise<AcademicYear[]> {
        try {
            const params = new HttpParams().set('n', n.toString());
            const response = await firstValueFrom(
                this.http.get<LastNAcademicYearsResponse>(
                    this.lastNAcademicYearUrl,
                    { params } // <-- pass params here
                )
            );
            const data = response.data as AcademicYear[];
            return data;
        } catch (error) {
            console.error(`Error fetching last ${n} academic years:`, error);
            throw mapToApiError(error); // Re-throw the error to be handled by the caller
        }
    }
}