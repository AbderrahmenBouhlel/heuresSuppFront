import { Injectable, signal, Signal } from "@angular/core";
import { TeacherRoleEnum } from "../../../../../core/shared/models/Teacher.models";
import { AdminData } from "../../../../../core/shared/models/Admin.models";
import { computed } from "@angular/core";
import { InjectionToken ,EffectRef, Inject, effect,untracked } from "@angular/core";
import { AdminPort } from "../ports/AdminPort";
import { AcademicYearUiStore } from "../../../../../core/shared/academicYears/uiStore/AcademicYearUiStore";
import { TeacherYearSnapshot } from "../models/models";
import { LoadState } from "../../../../../core/shared/models/models";
import { DepartementEnum } from "../models/models";
import { GradeEnum } from "../../../../../core/shared/models/Grade.models";
import { ProcessStatusEnum } from "../../../../../core/shared/models/overtimeProcess.models";
import { AcademicYear } from "../../../../../core/shared/academicYears/models/models";
import { StoreRegistry } from "../../../../../core/shared/stores/StoreRegistry";
import { BaseResettableStore } from "../../../../../core/shared/stores/BaseResettableStore";

export const ADMIN_PORT= new InjectionToken<AdminPort>('ADMIN_PORT'); 

export interface AdminStoreInput {
    years: AcademicYear[];
    adminInfo: AdminData
}

// adminStore conforms to a global, reusable, resettable store contract
@Injectable({
  providedIn: 'root'
})
export class AdminDashBoardStore extends BaseResettableStore<AdminStoreInput>{
    teachers = signal<LoadState<TeacherYearSnapshot[]>>({status:'idle'});
    academicYearStore : AcademicYearUiStore ;


    readonly departmentList = signal<string[]>(Object.values(DepartementEnum));
    readonly rolesList = signal<string[]>(Object.values(TeacherRoleEnum));
    readonly gradesList = signal<string[]>(Object.values(GradeEnum));
    readonly processStatusList = signal<string[]>(Object.values(ProcessStatusEnum));

    searchQuery = signal<string>('');
    selectedDepartment = signal<DepartementEnum | null>(null);
    selectedRole = signal<TeacherRoleEnum | null>(null);
    selectedGrade = signal<GradeEnum | null>(null);
    selectedProcessStatus = signal<ProcessStatusEnum | null>(null);


    public yearChnageListner : EffectRef ;


   
    constructor(
        @Inject(ADMIN_PORT) private adminAdapter: AdminPort,
        private storeRegistry: StoreRegistry
    ) {
        super();
        this.storeRegistry.register(this);

        this.academicYearStore = new AcademicYearUiStore();

        this.yearChnageListner = effect(()=>{
            const id = this.academicYearStore.selectedId();
            if (!id){
                return
            }
            this.clearFilters();
            untracked(()=> this.loadOnce(id));
        });
    }

    /*----------------------------------- handle clear store / init store---------------------------------------*/
    public doInit(input: AdminStoreInput): void {
        let {years} = input;
        this.academicYearStore.initStore(years,[],null,true);
    }
    public doClear(): void {
        this.teachers.set({status:'idle'});
        this.academicYearStore.clearStore();
        this.clearFilters()
    }



    readonly filtredTeachersVM = computed<LoadState<TeacherYearSnapshot[]>>(() => {
        const t = this.teachers();
        if (t.status === 'loading') return { status: 'loading' };
        if (t.status === 'error') return { status: 'error', message: t.message };
        if (t.status === 'ready'){
            let filtered = t.data;
            const query = this.searchQuery().toLowerCase();
            if (query) {
                filtered = filtered.filter(teacher =>
                    teacher.user.name.toLowerCase().includes(query) ||
                    teacher.user.email.toLowerCase().includes(query)
                );
            }
            const dept = this.selectedDepartment();
            if (dept) {
                filtered = filtered.filter(teacher => teacher.profile.department === dept);
            }

            const role = this.selectedRole();
            if (role) {
                filtered = filtered.filter(teacher => teacher.profile.teacherRole === role);
            }

            const grade = this.selectedGrade();
            if (grade) {
                filtered = filtered.filter(teacher => {
                    return teacher.profile.teacherRole === "PERMANENT" && teacher.profile.currentGrade?.label === grade
                });
            }

            const status = this.selectedProcessStatus();
            if (status) {
                filtered = filtered.filter(teacher => teacher.overtimeProcess.currentStatus === status);
            }

            return { status: 'ready', data: filtered };
        };
        return { status: 'idle' }; // default case
    });


    public async loadOnce(yearId:string){
        try{
            this.teachers.set({status:'loading'});
            const teachers: TeacherYearSnapshot[] = await this.adminAdapter.getActiveTeachers(yearId);
            this.teachers.set({status:'ready',data:teachers});
        }
        catch(err){
            this.teachers.set({status:'error',message:'Error loading teachers'});
        }
    }



    // filetering actions
    public setSearchQuery(query: string) {
        this.searchQuery.set(query);
    }
    public selectProcessStatus(status : ProcessStatusEnum|null){
        this.selectedProcessStatus.set(status) ;
    }
    public selectDepartment(dep : DepartementEnum){
        this.selectedDepartment.set(dep) ;
    }
    public selectRole(role : TeacherRoleEnum|null){
        this.selectedRole.set(role) ;
    }
    public selectGrade(grade : GradeEnum|null){
        this.selectedGrade.set(grade) ;
    }

    
    public clearFilters(){
        this.searchQuery.set('');
        this.selectedDepartment.set(null);
        this.selectedRole.set(null);
        this.selectedGrade.set(null);
        this.selectedProcessStatus.set(null);
    }





     /*----------------------------------------------------------------------------------------- handle academic year  ------------------------------------------------------------------------------*/
    readonly years = computed<AcademicYear[]>(() => {
        return this.academicYearStore.years();
        
    });
            
    /**
     * Selects a year by object or by ID.
     */
    public async select(year: AcademicYear | null) {
        this.academicYearStore.select(year);
    }

    public async selectById(id: string|null) {
        this.academicYearStore.selectById(id);
    }
    setActiveYears(ids: string[]) {
        this.academicYearStore.setActiveYears(ids)
    }


    public getSelectedYear: Signal<AcademicYear | null> = computed(() => {
        return this.academicYearStore.getSelectedYear();
    });

    public getSelectedYearId: Signal<string | null> = computed(() => {
        return this.academicYearStore.selectedId();
    });
    
   
    getActiveYears = computed<string[]>(() => {
        return this.academicYearStore.getActiveYears()
    });

}