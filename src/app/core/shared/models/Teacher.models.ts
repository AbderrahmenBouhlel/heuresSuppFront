import { Grade } from "./Grade.models";
import { User } from "./models";

export enum TeacherRoleEnum {
    PERMANENT = 'PERMANENT',
    CONTRACTUEL = 'CONTRACTUEL',
    VACATAIRE = 'VACATAIRE'
}



export type TeacherActiveProfile = { 
    kind: 'teacher'; 
    teacherId: string; 
    teacherRole: TeacherRoleEnum; 
    department?: string  ;
    active: boolean;
    currentGrade?: Grade;
    activeYears?: string[];
}



// "user": {
//             "id": 8,
//             "name": "Salma Ben Ali",
//             "email": "salma.benali@example.com",
//             "role": "TEACHER",
//             "avatar_url": null,
//             "last_login_at": "2025-08-15 06:44:54"
//         },
//         "profile": {
//             "kind": "teacher",
//             "teacherId": 3,
//             "teacherRole": "PERMANENT",
//             "department": "Mécanique",
//             "active": true,
//             "currentGrade": {
//                 "id": 2,
//                 "label": "MAITRE_ASSISTANT",
//                 "quota_hours_td": "9.00",
//                 "overtime_rate": "408.000"
//             }
//         },
//     }




    

    
export type TeacherFullProfile = {
    user: User;
    profile:TeacherActiveProfile;
}

