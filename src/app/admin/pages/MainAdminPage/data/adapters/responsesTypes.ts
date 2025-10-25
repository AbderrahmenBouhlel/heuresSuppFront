import { TeacherYearSnapshot } from "../models/models";

export type GetActiveTeachersResponse = {
    message: string;
    data: TeacherYearSnapshot[] ;
}