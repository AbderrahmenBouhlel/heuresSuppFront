import { Component } from '@angular/core';
import { AuthStore } from '../../../shared/auth/uiStore/AuthStore';
import { signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiError } from '../../../response/ApiResponse.types';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [CommonModule ,FormsModule],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.scss'],
  standalone: true,
})
export class LoginPage {
  protected emailSignal = signal('');
  protected passwordSignal = signal('');
  protected errorObj = signal({} as ApiError |{});
  protected loading = signal(false);


  constructor(private authStore: AuthStore, private router: Router
              ,private toastr: ToastrService
  ) {}

  async login() {
    if (this.authStore.isLoggingIn() || this.loading()) return; // ignore extra clicks
    this.errorObj.set({});
    this.loading.set(true);
  
    // Validate inputs
    const errors: Record<string, string[]> = {};
    if (!this.email) errors['email'] = ['Email is required'];
    if (!this.password) errors['password'] = ['Password is required'];
  
    if (Object.keys(errors).length) {
      this.setError('Validation error', errors);
      return;
    }
  
    try {
      await this.authStore.login(this.email, this.password);
      this.toastr.success('Login successful', 'Success', {
        timeOut: 3000,
        positionClass: 'toast-top-center',
        toastClass: "ngx-toastr toast-success"
      })
    } catch (e: any) {
      const apiError: ApiError = e
      this.setError(apiError.message, apiError.errors);
    } finally {
      this.loading.set(false);
    }
  }
  
  // Extract toast + error setting into a helper
  private setError(message: string, errors: Record<string, string[]> = {}) {
    const apiError: ApiError = { status: 'error', message, errors };
    this.errorObj.set(apiError);
  
    this.toastr.error(this.getAllErrors()!, message, {
      timeOut: 3000,
      positionClass: 'toast-top-center',
      toastClass: 'ngx-toastr toast-error'
    });
  }
  

  logout() {
    this.authStore.logout();
  }


  getAllErrors(): string | null {
    const error = this.errorObj() as ApiError;
    if (!error || !error.errors) return error?.message || null;
  
    // Flatten all field errors into a single array of strings
    const messages: string[] = [];
  
    Object.keys(error.errors).forEach(field => {
      const fieldErrors = error.errors[field];
      if (Array.isArray(fieldErrors)) {
        fieldErrors.forEach(msg => messages.push(`${msg}`));
      }
    });
  
    return messages.join(' | '); // Combine messages into a single string
  }



  get email() : string {
    return this.emailSignal();
  }
  set email(value: string) {
    this.emailSignal.set(value);
  }

  get password() : string {
    return this.passwordSignal();
  }
  set password(value: string) {
    this.passwordSignal.set(value);
  }




}
