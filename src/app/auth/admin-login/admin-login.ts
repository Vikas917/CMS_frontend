
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { MatIconModule } from '@angular/material/icon';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.scss'
})
export class AdminLogin {

  private readonly apiUrl = environment.apiUrl;

  adminLoginForm: FormGroup;

  hidePassword = true;
  submitted = false;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.adminLoginForm = this.fb.group({
      email: ['', [
        Validators.required,
        Validators.email
      ]],

      password: ['', [
        Validators.required,
        Validators.minLength(6)
      ]]
    });
  }

  onLogin(): void {

    this.submitted = true;
    this.errorMessage = '';

    if (this.adminLoginForm.invalid) {
      this.adminLoginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const loginData = {
      email: this.adminLoginForm.value.email,
      password: this.adminLoginForm.value.password
    };

    this.http.post<{ token: string }>(
      `${this.apiUrl}/user/login`,
      loginData
    ).subscribe({

      next: (response) => {

        try {

          if (!response?.token) {
            throw new Error('Token not received');
          }

          const tokenParts = response.token.split('.');

          if (tokenParts.length !== 3) {
            throw new Error('Invalid JWT format');
          }

          const base64Payload = tokenParts[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/')
            .padEnd(
              Math.ceil(tokenParts[1].length / 4) * 4,
              '='
            );

          const payload = JSON.parse(atob(base64Payload));

          if (payload.role?.toLowerCase() !== 'admin') {
            this.errorMessage =
              'Access denied. Admin account required.';
            this.loading = false;
            return;
          }

          localStorage.setItem('adminToken', response.token);

          this.loading = false;

          this.router.navigate(['/admin-dashboard']);

        } catch {

          this.errorMessage =
            'Invalid login response from server.';

          this.loading = false;
        }
      },

      error: (error) => {

        this.loading = false;

        this.errorMessage =
          typeof error.error === 'string'
            ? error.error
            : error.error?.message ||
              'Unable to login. Please check your credentials and try again.';
      }
    });
  }
}
