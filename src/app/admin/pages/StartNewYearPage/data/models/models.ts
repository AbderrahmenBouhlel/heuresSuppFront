export enum StartYearStatusEnum {
  YEAR_INFO = 1,        // Step 0
  IMPORT_DATA = 2,      // Step 1
  NOTIFY_TEACHERS = 3,  // Step 2
}


export type validationResult = { valid: boolean; error?: string[] };


// shared type for all steps 
export type UniformStepData =  {
  id: StartYearStatusEnum;
  humanReadable: string;
  description: string;
  nextBtnLabel: string;
  route: string;
  isFinshed: boolean;
}
export type UniformStepSnampshot = {
  yearInfo: UniformStepData;
  importData: UniformStepData;
  notifyTeacher: UniformStepData;
  currentStepId: StartYearStatusEnum ;
}

export const UNIFORM_STEPS_SNAPSHOT :UniformStepSnampshot = {
  yearInfo: {
      id: StartYearStatusEnum.YEAR_INFO,
      humanReadable: 'Année',
      description: "Définir l'année",
      nextBtnLabel: 'Suivant',
      route: '/admin/nouvelle-annee-universitaire/etape-1',
      isFinshed: false,
  },
  importData: {
    id: StartYearStatusEnum.IMPORT_DATA,
    humanReadable: 'Importer',
    description: "Importer les données",
    nextBtnLabel: 'Suivant',
    route: '/admin/nouvelle-annee-universitaire/etape-2',
    isFinshed: false,
  },
  notifyTeacher: {
    id: StartYearStatusEnum.NOTIFY_TEACHERS,
    humanReadable: 'Notifier',
    description: "Notifier les enseignants",
    nextBtnLabel: 'Terminer',
    route: '/admin/nouvelle-annee-universitaire/etape-3',
    isFinshed: false,
  },
  currentStepId: StartYearStatusEnum.YEAR_INFO
}



export type StartYearStep<T = any> = UniformStepData & {
  dataToSend: T;
  handleNext?: () => Promise<string> | string;
  handlePrev?: ()=> string;
  handleCancel?: ()=> void;
  validateData?: (data: T) => Promise<validationResult> ;
}




export type StepsStateSnapshot = {
  yearInfo: yearInfoSnapShot;
  importData: importDataSnapShot;
  currentStepId: StartYearStatusEnum ;
}


export const DEFAULT_STEPS_SNAPSHOT :StepsStateSnapshot = {
  yearInfo: {
      academicYear: { start: '', end: '' },
      semester1: { start: '', end: '' },
      semester2: { start: '', end: '' }
  },
  importData: {
    name: '',
    size: 0,
    type: '',
    validated: false
  },
  currentStepId: StartYearStatusEnum.YEAR_INFO
}






// ------------------------------------------- year info step ---------------------------------------------- //
export interface Period {
  start: string;
  end: string;
}

export type AcademicYearForm = {
  academicYear: Period;
  semester1: Period;
  semester2: Period;
}
export type YearInfoStep = StartYearStep<AcademicYearForm>;



export type yearInfoSnapShot = AcademicYearForm ;

// ------------------------------------------- import data step ---------------------------------------------- //
export type ImportStepData = {
  excelFile: File|null;
}

export type ImportDataStep = StartYearStep<ImportStepData> & {
  fileMetaInfo: FileMetaInfo|null;
} ;

export type FileMetaInfo = {
  name: string;
  size: number;
  type: string;
  validated: boolean
}

export type importDataSnapShot = FileMetaInfo|null ;
