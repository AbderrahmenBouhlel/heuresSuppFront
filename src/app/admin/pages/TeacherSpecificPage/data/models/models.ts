import { IReclamationData } from "../../../../../core/shared/models/reclamation.models";
import { TeachingLoadsSnapshot } from "../../../../../core/shared/models/teachingLoads.models";
import { OvertimeProcessSnapshot } from "../../../../../core/shared/models/overtimeProcess.models";



// for year data management

export interface ITeacherAnnualReport{
    reclamations: IReclamationData[];
    teachingLoads: TeachingLoadsSnapshot
    overtimeProcess :OvertimeProcessSnapshot
}




// for teacher historic

// 'academicYearId' => $this->academicYearId,
// 'academicYearCode' => $this->academicYearCode,
// 'tdMoyenne' => $this->tdMoyenne,
// 'tpMoyenne' => $this->tpMoyenne,
// 'cMoyenne' => $this->cMoyenne,
// 'TdEquiMoyenne' => $this->TdEquiMoyenne

export interface ITeacherHistory {
    academicYearID: string;
    academicYearCode:string;
    cMoyenne: number;
    tdMoyenne: number;
    tpMoyenne: number;
    TdEquiMoyenne :number;
    overtimeProcess: OvertimeProcessSnapshot
}




