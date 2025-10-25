import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { AcademicYear } from '../../../shared/academicYears/models/models';
import { TeacherStore } from '../../../../teacher/data/uiStore/TeacherStore';
import { AcademicYearStore } from '../../../shared/academicYears/uiStore/AcademicYearStore';
import { AuthStore } from '../../../shared/auth/uiStore/AuthStore';
import { TeacherStoreInput } from '../../../../teacher/data/uiStore/TeacherStore';
import { TeacherFullProfile } from '../../../shared/models/Teacher.models';


@Injectable()
export class TeacherResolver implements Resolve<void>  {

  constructor(private router : Router , 
    private authStore : AuthStore,
    private teacherStore : TeacherStore , 
    private globalYearsStore :AcademicYearStore
  ) {}

  async resolve(route : ActivatedRouteSnapshot): Promise<void> {
    // always clear the store when entering the route
    this.teacherStore.clearStore();
    try{
      const globalYears : AcademicYear[] = this.globalYearsStore.years();
      if (!globalYears || globalYears.length === 0) {
        throw new Error('No academic years received from parent resolver.');
      }
      const teacherInfo: TeacherFullProfile|null = this.authStore.teacher();
      if (!teacherInfo) {
        throw new Error('No teacher info available in auth store.');
      }

      this.teacherStore.initStore({
        teacherData: teacherInfo,
        years: globalYears
      } as TeacherStoreInput);

      // Use parentData directly for teacher-specific logic
    }
    catch(err){

      this.router.navigate(['/error'], { 
        state: { 
          message: 'Failed to load . Please retry.' ,
          returnUrl: this.router.url // <-- original URL
        } 
      });
      throw err; // keep resolver contract clear
    }
  }
}