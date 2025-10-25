
export enum GradeEnum {
    MAITRE_DE_CONFERENCES = 'MAITRE_DE_CONFERENCES',
    PROFESSEUR = 'PROFESSEUR',
    ASSISTANT = 'ASSISTANT',
    MAITRE_ASSISTANT = 'MAITRE_ASSISTANT',
}


export type Grade = {
    id: string;
    label: GradeEnum;
    quotaHoursTd: string;
    overtimeRate: string;
}
