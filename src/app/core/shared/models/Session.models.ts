import { ActiveProfile , User } from "./models";


export type SessionStatus = 'unauthenticated' | 'authenticated';

// {
// status: 'authenticated',
// "user": {
//             "id": 8,
//             "name": "Salma Ben Ali",
//             "email": "salma.benali@example.com",
//             "role": "TEACHER",
//             "avatar_url": null,
//             "last_login_at": "2025-08-15 06:44:54"
//         },
//         "activeProfile": {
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
//         "token": "5|0M0B5fmkTKgoswWYuXak7TNeTbYqKdqNaTy7p1em61aafb2e"
//     }



export interface Session {
    status: SessionStatus;
    user?: User;
    // if you use bearer tokens on the client (not recommended for refresh):
    activeProfile?: ActiveProfile; // keep in memory only
    token?: string;   // keep in memory only
}

