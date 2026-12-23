
import { Component, Inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../../services/user';

function passwordMatchValidator(
  control: AbstractControl
): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!confirmPassword) return null;

  return password === confirmPassword
    ? null
    : { passwordMismatch: true };
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {

  hidePassword = true;
  hideConfirmPassword = true;

  loading = false;
  errorMessage = '';
  successMessage = '';

  signupForm;

  constructor(
    private fb: FormBuilder,
    @Inject(UserService) private userService: UserService
  ) {
    this.signupForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', Validators.required]
      },
      { validators: passwordMatchValidator }
    );
  }

  onSignup(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const formValue = this.signupForm.value;

    // Match the field names expected by Spring Boot
    const signupData = {
      name: formValue.name,
      email: formValue.email,
      contactNumber: formValue.phone,
      password: formValue.password
    };

    this.userService.signUp(signupData).subscribe({

      next: (response: string) => {
        this.loading = false;
        this.successMessage = response;
        this.signupForm.reset();
      },

      error: (error: HttpErrorResponse) => {
        this.loading = false;

        this.errorMessage =
          typeof error.error === 'string'
            ? error.error
            : error.error?.message || 'Registration failed. Please try again.';
      }

    });
  }
}
