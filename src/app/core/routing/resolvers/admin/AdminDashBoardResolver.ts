import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { AcademicYear } from '../../../shared/academicYears/models/models';
import { AcademicYearStore } from '../../../shared/academicYears/uiStore/AcademicYearStore';
import { AuthStore } from '../../../shared/auth/uiStore/AuthStore';
import { AdminDashBoardStore } from '../../../../admin/pages/MainAdminPage/data/uiStore/AdminDashBoardStore';
import { RouterStateSnapshot } from '@angular/router';
import { AdminData } from '../../../shared/models/Admin.models';



@Injectable()
export class AdminDashBoardResolver implements Resolve<void>  {

  constructor(private router : Router , 
    private authStore:AuthStore,
    private adminDashBoardStore : AdminDashBoardStore,
    private globalYearsStore :AcademicYearStore
  ) {}

  async resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<void> {
    try {
        const globalYears : AcademicYear[] = this.globalYearsStore.years();
        if (!globalYears || globalYears.length === 0) {
            throw new Error('No academic years received from parent resolver.');
        }
        const adminInfo :AdminData|null = this.authStore.admin();
        if (!adminInfo) {
            throw new Error('No admin info available in auth store.');
        }

        this.adminDashBoardStore.initStore({
            years: globalYears,
            adminInfo:adminInfo
        });
    } catch (err) {
        console.error('Error occurred while resolving admin route:', err);
        this.router.navigate(['/error'], { queryParams: { message: 'Failed to load admin data.' } });
    }
    
  }
}