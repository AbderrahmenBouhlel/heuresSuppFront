
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';

import { Inject } from '@angular/core';
import { TEACHER_SPECIFIC_PORT, TSpecifiqueStore } from '../../../../admin/pages/TeacherSpecificPage/data/store/TSpecifiqueStore';
import { TSpecifiquePort } from '../../../../admin/pages/TeacherSpecificPage/data/port/tspecifique.port';
import { TeacherFullProfile } from '../../../shared/models/Teacher.models';
import { AcademicYear } from '../../../shared/academicYears/models/models';
import { AcademicYearStore } from '../../../shared/academicYears/uiStore/AcademicYearStore';

@Injectable()
export class AdminTeacherResolver implements Resolve<void>  {

  constructor(
    @Inject(TEACHER_SPECIFIC_PORT) private adapter: TSpecifiquePort,
    private tspecifiqueStore:TSpecifiqueStore,
    private globalYearsStore: AcademicYearStore,
    private router : Router) {}

  async resolve(route: ActivatedRouteSnapshot): Promise<void> {
    const yearId = route.queryParamMap.get('yearId');
    const userId = route.paramMap.get('id');
    

    if (!userId) {
      this.navigateToError('User ID is required');
      throw new Error('User ID is required');
    }

    const globalYears: AcademicYear[] = this.globalYearsStore.years();
    if (!globalYears?.length) {
      this.navigateToError('No academic years available');
      throw new Error('No academic years available');
    }

    // check if the request contains teachInfo in the naviagation state then use it directly
    const nav = this.router.getCurrentNavigation();
    const teacherInfoFromState = nav?.extras?.state?.['teacherInfo'] as TeacherFullProfile | undefined;

    if (teacherInfoFromState) {
      this.initializeStore(globalYears, teacherInfoFromState, yearId);
      return;
    }

    // Fetch teacher info from backend if not available in state
    this.adapter.getTeacherInfo(userId)
    .then(info =>{
      const teacherInfo: TeacherFullProfile = info;
      this.initializeStore(globalYears, teacherInfo, yearId);
      return
    })
    .catch(err => {
      this.navigateToError(err.message);
      throw new Error('Failed to load teacher information');
    });

  }



  private navigateToError(message: string): void {
    this.router.navigate(['/error'], { 
      state: { 
        message: message,
        returnUrl: this.router.url // <-- original URL
      } 
    });
  }

  private initializeStore(years: AcademicYear[], teacherInfo: TeacherFullProfile, yearId: string | null): void {
    try {
      this.tspecifiqueStore.initStore({ 
        years,
        teacherInfo,
        defaultYearId: yearId
      });
    } catch (error : any) {
      throw new Error(error.message);
    }
  }

}


