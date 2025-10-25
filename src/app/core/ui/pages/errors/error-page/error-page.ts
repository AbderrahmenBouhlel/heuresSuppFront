import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ErrorLayout } from '../error-layout/error-layout';

@Component({
  selector: 'app-error-page',
  imports: [ErrorLayout],
  templateUrl: './error-page.html',
  styleUrl: './error-page.scss'
})
export class ErrorPage {
  message = signal<string>('Something went wrong while loading critical data.');
  returnUrl= signal<string>('/');

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    if (nav?.extras.state?.["message"]) {
      this.message.set(nav.extras.state?.["message"]);
    }
    if (nav?.extras.state?.["returnUrl"]) {
      this.returnUrl.set(nav.extras.state?.["returnUrl"]);
    }
  }

  retry() {
    // navigate back to the original page so resolver runs again
    this.router.navigateByUrl(this.returnUrl());
  }

}
