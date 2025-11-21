import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { InputComponent } from '../../atoms/input/input';
import { SelectComponent } from '../../atoms/Select/Select';
import { CheckboxComponent } from '../../atoms/Checkbox/Checkbox';
import { CreateUserRequest, UserService } from '../../../core/service/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatStepperModule,
    MatSnackBarModule,
    InputComponent,
    SelectComponent,
    CheckboxComponent
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <mat-card class="w-full max-w-2xl">
        <mat-card-content class="p-8">
          
          <!-- Logo y Título -->
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <mat-icon class="text-white text-4xl">business</mat-icon>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 mb-2">Crear Cuenta</h1>
            <p class="text-gray-600">Únete a nuestra comunidad de profesionales</p>
          </div>

          <!-- Stepper -->
          <mat-stepper [linear]="true" #stepper>
            
            <!-- Paso 1: Información Personal -->
            <mat-step [stepControl]="personalForm">
              <ng-template matStepLabel>Información Personal</ng-template>
              
              <form [formGroup]="personalForm" class="mt-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <app-input
                      label="Nombre"
                      type="text"
                      icon="person"
                      placeholder="Tu nombre"
                      formControlName="nombre"
                      [errorMessage]="getError('personalForm', 'nombre')"
                      [required]="true"
                    ></app-input>
                  </div>
                  
                  <div>
                    <app-input
                      label="Apellido"
                      type="text"
                      icon="person"
                      placeholder="Tu apellido"
                      formControlName="apellido"
                      [errorMessage]="getError('personalForm', 'apellido')"
                      [required]="true"
                    ></app-input>
                  </div>
                </div>

                <div class="mb-4">
                  <app-input
                    label="Correo Electrónico"
                    type="email"
                    icon="email"
                    placeholder="tu@email.com"
                    formControlName="email"
                    [errorMessage]="getError('personalForm', 'email')"
                    [required]="true"
                  ></app-input>
                </div>

                <div class="mb-4">
                  <app-input
                    label="Teléfono"
                    type="tel"
                    icon="phone"
                    placeholder="+57 300 123 4567"
                    formControlName="telefono"
                    [errorMessage]="getError('personalForm', 'telefono')"
                  ></app-input>
                </div>

                <div class="flex justify-end gap-2 mt-6">
                  <button mat-raised-button color="primary" matStepperNext>
                    Siguiente
                    <mat-icon>arrow_forward</mat-icon>
                  </button>
                </div>
              </form>
            </mat-step>

            <!-- Paso 2: Tipo de Usuario -->
            <mat-step [stepControl]="tipoForm">
              <ng-template matStepLabel>Tipo de Usuario</ng-template>
              
              <form [formGroup]="tipoForm" class="mt-6">
                <div class="mb-6">
                  <label class="block text-sm font-medium text-gray-700 mb-4">
                    ¿Cómo planeas usar CoWorking?
                  </label>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <!-- Visitante -->
                    <div 
                      (click)="selectTipo('visitante')"
                      [class.ring-2]="tipoForm.get('tipo')?.value === 'visitante'"
                      [class.ring-blue-500]="tipoForm.get('tipo')?.value === 'visitante'"
                      class="border-2 border-gray-200 rounded-lg p-6 cursor-pointer hover:border-blue-300 transition"
                    >
                      <div class="flex items-start gap-4">
                        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <mat-icon class="text-blue-600">person</mat-icon>
                        </div>
                        <div>
                          <h3 class="font-bold text-gray-900 mb-1">Visitante</h3>
                          <p class="text-sm text-gray-600">Uso ocasional, pago por reserva</p>
                        </div>
                      </div>
                    </div>

                    <!-- Afiliado -->
                    <div 
                      (click)="selectTipo('afiliado')"
                      [class.ring-2]="tipoForm.get('tipo')?.value === 'afiliado'"
                      [class.ring-blue-500]="tipoForm.get('tipo')?.value === 'afiliado'"
                      class="border-2 border-gray-200 rounded-lg p-6 cursor-pointer hover:border-blue-300 transition"
                    >
                      <div class="flex items-start gap-4">
                        <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <mat-icon class="text-purple-600">verified_user</mat-icon>
                        </div>
                        <div>
                          <h3 class="font-bold text-gray-900 mb-1">Afiliado</h3>
                          <p class="text-sm text-gray-600">Membresía mensual con beneficios</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Empresa (opcional) -->
                <div *ngIf="tipoForm.get('tipo')?.value === 'afiliado'" class="mb-4">
                  <app-input
                    label="Empresa (Opcional)"
                    type="text"
                    icon="business"
                    placeholder="Nombre de tu empresa"
                    formControlName="empresa"
                  ></app-input>
                </div>

                <div class="flex justify-between gap-2 mt-6">
                  <button mat-button matStepperPrevious>
                    <mat-icon>arrow_back</mat-icon>
                    Atrás
                  </button>
                  <button mat-raised-button color="primary" matStepperNext [disabled]="!tipoForm.get('tipo')?.value">
                    Siguiente
                    <mat-icon>arrow_forward</mat-icon>
                  </button>
                </div>
              </form>
            </mat-step>

            <!-- Paso 3: Contraseña -->
            <mat-step [stepControl]="passwordForm">
              <ng-template matStepLabel>Contraseña</ng-template>
              
              <form [formGroup]="passwordForm" class="mt-6">
                <div class="mb-4">
                  <app-input
                    label="Contraseña"
                    type="password"
                    icon="lock"
                    placeholder="••••••••"
                    formControlName="password"
                    [errorMessage]="getError('passwordForm', 'password')"
                    [required]="true"
                    hint="Mínimo 8 caracteres"
                  ></app-input>
                </div>

                <div class="mb-4">
                  <app-input
                    label="Confirmar Contraseña"
                    type="password"
                    icon="lock"
                    placeholder="••••••••"
                    formControlName="confirmPassword"
                    [errorMessage]="passwordsMatch() ? '' : 'Las contraseñas no coinciden'"
                    [required]="true"
                  ></app-input>
                </div>

                <!-- Password strength indicator -->
                <div class="mb-6">
                  <div class="flex gap-1 mb-2">
                    <div *ngFor="let i of [1,2,3,4]" 
                         class="h-1 flex-1 rounded"
                         [class.bg-red-500]="passwordStrength >= 1 && i <= passwordStrength"
                         [class.bg-yellow-500]="passwordStrength >= 2 && i <= passwordStrength"
                         [class.bg-green-500]="passwordStrength >= 3 && i <= passwordStrength"
                         [class.bg-gray-200]="i > passwordStrength">
                    </div>
                  </div>
                  <p class="text-xs text-gray-500">Seguridad: {{ getPasswordStrengthText() }}</p>
                </div>

                <div class="mb-6">
                  <app-checkbox
                    label="Acepto los términos y condiciones"
                    formControlName="acceptTerms"
                  ></app-checkbox>
                </div>

                <div class="flex justify-between gap-2 mt-6">
                  <button mat-button matStepperPrevious>
                    <mat-icon>arrow_back</mat-icon>
                    Atrás
                  </button>
                  <button 
                    mat-raised-button 
                    color="primary"
                    (click)="onSubmit()"
                    [disabled]="!isFormValid() || loading"
                  >
                    <span *ngIf="!loading">Crear Cuenta</span>
                    <span *ngIf="loading">Creando...</span>
                  </button>
                </div>
              </form>
            </mat-step>
          </mat-stepper>

          <!-- Ya tienes cuenta -->
          <div class="text-center mt-6 pt-6 border-t border-gray-200">
            <p class="text-gray-600 text-sm">
              ¿Ya tienes una cuenta?
              <a routerLink="/login" class="text-blue-600 hover:text-blue-700 font-medium ml-1">
                Inicia sesión
              </a>
            </p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class RegisterComponent {
  personalForm: FormGroup;
  tipoForm: FormGroup;
  passwordForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.personalForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['']
    });

    this.tipoForm = this.fb.group({
      tipo: ['', Validators.required],
      empresa: ['']
    });

    this.passwordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue]
    });
  }

  selectTipo(tipo: string): void {
    this.tipoForm.patchValue({ tipo });
  }

  get passwordStrength(): number {
    const password = this.passwordForm.get('password')?.value || '';
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return strength;
  }

  getPasswordStrengthText(): string {
    const texts = ['Muy débil', 'Débil', 'Media', 'Fuerte', 'Muy fuerte'];
    return texts[this.passwordStrength] || 'Muy débil';
  }

  passwordsMatch(): boolean {
    const password = this.passwordForm.get('password')?.value;
    const confirm = this.passwordForm.get('confirmPassword')?.value;
    return !confirm || password === confirm;
  }

  getError(form: string, field: string): string {
    const formGroup = (this as any)[form] as FormGroup;
    const control = formGroup.get(field);
    
    if (control?.hasError('required')) return 'Este campo es requerido';
    if (control?.hasError('email')) return 'Email inválido';
    if (control?.hasError('minlength')) return 'Mínimo 8 caracteres';
    return '';
  }

  isFormValid(): boolean {
    return this.personalForm.valid && 
           this.tipoForm.valid && 
           this.passwordForm.valid && 
           this.passwordsMatch();
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.loading = true;
      
      const userData: CreateUserRequest = {
        nombre: this.personalForm.get('nombre')?.value,
        apellido: this.personalForm.get('apellido')?.value,
        email: this.personalForm.get('email')?.value,
        username: this.personalForm.get('email')?.value, // Usar email como username por defecto
        password: this.passwordForm.get('password')?.value,
        rol: this.tipoForm.get('tipo')?.value === 'afiliado' ? 'AFFILIATE' : 'VISITOR',
        status: 'ACTIVE'
      };
      
      this.userService.createUser(userData).subscribe({
        next: (response) => {
          this.loading = false;
          this.snackBar.open('¡Registro exitoso! Por favor inicia sesión.', 'Cerrar', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/login']);
        },
        error: (error) => {
          this.loading = false;
          console.error('Error en el registro:', error);
          let errorMessage = 'Error al registrar el usuario. Por favor intenta de nuevo.';
          
          if (error.status === 400) {
            errorMessage = error.error?.message || 'El correo electrónico ya está en uso.';
          }
          
          this.snackBar.open(errorMessage, 'Cerrar', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
}