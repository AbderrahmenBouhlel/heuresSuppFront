import { Component, Output } from '@angular/core';
import { Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

import { TeacherActiveProfile } from '../../../shared/models/Teacher.models';
import { AdminActiveProfile } from '../../../shared/models/Admin.models';
import { User } from '../../../shared/models/models';
import { UserRoleEnum } from '../../../shared/models/models';
import { EventEmitter } from '@angular/core';

import { NAV_BAR_HEIGHT } from '../../../shared/constants';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule,MatIcon],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar {
  @Input() title!: string;          // "Heures Supplémentaires - Espace Enseignant"
  @Input() logoUrl!: string;        // "/assets/images/issatSo.png"
  @Input() profile!: AdminActiveProfile | TeacherActiveProfile | null;      // profile data
  @Input() user!: User|null;
  @Input() showLogout: boolean = true; // whether to show logout button
  navBarHeight = NAV_BAR_HEIGHT; // default height

  isMenuOpen = false;

  @Output() logout = new EventEmitter<void>();   // logout function passed from parent


  //“If this function returns true, then this.profile is definitely an AdminProfile inside this scope.”
  //It’s not creating a new object. It’s purely for type narrowing.
  
  isTeacherProfile(): this is NavBar & { profile: TeacherActiveProfile } {
    return this.user?.role === UserRoleEnum.TEACHER;
  }

  isAdminProfile(): this is NavBar & { profile: AdminActiveProfile } {
    return this.user?.role === UserRoleEnum.ADMIN;
  }

  onLogOut(){
    this.logout.emit();
  }
}
