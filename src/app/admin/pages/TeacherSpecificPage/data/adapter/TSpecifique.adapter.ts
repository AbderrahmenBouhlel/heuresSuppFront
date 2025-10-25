import { TSpecifiquePort } from "../port/tspecifique.port";
import { TeacherFullProfile } from "../../../../../core/shared/models/Teacher.models";
import { Injectable } from "@angular/core";
import { ITeacherAnnualReport, ITeacherHistory } from "../models/models";

import { TeachingLoadChangeVO } from "../../../../../core/shared/models/teachingLoads.models";
import { ReclAcceptance } from "../../../../../core/shared/models/reclamation.models";

import { HttpClient } from "@angular/common/http";
import { HttpParams } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import { ApiResponse, mapToApiError } from "../../../../../core/response/ApiResponse.types";


@Injectable({
    "providedIn": "root"
})
export class TSpecifiqueAdapter implements TSpecifiquePort {
    readonly baseUrl = "http://127.0.0.1:8000/api/v1/admin"

    constructor(private http: HttpClient) {}


    public async getTeacherInfo(userId: string): Promise<TeacherFullProfile> {
      try {
        const params = new HttpParams().set('userID', userId);
        const response = await firstValueFrom(
          this.http.get<ApiResponse<TeacherFullProfile>>(
            `${this.baseUrl}/teacher-full-profile`,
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



    public async getTeacherHistory(teacherId: string): Promise<ITeacherHistory[]> {
      try {
          const params = new HttpParams().set('teacherID', teacherId);
          const response = await firstValueFrom(
            this.http.get<ApiResponse<ITeacherHistory[]>>(
              `${this.baseUrl}/teacher-history`,
              { params }
            )
          );
          // Create an actual TeacherYearData object
          console.log(response.data);
          return response.data;
      } catch (error) {
        console.error(`Error fetching teacher academic year data:`, error);
        throw mapToApiError(error);
      }
    }

    
    
    public async getTeacherAnnuelReport(teacherId: string , academicYearId : string): Promise<ITeacherAnnualReport> {
      try {
        const params = new HttpParams().set('academicYearID', academicYearId).set('teacherID', teacherId);

        const response = await firstValueFrom(
          this.http.get<ApiResponse<ITeacherAnnualReport>>(
            `${this.baseUrl}/teacher-annual-report`,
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



    /**
     * Simulates an API call to accept a reclamation.
     */
    public async acceptReclamation(reclamationID: string , changesToApply: TeachingLoadChangeVO[] ,reclamationMessage:ReclAcceptance , notificationMessage:string): Promise<void> {
        try {
          const body = {
            reclamationID,
            changes: changesToApply,
            reclamationMessage,
            notificationMessage
          };
          await firstValueFrom(
            this.http.post<ApiResponse<void>>(
              `${this.baseUrl}/accept-reclamation`,
              body
            )
          );
        } catch (error) {
          console.error(`Error accepting reclamation:`, error);
          throw mapToApiError(error);
        }
    }

    
    /**
     * Simulates an API call to reject a reclamation.
     */
    public async rejectReclamation(reclamationID: string,reclamationMessage: string,notificationMessage: string): Promise<void> {
      try {
        const body = {
          reclamationID,
          reclamationMessage,
          notificationMessage
        };
        await firstValueFrom(
          this.http.post<ApiResponse<void>>(
            `${this.baseUrl}/reject-reclamation`,
            body
          )
        );
      } catch (error) {
        console.error(`Error rejecting reclamation:`, error);
        throw mapToApiError(error);
      }
    }
    

}