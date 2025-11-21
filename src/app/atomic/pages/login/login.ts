import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { InputComponent } from '../../atoms/input/input';
import { CheckboxComponent } from '../../atoms/Checkbox/Checkbox';
import { DividerComponent } from '../../atoms/Divider/Divider';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    InputComponent,
    CheckboxComponent,
    DividerComponent
  ],
   template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <mat-card class="w-full max-w-md">
        <mat-card-content class="p-8">
          
          <!-- Logo y Título -->
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <mat-icon class="text-white text-4xl">business</mat-icon>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 mb-2">Bienvenido a CoWorking</h1>
            <p class="text-gray-600">Inicia sesión para continuar</p>
          </div>

          <!-- Formulario -->
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            
            <div class="mb-4">
              <app-input
                label="Correo Electrónico"
                type="email"
                icon="email"
                placeholder="tu@email.com"
                formControlName="email"
                [errorMessage]="getErrorMessage('email')"
              ></app-input>
            </div>

            <div class="mb-4">
              <app-input
                label="Contraseña"
                type="password"
                icon="lock"
                placeholder="••••••••"
                formControlName="password"
                [errorMessage]="getErrorMessage('password')"
              ></app-input>
            </div>

            <!-- Recordarme y Olvidé contraseña -->
            <div class="flex items-center justify-between mb-6">
              <app-checkbox
                label="Recordarme"
                formControlName="remember"
              ></app-checkbox>
              
              <a routerLink="/recuperar-password" class="text-sm text-blue-600 hover:text-blue-700">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <!-- Botón de Login -->
            <button
              type="submit"
              mat-raised-button
              color="primary"
              class="w-full h-12 text-base"
              [disabled]="loginForm.invalid || loading"
            >
              <mat-icon *ngIf="!loading">login</mat-icon>
              <span *ngIf="loading">Iniciando sesión...</span>
              <span *ngIf="!loading">Iniciar Sesión</span>
            </button>

            <!-- Error message -->
            <div *ngIf="errorMessage" class="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div class="flex items-center gap-2 text-red-700">
                <mat-icon class="text-red-600">error</mat-icon>
                <span class="text-sm">{{ errorMessage }}</span>
              </div>
            </div>
          </form>

          <app-divider [spacing]="'lg'" class="my-6"></app-divider>

          <!-- Registro -->
          <div class="text-center">
            <p class="text-gray-600 text-sm mb-4">
              ¿No tienes una cuenta?
            </p>
            <button
              mat-stroked-button
              class="w-full"
              type="button"
              (click)="goToRegister()"
            >
              Crear cuenta
            </button>
          </div>

          <!-- Login Social (opcional) -->
          <div class="mt-6">
            <p class="text-center text-sm text-gray-500 mb-4">O continúa con</p>
            <div class="grid grid-cols-2 gap-3">
              <button
                mat-stroked-button
                class="flex items-center justify-center gap-2"
                (click)="loginWithGoogle()"
              >
                <img src="https://www.google.com/favicon.ico" alt="Google" class="w-5 h-5">
                Google
              </button>
              <button
                mat-stroked-button
                class="flex items-center justify-center gap-2"
                (click)="loginWithMicrosoft()"
              >
                <mat-icon>business</mat-icon>
                Microsoft
              </button>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });
  }

  getErrorMessage(field: string): string {
    const control = this.loginForm.get(field);
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control?.hasError('email')) {
      return 'Email inválido';
    }
    if (control?.hasError('minlength')) {
      return 'Mínimo 6 caracteres';
    }
    return '';
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { email } = this.loginForm.value;
    const normalizedEmail = (email || '').trim().toLowerCase();

    setTimeout(() => {
      this.loading = false;

      if (normalizedEmail === 'admin@admin') {
        this.router.navigate(['/admin/dashboard']);
        return;
      }
      if (normalizedEmail === 'user@user') {
        this.router.navigate(['/user/dashboard']);
        return;
      }

      this.errorMessage = 'Credenciales inválidas';
    }, 1000);
  }

  loginWithGoogle(): void {
    console.log('Login with Google');
  }

  loginWithMicrosoft(): void {
    console.log('Login with Microsoft');
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}