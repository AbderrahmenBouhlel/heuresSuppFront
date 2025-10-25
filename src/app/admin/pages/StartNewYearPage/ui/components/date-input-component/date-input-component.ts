import { Component, effect, ElementRef, EventEmitter, input, Input, OnChanges, Output, signal, Signal, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { DateAdapter, MatNativeDateModule } from '@angular/material/core';
import { CustomDateAdapter } from '../../../../../../customDateAdapter';



@Component({
  selector: 'app-date-input-component',
  imports: [CommonModule,FormsModule,
    MatFormFieldModule,MatInputModule,
    MatDatepickerModule,MatNativeDateModule
  ],
  templateUrl: './date-input-component.html',
  styleUrl: './date-input-component.scss',
  providers :  [
    { provide: DateAdapter, useClass: CustomDateAdapter },
  ],
  standalone: true
})
export class DateInputComponent{
  @ViewChild('dateInput', { static: true }) dateInputRef!: ElementRef;

  @Input() value!: string;
  @Input() label!: string;
 
  @Input() name!: string;
  @Input() disabled: boolean = false;
  @Input() id!: string ;


  @Output() handleDateChange = new EventEmitter<string>();

  @Input() validate!: (v :string|null) => string|null;

  errorMessage = signal<string|null>(null);


  constructor() {}

  onUserTyping(){
    this.errorMessage.set(null);
  }

  onDateChange(event: any) {
    this.errorMessage.set(null);
    const dateValue: string = event.value;
    // return error message in case of invalid date or null if valid
    const errorMessage : string | null= this.validate(dateValue);
    if (errorMessage) {
      this.errorMessage.set(errorMessage);
      // reset the input field
      this.handleDateChange.emit('');
      this.dateInputRef.nativeElement.value = '';
      return;
    }
    
    this.handleDateChange.emit(event.value);
  }


  onBlur(){
    const currentValue = this.value;
    if (currentValue === null || currentValue === "" ) this.dateInputRef.nativeElement.value = "";
  }

}
