import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule } from '@angular/material/dialog';
import { InputComponent } from '../../atoms/input/input';
import { AvatarComponent } from '../../atoms/Avatar/Avatar';
import { BadgeComponent } from '../../atoms/Badge/Badge';
import { ToggleComponent } from '../../atoms/Toggle/Toggle';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatDialogModule,
    RouterModule,
    InputComponent,
    AvatarComponent,
    BadgeComponent,
    ToggleComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="container mx-auto px-4 max-w-5xl">
        
        <!-- Header del Perfil -->
        <mat-card class="mb-6">
          <div class="p-6">
            <div class="flex items-center gap-6">
              <div class="relative">
                <app-avatar
                  [src]="user.foto"
                  [name]="user.nombre"
                  size="xl"
                  [showStatus]="true"
                  status="online"
                ></app-avatar>
                <button 
                  mat-mini-fab 
                  color="primary"
                  class="!absolute bottom-0 right-0"
                  (click)="uploadPhoto()"
                >
                  <mat-icon>camera_alt</mat-icon>
                </button>
              </div>
              
              <div class="flex-1">
                <h1 class="text-2xl font-bold text-gray-900 mb-1">{{ user.nombre }} {{ user.apellido }}</h1>
                <p class="text-gray-600 mb-2">{{ user.email }}</p>
                <div class="flex items-center gap-2">
                  <app-badge
                    [label]="user.rol === 'afiliado' ? 'Miembro Afiliado' : 'Visitante'"
                    [status]="user.rol === 'afiliado' ? 'disponible' : 'pendiente'"
                  ></app-badge>
                  <span class="text-sm text-gray-500">
                    Miembro desde {{ user.fechaRegistro | date:'MMMM yyyy' }}
                  </span>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                <button mat-stroked-button color="primary" routerLink="/user/dashboard">
                  <mat-icon>arrow_back</mat-icon>
                  Volver al dashboard
                </button>
                <button mat-stroked-button (click)="editMode = !editMode">
                  <mat-icon>edit</mat-icon>
                  {{ editMode ? 'Cancelar' : 'Editar Perfil' }}
                </button>
              </div>
            </div>
          </div>
        </mat-card>

        <!-- Tabs -->
        <mat-tab-group>
          
          <!-- Información Personal -->
          <mat-tab label="Información Personal">
            <mat-card class="mt-6">
              <div class="p-6">
                <form [formGroup]="personalForm">
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <app-input
                        label="Nombre"
                        icon="person"
                        formControlName="nombre"
                        [disabled]="!editMode"
                      ></app-input>
                    </div>
                    <div>
                      <app-input
                        label="Apellido"
                        icon="person"
                        formControlName="apellido"
                        [disabled]="!editMode"
                      ></app-input>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <app-input
                        label="Correo Electrónico"
                        type="email"
                        icon="email"
                        formControlName="email"
                        [disabled]="!editMode"
                      ></app-input>
                    </div>
                    <div>
                      <app-input
                        label="Teléfono"
                        type="tel"
                        icon="phone"
                        formControlName="telefono"
                        [disabled]="!editMode"
                      ></app-input>
                    </div>
                  </div>

                  <div class="mb-6">
                    <app-input
                      label="Empresa"
                      icon="business"
                      formControlName="empresa"
                      [disabled]="!editMode"
                    ></app-input>
                  </div>

                  <div *ngIf="editMode" class="flex justify-end gap-3">
                    <button mat-button (click)="cancelEdit()">Cancelar</button>
                    <button mat-raised-button color="primary" (click)="savePersonal()">
                      Guardar Cambios
                    </button>
                  </div>
                </form>
              </div>
            </mat-card>
          </mat-tab>

          <!-- Seguridad -->
          <mat-tab label="Seguridad">
            <mat-card class="mt-6">
              <div class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Cambiar Contraseña</h3>
                
                <form [formGroup]="passwordForm">
                  <div class="mb-4">
                    <app-input
                      label="Contraseña Actual"
                      type="password"
                      icon="lock"
                      formControlName="currentPassword"
                    ></app-input>
                  </div>

                  <div class="mb-4">
                    <app-input
                      label="Nueva Contraseña"
                      type="password"
                      icon="lock"
                      formControlName="newPassword"
                    ></app-input>
                  </div>

                  <div class="mb-6">
                    <app-input
                      label="Confirmar Nueva Contraseña"
                      type="password"
                      icon="lock"
                      formControlName="confirmPassword"
                    ></app-input>
                  </div>

                  <button mat-raised-button color="primary" (click)="changePassword()">
                    Actualizar Contraseña
                  </button>
                </form>

                <div class="border-t border-gray-200 mt-8 pt-8">
                  <h3 class="text-lg font-semibold text-gray-900 mb-4">Autenticación de Dos Factores</h3>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-gray-700 font-medium">Activar 2FA</p>
                      <p class="text-sm text-gray-500">Agrega una capa extra de seguridad</p>
                    </div>
                    <app-toggle [(ngModel)]="twoFactorEnabled"></app-toggle>
                  </div>
                </div>
              </div>
            </mat-card>
          </mat-tab>

          <!-- Notificaciones -->
          <mat-tab label="Notificaciones">
            <mat-card class="mt-6">
              <div class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-6">Preferencias de Notificaciones</h3>
                
                <div class="space-y-6">
                  <div class="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p class="font-medium text-gray-900">Confirmaciones de Reserva</p>
                      <p class="text-sm text-gray-500">Recibe confirmación cuando reserves un espacio</p>
                    </div>
                    <app-toggle [(ngModel)]="notifications.reservations"></app-toggle>
                  </div>

                  <div class="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p class="font-medium text-gray-900">Recordatorios</p>
                      <p class="text-sm text-gray-500">Recibe recordatorios antes de tus reservas</p>
                    </div>
                    <app-toggle [(ngModel)]="notifications.reminders"></app-toggle>
                  </div>

                  <div class="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p class="font-medium text-gray-900">Promociones</p>
                      <p class="text-sm text-gray-500">Ofertas especiales y descuentos</p>
                    </div>
                    <app-toggle [(ngModel)]="notifications.promotions"></app-toggle>
                  </div>

                  <div class="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p class="font-medium text-gray-900">Newsletter</p>
                      <p class="text-sm text-gray-500">Noticias y actualizaciones mensuales</p>
                    </div>
                    <app-toggle [(ngModel)]="notifications.newsletter"></app-toggle>
                  </div>
                </div>

                <div class="mt-6">
                  <button mat-raised-button color="primary" (click)="saveNotifications()">
                    Guardar Preferencias
                  </button>
                </div>
              </div>
            </mat-card>
          </mat-tab>

          <!-- Membresía -->
          <mat-tab label="Membresía">
            <mat-card class="mt-6">
              <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                  <div>
                    <h3 class="text-lg font-semibold text-gray-900">Plan Actual</h3>
                    <p class="text-gray-600">{{ user.rol === 'afiliado' ? 'Membresía Mensual' : 'Sin Membresía' }}</p>
                  </div>
                  <app-badge
                    [label]="user.rol === 'afiliado' ? 'Activo' : 'Inactivo'"
                    [status]="user.rol === 'afiliado' ? 'disponible' : 'cancelado'"
                  ></app-badge>
                </div>

                <div *ngIf="user.rol === 'afiliado'" class="bg-blue-50 rounded-lg p-6 mb-6">
                  <div class="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <p class="text-3xl font-bold text-blue-600">15</p>
                      <p class="text-sm text-gray-600">Reservas este mes</p>
                    </div>
                    <div>
                      <p class="text-3xl font-bold text-blue-600">$450</p>
                      <p class="text-sm text-gray-600">Ahorrado</p>
                    </div>
                    <div>
                      <p class="text-3xl font-bold text-blue-600">20%</p>
                      <p class="text-sm text-gray-600">Descuento</p>
                    </div>
                  </div>
                </div>

                <div class="border-t border-gray-200 pt-6">
                  <h4 class="font-semibold text-gray-900 mb-4">Beneficios de la Membresía</h4>
                  <ul class="space-y-3">
                    <li class="flex items-start gap-3">
                      <mat-icon class="text-green-600">check_circle</mat-icon>
                      <span class="text-gray-700">20% de descuento en todas las reservas</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <mat-icon class="text-green-600">check_circle</mat-icon>
                      <span class="text-gray-700">Acceso prioritario a nuevos espacios</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <mat-icon class="text-green-600">check_circle</mat-icon>
                      <span class="text-gray-700">Cancelación gratuita hasta 2 horas antes</span>
                    </li>
                    <li class="flex items-start gap-3">
                      <mat-icon class="text-green-600">check_circle</mat-icon>
                      <span class="text-gray-700">Soporte premium 24/7</span>
                    </li>
                  </ul>

                  <div class="mt-6">
                    <button 
                      *ngIf="user.rol !== 'afiliado'"
                      mat-raised-button 
                      color="primary"
                      (click)="upgradeMembership()"
                    >
                      Hacerse Afiliado
                    </button>
                    <button 
                      *ngIf="user.rol === 'afiliado'"
                      mat-stroked-button 
                      color="warn"
                      (click)="cancelMembership()"
                    >
                      Cancelar Membresía
                    </button>
                  </div>
                </div>
              </div>
            </mat-card>
          </mat-tab>
        </mat-tab-group>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  editMode = false;
  twoFactorEnabled = false;
  
  user = {
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan.perez@email.com',
    telefono: '+57 300 123 4567',
    empresa: 'Tech Solutions',
    rol: 'afiliado',
    foto: '',
    fechaRegistro: new Date('2024-01-15')
  };

  notifications = {
    reservations: true,
    reminders: true,
    promotions: false,
    newsletter: true
  };

  personalForm: FormGroup;
  passwordForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.personalForm = this.fb.group({
      nombre: [this.user.nombre, Validators.required],
      apellido: [this.user.apellido, Validators.required],
      email: [this.user.email, [Validators.required, Validators.email]],
      telefono: [this.user.telefono],
      empresa: [this.user.empresa]
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Cargar datos del usuario
  }

  uploadPhoto(): void {
    console.log('Upload photo');
  }

  savePersonal(): void {
    if (this.personalForm.valid) {
      console.log('Guardar datos personales:', this.personalForm.value);
      this.editMode = false;
    }
  }

  cancelEdit(): void {
    this.editMode = false;
    this.personalForm.patchValue(this.user);
  }

  changePassword(): void {
    if (this.passwordForm.valid) {
      console.log('Cambiar contraseña');
      this.passwordForm.reset();
    }
  }

  saveNotifications(): void {
    console.log('Guardar notificaciones:', this.notifications);
  }

  upgradeMembership(): void {
    console.log('Upgrade to member');
  }

  cancelMembership(): void {
    console.log('Cancel membership');
  }
}