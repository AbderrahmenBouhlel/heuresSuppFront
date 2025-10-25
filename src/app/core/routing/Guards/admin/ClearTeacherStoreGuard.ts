import { Injectable } from "@angular/core";
import { CanDeactivate } from "@angular/router";
import { TSpecifiqueStore } from "../../../../admin/pages/TeacherSpecificPage/data/store/TSpecifiqueStore";



@Injectable({ providedIn: 'root' })
export class ClearTeacherStoreGuard implements CanDeactivate<unknown>{
    constructor(private tspecifiqueStore:TSpecifiqueStore){}

    canDeactivate(): boolean {
        console.log('ClearTeacherStoreGuard invoked - clearing teacher specifique store');
        this.tspecifiqueStore.clearStore();
        return true;
    }
}