import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthStore } from './core/shared/auth/uiStore/AuthStore';
import { ToastrService } from 'ngx-toastr';
import { AppAuthWatcher } from './core/routing/wtachers/AppAuthWatcher';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  {
  _authWatcher = inject(AppAuthWatcher);
  constructor(private authStore: AuthStore, private router: Router , 
              private toastr: ToastrService) {
  }


}
