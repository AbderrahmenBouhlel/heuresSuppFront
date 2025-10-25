import { Component, Input , input,Signal,computed} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TeacherFullProfile } from '../../../../../../core/shared/models/Teacher.models';
import { DisplayFormatPipe } from '../../../../../../core/ui/pipes/displayFormat/display-format-pipe';
import { LoadState } from '../../../../../../core/shared/models/models';
import { Dropdown } from '../../../../../../core/ui/components/dropdown/dropdown';
import { TSpecifiqueStore } from '../../../data/store/TSpecifiqueStore';
import { AcademicYear } from '../../../../../../core/shared/academicYears/models/models';

@Component({
  selector: 'app-header',
  imports: [MatIcon,CommonModule,DisplayFormatPipe,Dropdown],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  @Input() hasActiveReclamation: boolean = true;
  teacherInfo = input<LoadState<TeacherFullProfile>>({status:'loading'});

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  get teacherInfoVM(): LoadState<TeacherFullProfile> {
    return this.teacherInfo();
  }

  get yearsVM(): Signal<AcademicYear[]> {
    return this.tSpecifiqueStore.yearsVM;
  }

  getActiveYears:Signal<AcademicYear[]> = computed(()=>{
    const activeYearsIds =this.tSpecifiqueStore.getActiveYears();
    const allYears = this.tSpecifiqueStore.yearsVM();
    if (activeYearsIds) {
      return allYears.filter(year => activeYearsIds.includes(year.id));
    }
    return [];
  });


  constructor(protected tSpecifiqueStore: TSpecifiqueStore){}

}
