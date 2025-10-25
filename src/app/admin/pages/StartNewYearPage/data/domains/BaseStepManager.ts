import { Signal, WritableSignal , computed, signal} from "@angular/core";
import { StartYearStep, StartYearStatusEnum, YearInfoStep, ImportDataStep, UniformStepSnampshot, yearInfoSnapShot } from "../models/models";
import { StepsStateSnapshot } from "../models/models";
import { DEFAULT_STEPS_SNAPSHOT, UNIFORM_STEPS_SNAPSHOT } from "../models/models";


/** 
 * a base class that manage intilialization of data from local storage
 * and saving to localStorage 
 * it dont handle any steps specific logic like (attach hanlders , updating step data)
*/
export class BaseStepManager {
    private static LOCAL_STORAGE_KEY = 'startYearStepsMap';

    private yearInfo: WritableSignal<YearInfoStep>;
    private importData: WritableSignal<ImportDataStep>;
    private notifyTeacher: WritableSignal<StartYearStep>;

    private currentStepId: WritableSignal<StartYearStatusEnum>;


    yearInfo$ :Signal<YearInfoStep> ;
    importData$ :Signal<ImportDataStep> ;
    notifyTeacher$ :Signal<StartYearStep> ;

    currentStepId$ : Signal<StartYearStatusEnum> ;



    constructor(initialStepsSnapshot?: StepsStateSnapshot) {
        const dataSnapShots :StepsStateSnapshot  = initialStepsSnapshot ?? DEFAULT_STEPS_SNAPSHOT;
        const uniforStepsSnap : UniformStepSnampshot = UNIFORM_STEPS_SNAPSHOT;

        this.yearInfo = signal({
            ...uniforStepsSnap.yearInfo,
            dataToSend: dataSnapShots.yearInfo
        });

        this.importData = signal({
            ...uniforStepsSnap.importData,
            dataToSend: {
                excelFile: null
            },
            fileMetaInfo: dataSnapShots.importData
        });

        this.notifyTeacher = signal({
            ...uniforStepsSnap.notifyTeacher,
            dataToSend: {}
        });

        this.currentStepId = signal(dataSnapShots.currentStepId );

        this.yearInfo$ = this.yearInfo.asReadonly();
        this.importData$ = this.importData.asReadonly();
        this.notifyTeacher$ = this.notifyTeacher.asReadonly();
        this.currentStepId$ = this.currentStepId.asReadonly();
    }


      // get the current step based on currentStepId
    public currentStep = computed<StartYearStep>(() => {
        const step = this.getStepSignal(this.currentStepId$());
        return step? step() : this.yearInfo$();
    });

    updateYearInfoSig(data :Partial<YearInfoStep> , saveToLocalStorage = true){
        this.yearInfo.update(step => ({
            ...step,
            ...data
        }));

        if (saveToLocalStorage) this.saveToLocalStorage();
    }
    updateImportDataSig(data :Partial<ImportDataStep> , saveToLocalStorage = true){
         if (data.dataToSend && data.dataToSend.excelFile){
            const file = data.dataToSend.excelFile;
            data.fileMetaInfo = {
                name: file?.name || '',
                size: file?.size || 0,
                type: file?.type || '',
                validated: false
            };
        }
        this.importData.update(step => ({
            ...step,
            ...data
        }));
       
        if (saveToLocalStorage) this.saveToLocalStorage();
    }
    updateNotifyTeacherSig(data :Partial<StartYearStep> , saveToLocalStorage = true){
        this.notifyTeacher.update(step => ({
            ...step,
            ...data
        }));
    }

    updateCurrentStepIdSig(id:StartYearStatusEnum){
        this.currentStepId.set(id);
        this.saveToLocalStorage();
    }


    protected getStepSignal(id: StartYearStatusEnum): WritableSignal<StartYearStep<any>> {
        switch (id) {
            case StartYearStatusEnum.YEAR_INFO: return this.yearInfo;
            case StartYearStatusEnum.IMPORT_DATA: return this.importData;
            case StartYearStatusEnum.NOTIFY_TEACHERS: return this.notifyTeacher;
            default: throw new Error("Invalid step id");
        }
    }


    private getCurrentSnapshot(): StepsStateSnapshot {
        return {
            yearInfo: this.yearInfo().dataToSend as yearInfoSnapShot,
            importData: this.importData().fileMetaInfo ?? { name: '', size: 0, type: '', validated: false },
            currentStepId: this.currentStepId() > StartYearStatusEnum.IMPORT_DATA ? StartYearStatusEnum.IMPORT_DATA : this.currentStepId()
        };
    }
    

    /** Local storage sync */
    private saveToLocalStorage() {
        localStorage.setItem(
            BaseStepManager.LOCAL_STORAGE_KEY, 
            JSON.stringify(this.getCurrentSnapshot())
        );
    }
    

    protected static loadSnapshot(): StepsStateSnapshot | undefined {
        // for now loadSnapshot get snapshot from localStorage
        // later we cen extend it to intilize snapshot from other sourse like serveur 
        const stored = localStorage.getItem(BaseStepManager.LOCAL_STORAGE_KEY);
        if (!stored) return undefined;
        try {
            return JSON.parse(stored) as StepsStateSnapshot;
        } catch (err) {
            console.error('Failed to parse steps snapshot from localStorage', err);
            localStorage.removeItem(BaseStepManager.LOCAL_STORAGE_KEY);
            return undefined;
        }
    }


    protected resetAll() {
        this.yearInfo.update(step => ({
            ...step,
            isFinshed: false,
            dataToSend: DEFAULT_STEPS_SNAPSHOT.yearInfo
        }));
        
        this.importData.update(step => ({
            ...step,
            isFinshed: false,
            dataToSend: { excelFile: null },
            fileMetaInfo: DEFAULT_STEPS_SNAPSHOT.importData
        }));
        this.notifyTeacher.update(step => ({
            ...step,
            isFinshed: false,
            dataToSend: {}
        }));
        this.currentStepId.set(DEFAULT_STEPS_SNAPSHOT.currentStepId);
        this.saveToLocalStorage();
    }
}