import { ITeacherAnnualReport} from "../models/models";
import { TeacherFullProfile } from "../../../../../core/shared/models/Teacher.models";
import { ITeacherHistory } from "../models/models";
import { TeachingLoadChangeVO } from "../../../../../core/shared/models/teachingLoads.models";
import { NotifRejectWith,NotifRejectWithout, ReclAcceptance, ReclRejectWith, ReclRejectWithout  } from "../../../../../core/shared/models/reclamation.models";

export interface TSpecifiquePort {
    /**
     * Fetches all year-specific data for the teacher from the backend.
     * This is the initial entry point for the page.
     */
    getTeacherAnnuelReport( teacherId:string,academicYearId : string): Promise<ITeacherAnnualReport>;


    getTeacherInfo(userId: string): Promise<TeacherFullProfile>;



    /**
     * Notifies the backend to update a reclamation's status.
     */
    acceptReclamation(reclamationId: string , changesToApply: TeachingLoadChangeVO[] ,reclamationMessage:ReclAcceptance , notificationMessage:string): Promise<void>;


    rejectReclamation(reclamationId: string, reclmationMessage: ReclRejectWith | ReclRejectWithout , notificationMessage: NotifRejectWith | NotifRejectWithout): Promise<void>;


    getTeacherHistory(teacherId: string): Promise<ITeacherHistory[]>;

}