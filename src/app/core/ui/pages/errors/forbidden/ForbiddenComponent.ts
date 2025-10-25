
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ErrorLayout } from '../error-layout/error-layout';



@Component({
  selector: 'app-forbidden',
  imports: [ErrorLayout],
  templateUrl: './forbiddenComponent.html',
  styleUrl: './forbiddenComponent.scss'
})
export class ForbiddenComponent {
  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/']); // go to dashboard/home
  }

  goBack() {
    window.history.back();
  }
}
