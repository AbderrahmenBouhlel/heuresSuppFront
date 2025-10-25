import {Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AnyNotification } from "../../core/shared/notifications/data/models/models";
import { TeacherFullProfile } from "../../core/shared/models/Teacher.models";

@Injectable({
    providedIn: "root"
})
export class AdminNavigationService {
    
    constructor(private router: Router) { 
    }

    // ----------------------------- generic navigation ------------------------
    async navigateTo(route: string) {
        await this.router.navigate([route]);
    }


    // ----------------------------- naviaget to teacher specific page ------------------------
    async goToTeacherSpecificPage(teacherId: string , academicYearId: string|null) {
        await this.router.navigate(['/admin/dashboard/teacher', teacherId], { queryParams: { yearId: academicYearId } });
    }

    async navigateFromNotification(userNotification: AnyNotification) {
        const notification = userNotification.notification;
        const { createdBy ,academicYearId} = notification;
        if (notification.type === 'RECLAMATION_SUBMITTED'){
            await this.router.navigate(['/admin/dashboard/teacher', createdBy], { queryParams: { yearId: academicYearId } });
        }
    }

    async goToTeacherSpecificPageWithTeacherInfo(teacherId : string , academicYearId: string|null, teacherData:TeacherFullProfile) {
        await this.router.navigate(['/admin/dashboard/teacher', teacherId], {
            queryParams: { yearId: academicYearId },
            state: { teacherInfo: teacherData }
        });
    }

    async goBack(){
        await this.router.navigate(['/admin']);
    }

    async goToDashboardHome(){
        await this.router.navigate(['/admin/dashboard/accueil']);
    }

    async goToParameterPage(){
        await this.router.navigate(['/admin/parameters']);
    }
    async goToStartNewAcademicYearPage(){
        await this.router.navigate(['/admin/nouvelle-annee-universitaire']);
    }


    async goToSameRouteWithParams(newParams: {[key:string]:any}){
        await this.router.navigate([], {
            queryParams: newParams,
            queryParamsHandling: 'merge', // This will keep existing query params and add/override the new ones
        });
    }



    // start new year page
    async goToStartNewYearStep1(){
        await this.router.navigate(['/admin/nouvelle-annee-universitaire/etape-1']);
    }
    async goToStartNewYearStep2(){
        await this.router.navigate(['/admin/nouvelle-annee-universitaire/etape-2']);
    }
    async goToStartNewYearStep3(){
        await this.router.navigate(['/admin/nouvelle-annee-universitaire/etape-3']);
    }
}