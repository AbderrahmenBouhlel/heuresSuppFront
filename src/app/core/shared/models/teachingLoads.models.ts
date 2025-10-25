
export type CoursesTypes = "C" | "TD" | "TP";
export type SemCode = "sem1" | "sem2";


export type CourseLoad = {
    assigned: number;
    id: string;
}


export type AnnuelLoad = {
    C: {
        assigned: number;
    };
    TD: {
        assigned: number;
    };
    TP: {
        assigned: number;
    };
    sommeTDEquiv: number;
};

export type SemLoad = {
    C: CourseLoad;
    TD: CourseLoad;
    TP: CourseLoad;
    sommeTDEquiv: number;
    semesterId: string ; // optional, as it may not always be present
}

export type TeachingLoadsSnapshot = {
    sem1: SemLoad;
    sem2: SemLoad;
    annuel: AnnuelLoad;
};

export const C_COEFFICIENT = 4 / 3;
export const TP_COEFFICIENT = 2 / 3;




export type LightSemLoad = {
    C: number,
    TD: number,
    TP: number
}

export type LightTeachingLoadsSnapshot = {
    sem1: LightSemLoad,
    sem2: LightSemLoad,
}



export interface TeachingLoadChange {
  semester: SemCode;
  courseType: CoursesTypes;
  oldValue: number;
  newValue: number;
  loadId: string; // optional, to track which specific course was changed
}


export interface TeachingLoadChangeVO {
    newValue: number;
    loadId: string; // optional, to track which specific course was changed
}








// annual
// : 
// C
// : 
// {assigned: 3, courseType: 'C'}
// TD
// : 
// {assigned: 3, courseType: 'TD'}
// TP
// : 
// {assigned: 3, courseType: 'TP'}
// [[Prototype]]
// : 
// Object
// sem1
// : 
// C
// : 
// {assigned: 6, id: '139', courseType: 'COUR'}
// TD
// : 
// {assigned: 2, id: '140', courseType: 'TD'}
// TP
// : 
// {assigned: 0, id: '141', courseType: 'TP'}
// semesterId
// : 
// "23"
// sommeTDEquiv
// : 
// 11
// [[Prototype]]
// : 
// Object
// sem2
// : 
// C
// : 
// {assigned: 0, id: '142', courseType: 'COUR'}
// TD
// : 
// {assigned: 4, id: '143', courseType: 'TD'}
// TP
// : 
// {assigned: 6, id: '144', courseType: 'TP'}
// semesterId
// : 
// "24"
// sommeTDEquiv
// : 
// 8.5

