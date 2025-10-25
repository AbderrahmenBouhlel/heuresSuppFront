import { AcademicYear } from "../models/models";


export interface AcademicYearPort {
    getLastNAcademicYear(n: number): Promise<AcademicYear[]>;
    // you already have Session in your store; port updates it internally
}

//AdminTeacherPage