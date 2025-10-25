import { Injectable } from '@angular/core';
import { Resolve, Router } from '@angular/router';
import { AcademicYearPort } from '../../shared/academicYears/port/AcademicYearPort';
import { AcademicYear } from '../../shared/academicYears/models/models';
import { Inject } from '@angular/core';
import { ACADEMIC_YEAR_PORT } from '../../shared/academicYears/uiStore/AcademicYearStore';
import { AcademicYearStore } from '../../shared/academicYears/uiStore/AcademicYearStore';


@Injectable()
export class AcademicYearResolver implements Resolve<AcademicYear[]>  {

  constructor(@Inject(ACADEMIC_YEAR_PORT) private adapter: AcademicYearPort ,
    private globalAcademicYearStore: AcademicYearStore,
    private router : Router) {}

  async resolve(): Promise<AcademicYear[]> {
    try{
      let academicYearArray:AcademicYear[] = await this.adapter.getLastNAcademicYear(4);
      this.globalAcademicYearStore.initialize(academicYearArray);
      return academicYearArray ;
    }
    catch(err){
      this.router.navigate(['/error'], { 
        state: { 
          message: 'Failed to load Academic Years. Please retry.' ,
          returnUrl: this.router.url // <-- original URL
        } 
      });
      throw err; // keep resolver contract clear
    }
  }
}