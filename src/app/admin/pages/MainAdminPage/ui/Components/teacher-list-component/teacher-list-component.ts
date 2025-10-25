import { Component , signal, effect, computed, Signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DepartementEnum , TeacherYearSnapshot} from '../../../data/models/models';
import { Dropdown } from '../../../../../../core/ui/components/dropdown/dropdown';
import { MatIconModule } from '@angular/material/icon';
import { AdminDashBoardStore } from '../../../data/uiStore/AdminDashBoardStore';
import { LoadState } from '../../../../../../core/shared/models/models';
import { ProcessStatusEnum } from '../../../../../../core/shared/models/overtimeProcess.models';
import { DisplayFormatPipe } from '../../../../../../core/ui/pipes/displayFormat/display-format-pipe';
import { TeacherRoleEnum } from '../../../../../../core/shared/models/Teacher.models';
import { GradeEnum } from '../../../../../../core/shared/models/Grade.models';
import { AdminNavigationService } from '../../../../../uiServices/AdminNavigationService';


@Component({
  selector: 'app-teacher-list-component',
  imports: [CommonModule, Dropdown, MatIconModule, DisplayFormatPipe, FormsModule],
  templateUrl: './teacher-list-component.html',
  styleUrl: './teacher-list-component.css',
  standalone: true,
})
export class TeacherListComponent {
   // 🔍 Search state
  protected readonly searchQuery = signal<string>('');
  private readonly isSearching = signal<boolean>(false);
  private debounceTimeout: any;

  // 📄 Pagination
  private readonly itemsPerPage = 6;
  readonly currentPage = signal<number>(1);

  constructor(protected adminStore:AdminDashBoardStore , private adminNavigation: AdminNavigationService) {
    // 👇 effect runs whenever teachers() changes
    effect(() => {
      if (this.teachers().length > 0) {
        this.currentPage.set(1);
      }
    });

    effect(() => {
      // for syncing searchQuery signal with adminStore's searchQuery
      const query =  this.adminStore.searchQuery();
      this.searchQuery.set(query);
    });
  
  }

  // debounced searchquery change (in adminStroe)
  onSearchChange(): void {
    this.isSearching.set(true);
    clearTimeout(this.debounceTimeout);
    this.debounceTimeout = setTimeout(() => {
      this.adminStore.setSearchQuery(this.searchQuery());
      this.isSearching.set(false);
    }, 500);
  }

  // ---- 📌 Signals & Computeds ----

  get teachersVM(): LoadState<TeacherYearSnapshot[]> {
    return this.adminStore.filtredTeachersVM();
  }

  readonly teachers = computed<TeacherYearSnapshot[]>(() => {
    const vm = this.adminStore.filtredTeachersVM();
    return vm.status === 'ready' ? vm.data : [];
  });

  readonly pagesCount = computed<number>(() => 
    Math.max(0, Math.ceil(this.teachers().length / this.itemsPerPage))
  );

  readonly paginatedTeachers = computed<TeacherYearSnapshot[]>(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return this.teachers().slice(start, start + this.itemsPerPage);
  });
 

  // ---- 📌 Pagination Helpers ----
  changePage(page: number): void {
    if (page >= 1 && page <= this.pagesCount()) {
      this.currentPage.set(page);
    }
  }

  get pages(): number[] {
    return Array.from({ length: this.pagesCount() }, (_, i) => i + 1);
  }

  get startIndex(): number {
    return this.teachers().length === 0 ? 0 : (this.currentPage() - 1) * this.itemsPerPage + 1;
  }

  get endIndex(): number {
    const end = this.currentPage() * this.itemsPerPage;
    return Math.min(end, this.teachers().length);
  }


  // ---- 📌 Dropdowns (kept ready for scalability) ----
  get departmentDropdownItems(): (DepartementEnum | null)[] {
    return [null, ...this.adminStore.departmentList().map(dept => dept as DepartementEnum)];
  }
  get roleDropdownItems(): (TeacherRoleEnum | null)[] {
    return [null, ...this.adminStore.rolesList().map(role => role as TeacherRoleEnum)];
  }
  get gradeDropdownItems(): (GradeEnum | null)[] {
    return [null, ...this.adminStore.gradesList().map(grade => grade as GradeEnum)];
  }
  get processStatusDropdownItems(): (ProcessStatusEnum | null)[] {
    return [null, ...this.adminStore.processStatusList().map(status => status as ProcessStatusEnum)];
  }


  // ---- 📌 Search API ----
  get isSearchingSig(): boolean {
    return this.isSearching();
  }


  goToTeacherPage(teacherYearSnapshot: TeacherYearSnapshot): void {
    const userId = teacherYearSnapshot.user.id;
    if (!userId || !this.adminStore.getSelectedYear()) return;
    // Navigate to the teacher detail page
    const { overtimeProcess, ...teacherData } = teacherYearSnapshot;
    this.adminNavigation.goToTeacherSpecificPageWithTeacherInfo(userId, this.adminStore.getSelectedYearId(), teacherData);
  }



  reloadTeachers(): void {
    const yearID = this.adminStore.getSelectedYearId()
    if (!yearID) return
    this.adminStore.loadOnce(yearID);
  }
}
