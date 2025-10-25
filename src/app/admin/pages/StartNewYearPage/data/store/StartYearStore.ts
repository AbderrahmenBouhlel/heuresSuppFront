import { computed, Inject, Injectable, InjectionToken, Signal, signal, WritableSignal } from "@angular/core";
import { AdminNavigationService } from "../../../../uiServices/AdminNavigationService";
import { ImportDataStep, ImportStepData, StartYearStatusEnum, StartYearStep } from "../models/models";
import { BaseResettableStore } from "../../../../../core/shared/stores/BaseResettableStore";


import { StartYearStepsManager } from "../domains/StartYearStepsManager";
import { AcademicYearForm, YearInfoStep } from "../models/models";
import { StartNewYearPort } from "../port/StartNewYearPort";
import { ExcelAdapterMetadata, DownloadedFile } from "../models/step2.models";
import { ApiError } from "../../../../../core/response/ApiResponse.types";
import { isAcademicYearFormValid } from "../helpers/formValidator";
import { validateExcelFile } from "../../ui/utils/readCsvUtils";

export const START_NEW_YEAR_PORT = new InjectionToken<StartNewYearPort>('START_NEW_YEAR_PORT');



export interface StartYearStoreInput {
    excelAdapterMetadata: ExcelAdapterMetadata;
}


@Injectable({
    providedIn: 'root'
})
export class StartYearStore extends BaseResettableStore<StartYearStoreInput> {
    private stepsManager: StartYearStepsManager ;
    private isStoreInitializing : WritableSignal<boolean> = signal(false);


    constructor(
        private adminNavigationService:AdminNavigationService,
        @Inject(START_NEW_YEAR_PORT) private startNewYearAdpater: StartNewYearPort,
    ) {
        super();
        const loadedManager = new StartYearStepsManager();
        this.stepsManager = loadedManager;
    }

    protected override doInit(input: StartYearStoreInput): void {
        // intilize the steps manager by attach the validation handlers of its steps 
        
        this.stepsManager.attachHandlers({
            validateAcademicYear: (data: AcademicYearForm) => isAcademicYearFormValid(data),
            validateExcel: (data : ImportStepData) => validateExcelFile(data.excelFile as File, this.stepsManager.excelAdapterMetaData())
        })
        this.stepsManager.attachExcelAdapterMetaData(input.excelAdapterMetadata);
    }

    protected override doClear(): void {
        console.log("StartYearStore : StartYearStore cleared");
        this.stepsManager.ressetHandlers();
    }



    // ** provide an signal flag to indicate if the store is initializing 
    isStoreInitializing$ = this.isStoreInitializing.asReadonly();
    setIsStoreInitializing(value: boolean): void {
        this.isStoreInitializing.set(value);
    }



    // ** step 1 page managment : setting year boundaries, semester dates, etc. ** //
    updateYearInfoData(updatedInfo: Partial<AcademicYearForm>): void {
        this.stepsManager.updateYearInfoData(updatedInfo);
    }



     // ** step 2 page managment : donwloading template file , submit excel files etc. ** //

    async downloadTemplate(): Promise<DownloadedFile> {
        try {
            const downloadedFile = await this.startNewYearAdpater.downloadTemplate();
            return downloadedFile;

        } catch (error : ApiError | any) {
            console.error("Error downloading template:", error);
            throw error;
        }
    }

    updateImportData(data: File|null): void {
        this.stepsManager.updateImportData(data);
    }
   

    // ** general step navigation and step exposur methods ** //
    async goNextStep(): Promise<void> {
        const currentStep: StartYearStep = this.stepsManager.currentStep();
        try {
            if (!currentStep.handleNext) {
                throw new Error("handleNext is not defined for the current step");
            }
            const nextRoute: string= await currentStep.handleNext();
            await this.adminNavigationService.navigateTo(nextRoute);
        }catch (error) {
            console.error("Error in goNextStep:", error);
            // Optionally, you can implement user feedback here, e.g., show a notification
        } 
    }

    goPrevStep(): void {
        const currentStep: StartYearStep = this.stepsManager.currentStep();
        if (!currentStep.handlePrev) {
            throw new Error("handleNext is not defined for the current step");
        }
        const prevRoute : string =  currentStep.handlePrev();
        this.adminNavigationService.navigateTo(prevRoute);
    }

    handleCancel(): void {
        const currentStep: StartYearStep = this.stepsManager.currentStep();
        if (!currentStep.handleCancel) {
            throw new Error("handleCancel is not defined for the current step");
        }
        this.stepsManager.resetAll();
        this.adminNavigationService.navigateTo(StartYearStepsManager.DEFAULT_REDIRECT_ROUTE);
    }

    get stepsAsArray(): StartYearStep[] {
        return this.stepsManager.toArray();
    }

    
    currentStep = computed<StartYearStep>(() => {
        return this.stepsManager.currentStep();
    });

    // readonly signals for each step to be used in UI
    yearInfo$: Signal<YearInfoStep> = computed<YearInfoStep>(() => {
        return this.stepsManager.yearInfo$();
    });

    notifyTeacher$ = computed<StartYearStep>(() => {
        return this.stepsManager.notifyTeacher$();
    });

    importData$ = computed<ImportDataStep>(() => {
        return this.stepsManager.importData$();
    });

    // signal to get the excel adapter metadata
    // this is responsible for validating and parsing the excel file
    // it s like a model for the excel file structure 
    // it will be initlized with  a avalue from the server when the store is initialized
    // it have a default value in case the server is not available
    excelAdapterMetaData$ = computed<ExcelAdapterMetadata>(() => {
        return this.stepsManager.excelAdapterMetaData();
    });
}