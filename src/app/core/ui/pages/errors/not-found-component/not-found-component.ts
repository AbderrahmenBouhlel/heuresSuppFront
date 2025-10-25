import { Component } from '@angular/core';
import { AnimationOptions } from 'ngx-lottie';
import { Router } from '@angular/router';
import { ErrorLayout } from '../error-layout/error-layout';

@Component({
  selector: 'app-not-found-component',
  imports: [ErrorLayout],
  templateUrl: './not-found-component.html',
  styleUrl: './not-found-component.scss'
})
export class NotFoundComponent {

  options: AnimationOptions = {
    path: '/assets/animation/error.json',
    loop: true,
    autoplay: true,
  };

  constructor(private router: Router) {}


  goHome() {
    this.router.navigateByUrl('/');
  }
}
