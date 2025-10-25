import { firstValueFrom } from "rxjs";
import { TeacherPort } from "../ports/TeacherPort";

import { HttpClient } from "@angular/common/http";
import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { TeacherYearData } from "../domain/TeacherYearData";
import { GetTeacherAcademicYearDataResponse } from "../../../core/response/getTeacherAcademicYearDataResponse.types";
import { OvertimeProcessUpdateServeurResponse } from "../../../core/response/OvertimeProcessUpdateResponse.types";
import { IReclamationDetails } from "../../../core/shared/models/reclamation.models";
import { mapToApiError } from "../../../core/response/ApiResponse.types";
import { OvertimeProcessSnapshot } from "../../../core/shared/models/overtimeProcess.models";

@Injectable()
export class TeacherAdapter implements TeacherPort {
    constructor(private http: HttpClient) {}

    public async getTeacherAcademicYearData(academicYearId: string): Promise<TeacherYearData> {
        try {
          const params = new HttpParams().set('academicYearID', academicYearId);
          const response = await firstValueFrom(
            this.http.get<GetTeacherAcademicYearDataResponse>(
              'http://127.0.0.1:8000/api/v1/teacher/teacher-data-for-year',
              { params }
            )
          );
          // Create an actual TeacherYearData object
          const data = new TeacherYearData(
            response.data.teachingLoads,
            response.data.overtimeProcess, 
          );
      
          console.log('Fetched TeacherYearData:', data);
          return data;
        } catch (error) {
          console.error(`Error fetching teacher academic year data:`, error);
          throw mapToApiError(error);
        }
    }

    //verify-teacher-overtime-process
    public async verifyTeacherOvertimeProcess(processId: string): Promise< OvertimeProcessSnapshot> {
        try {
          const response = await firstValueFrom(
            this.http.post<OvertimeProcessUpdateServeurResponse>(
              'http://127.0.0.1:8000/api/v1/teacher/verify-teacher-overtime-process',
              { processId }
            )
          );
    
          console.log('Verify Teacher Overtime Process Response:', response.data);
          return response.data;
        } catch (error) {
          console.error('Error verifying teacher overtime process:', error);
          throw mapToApiError(error); // Re-throw the error to be handled by the caller
        }
    }


    public async reclaimTeacherOvertimeProcess(processId: string , reclamation :IReclamationDetails): Promise< OvertimeProcessSnapshot> {
      try {
        const response = await firstValueFrom(
          this.http.post<OvertimeProcessUpdateServeurResponse>(
            'http://127.0.0.1:8000/api/v1/teacher/reclaim-overtime-process',
            { 
              processId: processId.toString(), 
              details: reclamation
            } 
          )
        );
        return response.data;
      } catch (error) {
        console.error('Error verifying teacher overtime process:', error);
        throw mapToApiError(error); // Re-throw the error to be handled by the caller
      }
    }
  

}