import { Component, computed, effect, ElementRef, signal, untracked, ViewChild } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TableData , validateAndReadExcelFile} from '../../utils/readCsvUtils';
import { StartYearStore } from '../../../data/store/StartYearStore';
import { ExcelAdapterMetadata } from '../../../data/models/step2.models';
import { ToastrService } from 'ngx-toastr';
import { ReadExcelException } from '../../utils/validateExcelUtils';
import { ExcelFileValidationException } from '../../utils/errors/ExcelFileValidationException';
import { StructureValidationException } from '../../utils/errors/StructureValidationException';
import { fi } from 'date-fns/locale';

@Component({
  selector: 'app-step-two-page',
  imports: [MatIcon],
  templateUrl: './step-two-page.html',
  styleUrl: './step-two-page.scss'
})
export class StepTwoPage {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  selectedFileContent = signal<TableData | null>(null);

  validationErrorMessage = signal<string | null>(null);
  
  private readonly maxRowsToShow = 5;

  constructor(
    private startYearStore : StartYearStore,
    private toastr: ToastrService
  ){
    // an effect that runs each time selctedFile (which is computed from the store) changes
    // is sync the file content (table data) with the selected file
    effect( async ()=>{
      const file = this.selectedFile();
      untracked( async()=>{
        await this.syncSelectedFileContentWithSelectedFile();
      })
      
    })
  }


  selectedFile = computed<File | null>(() => {
    const importDataStep = this.startYearStore.importData$();
    return importDataStep.dataToSend.excelFile || null;
  });

  
  // change/clear selected file
  async changeSelectedFile(file :File| null): Promise<void> {
    // clear any previous error message
    this.clearErrorMessage();
    // tihs excelAdapterMetaData will be imported from a source of truth (stepsManger in the store) 
    if (file === null){
      this.startYearStore.updateImportData(null);
      return
    }
    const validationResult = await validateAndReadExcelFile(file , this.startYearStore.excelAdapterMetaData$(), this.maxRowsToShow);
    if (validationResult.ok){
      this.startYearStore.updateImportData(file); 
      this.selectedFileContent.set(validationResult.value);
      
      this.toastr.success('✅ Excel file loaded and validated successfully!', 'Success', {
        timeOut: 3000,
        positionClass: 'toast-top-center',
        toastClass: "ngx-toastr toast-success",
      });
    } else {
      const error : ReadExcelException = validationResult.error
      this.showValidationError(error);
      this.fileInput.nativeElement.value = '';
    }
  }


  clearSelectedFile(): void  {
    this.startYearStore.updateImportData(null);
    this.selectedFileContent.set(null);
  }


  clearErrorMessage(): void {
    this.validationErrorMessage.set(null);
  }


  selectedFileName = computed(() => this.selectedFile()?.name || '');


  // on normal file input change event
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0){
      const file :File = input.files[0];
      this.changeSelectedFile(file);
    }
  }


  // handle on drag and drop events
  // onDragover event : withut preventDefault the browser will capture this event and block any drop event 
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.target && (event.target as HTMLElement).classList.add('drag-over');
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.target && (event.target as HTMLElement).classList.remove('drag-over');
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.target && (event.target as HTMLElement).classList.remove('drag-over');
    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      const file:File = event.dataTransfer.files[0];
      this.changeSelectedFile(file);
    }
  }


  // download template file
  async downloadTemplate(): Promise<void> {
    console.log('downloadTemplate' );
    try {
      const downloadedFile = await this.startYearStore.downloadTemplate();
      console.log('downloadedFile' , downloadedFile);
      const url = window.URL.createObjectURL(downloadedFile.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = downloadedFile.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading template:", error);
    }
  
  }

  isStoreInitializing$ = computed(()=> {
    return this.startYearStore.isStoreInitializing$();
  })




  private async syncSelectedFileContentWithSelectedFile() : Promise<void> {
    const file = this.startYearStore.importData$().dataToSend.excelFile;
    if (file === null){
      this.selectedFileContent.set(null);
      return
    }
    const validationResult = await validateAndReadExcelFile(file , this.startYearStore.excelAdapterMetaData$(), this.maxRowsToShow);
    if (validationResult.ok){
      this.selectedFileContent.set(validationResult.value);
    } else {
      const error : ReadExcelException = validationResult.error
      console.log(error);
      this.selectedFileContent.set(null);
      this.startYearStore.updateImportData(null);
    }
  }




  private showValidationError(error: ReadExcelException): void {
    const baseToastOptions = {
      timeOut: 5000,
      progressBar: true,
      positionClass: 'toast-top-center',
    };

    let html = '';

    if (error instanceof ExcelFileValidationException) {
      const d = error.details;
      html = `
        <div class="space-y-1">
          <div>📄 <b>File:</b> ${this.extractFileName(d.filePath)}</div>
          <div>❌ <b>Issue:</b> ${d.invalidType} validation failed</div>
          <div>📝 <b>Message:</b> ${d.message}</div>
          ${d.expected && d.actual ? `<div>⚖️ <b>Expected:</b> ${d.expected}</div><div>🚫 <b>Actual:</b> ${d.actual}</div>` : ''}
          ${d.suggestion ? `<div>💡 <b>Suggestion:</b> ${d.suggestion}</div>` : ''}
        </div>
      `;
      this.toastr.error('❌ File validation failed. See details below.', 'File Error', baseToastOptions);
    }

    else if (error instanceof StructureValidationException) {
      const d = error.details;
      html = `
        <div class="space-y-1">
          <div>📊 <b>Column:</b> ${d.columnName}</div>
          ${d.rowIndex !== null && d.rowIndex !== undefined ? `<div>📍 <b>Row:</b> ${d.rowIndex + 1}</div>` : ''}
          <div>📝 <b>Message:</b> ${d.message}</div>
          ${d.invalidValue !== undefined ? `<div>🚫 <b>Invalid Value:</b> ${JSON.stringify(d.invalidValue)}</div>` : ''}
          ${d.expected ? `<div>⚖️ <b>Expected:</b> ${d.expected}</div>` : ''}
          ${d.suggestion ? `<div>💡 <b>Suggestion:</b> ${d.suggestion}</div>` : ''}
        </div>
      `;
      this.toastr.warning('⚠️ Data validation failed. See details below.', 'Structure Error', baseToastOptions);
    }

    else {
      html = `
        <div>
          🚨 An unexpected error occurred while reading the Excel file.<br>
          Please try again or contact support.
        </div>
      `;
      this.toastr.error('Unexpected error occurred.', 'Error', baseToastOptions);
    }

    // store formatted HTML for in-page display
    this.validationErrorMessage.set(html);
    console.error('[Excel Validation Error]', error);
  }



  /** Utility helper to extract just the filename from a full file path */
  private extractFileName(path: string): string {
    if (!path) return 'Unknown file';
    return path.split(/[/\\]/).pop() || path;
  }

}
