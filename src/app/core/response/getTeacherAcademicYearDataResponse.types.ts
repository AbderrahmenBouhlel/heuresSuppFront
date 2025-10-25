
import { TeachingLoadsSnapshot } from "../shared/models/teachingLoads.models";
import { OvertimeProcessSnapshot } from "../shared/models/overtimeProcess.models";



export interface GetTeacherAcademicYearDataResponse {
    message: string;
    data: {
        teachingLoads: TeachingLoadsSnapshot;
        overtimeProcess: OvertimeProcessSnapshot;
    };
}
