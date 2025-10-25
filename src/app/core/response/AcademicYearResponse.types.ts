

// {
//     "id": 36,
//     "code": "2025-2026",
//     "start_date": "2025-09-02T00:00:00.000000Z",
//     "end_date": "2026-06-14T00:00:00.000000Z",
//     "is_current": true
// },
import { ApiResponse } from "./ApiResponse.types";
import { AcademicYear } from "../shared/academicYears/models/models";


export type LastNAcademicYearsResponse = ApiResponse<AcademicYear[]>;