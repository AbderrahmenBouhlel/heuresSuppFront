
import { computed, Injectable, signal } from "@angular/core";
import { LoadState } from "../../../../../core/shared/models/models";
import { TeacherFullProfile } from "../../../../../core/shared/models/Teacher.models";
import { BaseResettableStore } from "../../../../../core/shared/stores/BaseResettableStore";

export interface TeacherInfoInput {
    teacherInfo: TeacherFullProfile;
}



@Injectable({
    providedIn:"root"
})
export class TeacherInfoStore extends BaseResettableStore<TeacherInfoInput> {
    private teacherInfo = signal<LoadState<TeacherFullProfile>>({status:"loading"});


    protected doInit(input : TeacherInfoInput): void { 
        let {teacherInfo} = input;
        this.teacherInfo.set({status:'ready', data: teacherInfo});      
    }
    protected doClear():void{
        this.teacherInfo.set({status:'loading'});
    }



    /*----------------------------------- teacher info related VMs-------------------------------------*/
    readonly teacherInfoVM = this.teacherInfo.asReadonly();


    public storeIsLoading = computed<boolean>(() => {
        return this.teacherInfo().status !== 'ready';
    });
}