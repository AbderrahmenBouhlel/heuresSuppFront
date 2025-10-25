import { TeacherYearSnapshot } from "../models/models"

export interface AdminPort {
    getActiveTeachers(yearID:string) :Promise<TeacherYearSnapshot[]> 


}