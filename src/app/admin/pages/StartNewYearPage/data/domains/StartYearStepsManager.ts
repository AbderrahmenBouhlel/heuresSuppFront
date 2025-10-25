import { computed, signal, WritableSignal } from "@angular/core";
import { 
  StartYearStep, 
  StepsStateSnapshot, 
  DEFAULT_STEPS_SNAPSHOT, 
  AcademicYearForm, 
  YearInfoStep ,
  StartYearStatusEnum,
  validationResult,
  ImportStepData
} from "../models/models";
import { BaseStepManager } from "./BaseStepManager";
import { isAcademicYearFormValid } from "../helpers/formValidator";

import { ExcelAdapterMetadata } from "../models/step2.models";
import { validateExcelFile } from "../../ui/utils/readCsvUtils";



export type attachHandlersInput = {
    validateAcademicYear?: (data: AcademicYearForm) =>  Promise<validationResult>;
    validateExcel?: (data: ImportStepData) => Promise<validationResult>;
}

export const DEFAULT_EXCEL_ADAPTER_METADATA: ExcelAdapterMetadata = {
    maxFileSize: 5 * 1024 * 1024, // 5 MB
    allowedMimeTypes: [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
        'application/vnd.ms-excel' // .xls
    ],
    columns: []
}

// derived manager specific to handle steps logic like attaching handlers , stepTransition , updating step data , etc ...
export class StartYearStepsManager extends BaseStepManager {
    static DEFAULT_REDIRECT_ROUTE = '/admin/dashboard/accueil';
    public excelAdapterMetaData = signal<ExcelAdapterMetadata>(DEFAULT_EXCEL_ADAPTER_METADATA);
   

    constructor() {
        const snapshot = BaseStepManager.loadSnapshot() ?? DEFAULT_STEPS_SNAPSHOT;
        console.log("StartYearStepsManager initialized with snapshot:", snapshot);
        super(snapshot);
    }


    // update fileds of yearInfo step
    updateYearInfoData(data: Partial<AcademicYearForm>) {
        this.updateYearInfoSig({ dataToSend: { ...this.yearInfo$().dataToSend, ...data } });
    }
    updateImportData(data: File|null){
        this.updateImportDataSig({ dataToSend: {excelFile:data} });
    }


    markStepAsFinished(id: StartYearStatusEnum, isFinished: boolean) {
        switch (id) {
            case StartYearStatusEnum.YEAR_INFO:
                this.updateYearInfoSig({ isFinshed: isFinished});
                break;
            case StartYearStatusEnum.IMPORT_DATA:
                this.updateImportDataSig({ isFinshed: isFinished });
                break;
            case StartYearStatusEnum.NOTIFY_TEACHERS:
                this.updateNotifyTeacherSig({ isFinshed: isFinished });
                break;
            default:
                throw new Error("Invalid step id");
        }
    }

  
    // get all steps as an array
    toArray(): StartYearStep[] {
        return [
            this.yearInfo$(),
            this.importData$(),
            this.notifyTeacher$(),
        ];
    }




     // === Year info step handlers ===
    private async goFromYearInfo(): Promise<string> {
        const yearInfoStep = this.yearInfo$(); // read current state
        const yearInfoData = yearInfoStep.dataToSend as AcademicYearForm;

        const validationResult = await isAcademicYearFormValid(yearInfoData);
        if (!validationResult.valid) {
            throw new Error("Academic Year Form is not valid");
        }
        this.markStepAsFinished(StartYearStatusEnum.YEAR_INFO, true);
        this.updateCurrentStepIdSig(StartYearStatusEnum.IMPORT_DATA);
        return this.importData$().route; 
    }

    // === Import Data step handlers
    private async goFromImportData(): Promise<string> {
        const step = this.importData$();
        const importData = step.dataToSend as ImportStepData;
        if (!importData.excelFile) {
            throw new Error("No file selected");
        }
        const ExcelvalidationResult = await validateExcelFile(importData.excelFile as File, this.excelAdapterMetaData());
        if (!ExcelvalidationResult.valid) {
            throw new Error("Excel file is not valid: " + (ExcelvalidationResult.error ? ExcelvalidationResult.error.join(', ') : 'Unknown error'));
        }
        this.updateCurrentStepIdSig(StartYearStatusEnum.NOTIFY_TEACHERS);
        this.markStepAsFinished(StartYearStatusEnum.IMPORT_DATA, true);
        return this.notifyTeacher$().route;
    }
    private goPrevFromImportData(): string {
        this.updateCurrentStepIdSig(StartYearStatusEnum.YEAR_INFO);
        return this.currentStep().route;
    }

    // === Notify Teachers step handlers
    private async goFromNotifyTeachers(): Promise<string> {
        const step = this.getStepSignal(StartYearStatusEnum.NOTIFY_TEACHERS)();
        this.markStepAsFinished(StartYearStatusEnum.NOTIFY_TEACHERS, true);

        // send data to the server or do finalization here
        await new Promise ( resolve => {
            setTimeout(() => {
                resolve(true);
            }, 1000);
        })
        this.resetAll(); // reset everything after completion

        return StartYearStepsManager.DEFAULT_REDIRECT_ROUTE;
    }
    private goPrevFromNotifyTeachers(): string {
        this.updateCurrentStepIdSig(StartYearStatusEnum.IMPORT_DATA);
        return this.currentStep().route;
    }


    /** ===== Reset ===== */
    override resetAll() {
        super.resetAll();
    }

    ressetHandlers() {
        this.updateYearInfoSig({ handleNext: undefined, handleCancel: undefined, validateData: undefined }, false);
        this.updateImportDataSig({ handleNext: undefined, handlePrev: undefined, handleCancel: undefined, validateData: undefined }, false);
        this.updateNotifyTeacherSig({ handleNext: undefined, handlePrev: undefined, handleCancel: undefined, validateData: undefined }, false);
    }

    public attachHandlers({validateAcademicYear,validateExcel} : attachHandlersInput ) {
        this.updateYearInfoSig({
            handleNext: () => this.goFromYearInfo(),
            handleCancel: () => this.resetAll(),
            validateData: validateAcademicYear
        }, false);

        this.updateImportDataSig({
            handleNext: () => this.goFromImportData(),
            handlePrev: () => this.goPrevFromImportData(),
            handleCancel: () => this.resetAll(),
            validateData: validateExcel
        }, false);

        this.updateNotifyTeacherSig({
            handleNext: () => this.goFromNotifyTeachers(),
            handlePrev: () => this.goPrevFromNotifyTeachers(),
            handleCancel: () => this.resetAll(),
        }, false);
    }



    //** ==== excel adapter geter and setter ====*/
    public attachExcelAdapterMetaData(adapter : ExcelAdapterMetadata){
        this.excelAdapterMetaData.set(adapter);
    }

    
}
