import { firstValueFrom } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { mapToApiError } from "../../../../../core/response/ApiResponse.types";
import { AdminPort } from "../ports/AdminPort";
import { TeacherYearSnapshot } from "../models/models";
import { GetActiveTeachersResponse } from "./responsesTypes";




@Injectable()
export class AdminAdapter implements AdminPort {
    readonly baseUrl = "http://127.0.0.1:8000/api/v1/admin"
    constructor(private http: HttpClient) {}

    public async getActiveTeachers(academicYearId: string): Promise<TeacherYearSnapshot[]> {
        try {
          const params = new HttpParams().set('academicYearID', academicYearId);
          const response = await firstValueFrom(
            this.http.get<GetActiveTeachersResponse>(
              `${this.baseUrl}/active-teachers-for-year`,
              { params }
            )
          );
          // Create an actual TeacherYearData object
          return response.data;
        } catch (error) {
          console.error(`Error fetching teacher academic year data:`, error);
          throw mapToApiError(error);
        }
    }



  

}