import { Component } from '@angular/core';
import { AuthStore } from '../../../shared/auth/uiStore/AuthStore';
import { UserRoleEnum } from '../../../shared/models/models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-redirect-component',
  imports: [],
  //templateUrl: './redirect-component.html',
  styleUrl: './redirect-component.scss',
  template: '' // nothing to show
})


export class RedirectComponent {
  constructor(private auth: AuthStore, private router: Router) {
    this.handleRedirect();
  }

  async handleRedirect() {
    try {
      
      let session = this.auth.session();
      if (!session){
        session = await this.auth.init();
      }

      if (session.status === "unauthenticated") {
        this.router.navigate(['/login']);
        return;
      }

      switch (session.user!.role) {
        case UserRoleEnum.ADMIN:
          this.router.navigate(['/admin/dashboard/accueil']);
          break;
        case UserRoleEnum.TEACHER:
          this.router.navigate(['/teacher']);
          break;
        default:
          this.router.navigate(['/forbidden']);
      }
    } catch {
      this.router.navigate(['/login']);
    }
  }
}
