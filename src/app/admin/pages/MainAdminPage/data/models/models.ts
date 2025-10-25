import { TeacherFullProfile } from "../../../../../core/shared/models/Teacher.models";
import { OvertimeProcessSnapshot } from "../../../../../core/shared/models/overtimeProcess.models";



export type TeacherYearSnapshot = TeacherFullProfile & {
    overtimeProcess: OvertimeProcessSnapshot;
}


//'Informatique', 'Énergétique', 'Génie électronique', 'Génie mécanique'
export enum DepartementEnum {
    INFORMATIQUE = 'Informatique',
    ENERGETIQUE = 'Énergétique',
    GENIE_ELECTRONIQUE = 'Génie électronique',
    GENIE_MECANIQUE = 'Génie mécanique'
}


/*
        {
            "name": "Amira Fakhfakh",
            "email": "amira.fakhfakh@example.com",
            "avatar_url": null,
            "teacherId": 5,
            "teacherRole": "PERMANENT",
            "department": "Informatique",
            "currentGrade": {
                "id": 3,
                "label": "MAITRE_DE_CONFERENCES",
                "quota_hours_td": "8.00",
                "overtime_rate": "456.000"
            },
            "overtimeProcess": {
                "currentState": "NON_SOUMIS",
                "id": 22
            },
            "teachingLoads": {
                "sem1": {
                    "sommeTDEquiv": 0,
                    "semesterId": 23
                },
                "sem2": {
                    "sommeTDEquiv": 0,
                    "semesterId": 24
                },
                "annuel": {
                    "sommeTDEquiv": 0,
                    "semesterId": null
                }
            },
            "user_id": 10
    },
*/


    