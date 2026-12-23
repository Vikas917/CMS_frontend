
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  hidePassword = true;
  submitted = false;
  loading = false;

  errorMessage = '';
  successMessage = '';

  loginForm;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onLogin(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const loginData = {
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!
    };

    this.userService.login(loginData).subscribe({
      next: (response) => {
        this.loading = false;

        if (!response.token) {
          this.errorMessage = 'Invalid login response. Please try again.';
          return;
        }

        localStorage.setItem('token', response.token);

        this.successMessage = 'Login successful!';

        this.router.navigate(['/home']);
      },

      error: (error) => {
        this.loading = false;

        this.errorMessage =
          typeof error.error === 'string'
            ? error.error
            : error.error?.message || 'Invalid email or password. Please try again.';
      }
    });
  }
}
