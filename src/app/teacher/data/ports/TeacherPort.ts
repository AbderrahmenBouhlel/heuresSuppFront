import { TeacherYearData } from "../domain/TeacherYearData";
import { IReclamationDetails } from "../../../core/shared/models/reclamation.models";
import { OvertimeProcessSnapshot } from "../../../core/shared/models/overtimeProcess.models";


export interface TeacherPort {
    getTeacherAcademicYearData(academicYearId: string): Promise<TeacherYearData>;
    verifyTeacherOvertimeProcess(processId: string): Promise<OvertimeProcessSnapshot>;
    reclaimTeacherOvertimeProcess(processId: string ,reclamationPayload: IReclamationDetails): Promise<OvertimeProcessSnapshot>;
}