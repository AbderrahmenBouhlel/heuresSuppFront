import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateInputComponent } from '../../components/date-input-component/date-input-component';


import { academicYearEndValidate , academicYearStartValidate } from '../../../data/helpers/valideDateFields';
import { semester1StartValidate , semester1EndValidate } from '../../../data/helpers/valideDateFields';
import { semester2StartValidate , semester2EndValidate } from '../../../data/helpers/valideDateFields';
import { FormsModule } from '@angular/forms';
import { AcademicYearForm } from '../../../data/models/models';
import { StartYearStore } from '../../../data/store/StartYearStore';


@Component({
  selector: 'app-setp-one-page',
  imports: [
    FormsModule,
    CommonModule,
    DateInputComponent
  ],
  templateUrl: './setp-one-page.html',
  styleUrl: './setp-one-page.scss'
})
export class SetpOnePage {


  constructor(
    private startYearStore: StartYearStore
  ){
  }

  dates = computed<AcademicYearForm>(()=>{
    const yearInfo = this.startYearStore.yearInfo$();
    return yearInfo.dataToSend
  })

  academicYearStartDate = computed(()=>{
    return this.dates().academicYear.start;
  })
  academicYearEndDate = computed(()=>{
    return this.dates().academicYear.end;
  })

  semester1StartDate = computed(()=>{
    return this.dates().semester1.start;
  })
  semester1EndDate = computed(()=>{
    return this.dates().semester1.end;
  })
  semester2StartDate = computed(()=>{
    return this.dates().semester2.start;
  })
  semester2EndDate = computed(()=>{
    return this.dates().semester2.end;
  })


  // infied chnage handler , each input take the appropriate period and type to update as parmeters
  handleDateChange(newDate: string, period: 'academicYear' | 'semester1' | 'semester2', type: 'start' | 'end') {
    const updatedDates = { ...this.dates() };
    updatedDates[period][type] = newDate;
    this.startYearStore.updateYearInfoData(updatedDates);
  }


  // checkers to enable/disable date inputs
  canFillSemester1Dates = computed(()=>{
    return this.dates().academicYear.start && this.dates().academicYear.end ;
  })
  canFillSemester2Dates = computed(()=>{
    return this.canFillSemester1Dates() && this.dates().semester1.start && this.dates().semester1.end;
  })


  // validators for academic year
  academicYearEndValidate = (value: string | null): string | null => {
    return academicYearEndValidate({
      value:  value,
      acadStart : this.academicYearStartDate(),
      sem1Start : this.semester1StartDate(),
      sem1End : this.semester1EndDate(),
      sem2Start: this.semester2StartDate(),
      sem2End: this.semester2EndDate()
    });

  };

  academicYearStartValidate = (value: string | null): string | null => {
    return academicYearStartValidate({
      value:  value,
      acadEnd : this.academicYearEndDate(),
      sem1Start : this.semester1StartDate(),
      sem1End : this.semester1EndDate(),
      sem2Start: this.semester2StartDate(),
      sem2End: this.semester2EndDate()
    });

  };


  // validators for semester 1
  semester1StartValidate = (value: string | null): string | null => {
    return semester1StartValidate({
      value:  value,
      acadStart : this.academicYearStartDate(),
      acadEnd : this.academicYearEndDate(),
      sem1End : this.semester1EndDate(),
      sem2Start: this.semester2StartDate(),
      sem2End: this.semester2EndDate()
    });
  };

  semester1EndValidate = (value: string | null): string | null => {
    return semester1EndValidate({
      value:  value,
      acadStart : this.academicYearStartDate(),
      acadEnd : this.academicYearEndDate(),
      sem1Start : this.semester1StartDate(),
      sem2Start: this.semester2StartDate(),
      sem2End: this.semester2EndDate()
    });
  }


  // validators for semester 2
  semester2StartValidate = (value: string | null): string | null => {
    return semester2StartValidate({
      value:  value,
      acadStart : this.academicYearStartDate(),
      acadEnd : this.academicYearEndDate(),
      sem1Start : this.semester1StartDate(),
      sem1End : this.semester1EndDate(),
      sem2End: this.semester2EndDate()
    });
  };

  semester2EndValidate = (value: string | null): string | null => {
    return semester2EndValidate({
      value:  value,
      acadStart : this.academicYearStartDate(),
      acadEnd : this.academicYearEndDate(),
      sem1Start : this.semester1StartDate(),
      sem1End : this.semester1EndDate(),
      sem2Start: this.semester2StartDate()
    });
  }


  isStoreInitializing$ = computed(()=> {
    return this.startYearStore.isStoreInitializing$();
  })
}
