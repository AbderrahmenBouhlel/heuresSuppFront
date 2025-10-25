import { Component } from '@angular/core';
import { NAV_BAR_HEIGHT } from '../../../../../core/shared/constants';
import { AdminNavigationService } from '../../../../uiServices/AdminNavigationService';
@Component({
  selector: 'app-parameter-page',
  imports: [],
  templateUrl: './parameter-page.html',
  styleUrl: './parameter-page.scss'
})
export class ParameterPage {
  navBarHeight = NAV_BAR_HEIGHT;



  constructor(private adminNavigationService: AdminNavigationService) {}



  goBack() {
    this.adminNavigationService.goToDashboardHome();
  }

}
