import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private loginSubscription?: Subscription;

  isSubmitting = false;
  errorMessage = '';
  submitted = false;

  readonly loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  ngOnInit(): void {
    console.log('LoginComponent: ngOnInit');
  }

  get username() {
    return this.loginForm.controls.username;
  }

  get password() {
    return this.loginForm.controls.password;
  }

  useDemoCredentials(): void {
    this.loginForm.setValue({
      username: 'mor_2314',
      password: '83r5^_'
    });
    this.errorMessage = '';
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const credentials = {
      username: this.username.value ?? '',
      password: this.password.value ?? ''
    };

    this.loginSubscription?.unsubscribe();
    this.loginSubscription = this.authService.login(credentials).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        const token = response?.token;

        if (!token) {
          this.errorMessage = 'Login failed. Please check your username and password.';
          return;
        }

        this.authService.saveToken(token);
        this.router.navigate(['/products']);
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting = false;
        this.errorMessage = this.resolveError(error);
      }
    });
  }

  ngOnDestroy(): void {
    console.log('LoginComponent: ngOnDestroy — cleaning up login request');
    this.loginSubscription?.unsubscribe();
  }

  private resolveError(error: HttpErrorResponse): string {
    if (typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    if (error.status === 401) {
      return 'Invalid username or password.';
    }

    if (error.status === 0) {
      return 'Unable to reach the login API. Please check your connection and try again.';
    }

    return 'Login failed. Please try again.';
  }
}
