import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AvatarComponent } from '../../atoms/Avatar/Avatar';
import { BadgeComponent } from '../../atoms/Badge/Badge';

export interface User {
  id: number;
  nombre: string;
  email: string;
  rol: 'administrador' | 'afiliado' | 'visitante';
  foto?: string;
  telefono?: string;
  activo: boolean;
  fechaRegistro?: Date;
}

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    AvatarComponent,
    BadgeComponent,
    MatDividerModule
  ],
  template: `
    <mat-card class="hover:shadow-lg transition-shadow duration-300">
      <mat-card-content class="p-4">
        <div class="flex items-start justify-between">
          <!-- Avatar y Info -->
          <div class="flex items-center gap-3 flex-1">
            <app-avatar
              [src]="user.foto"
              [name]="user.nombre"
              size="lg"
              [showStatus]="true"
              [status]="user.activo ? 'online' : 'offline'"
            ></app-avatar>

            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900">{{ user.nombre }}</h3>
              <p class="text-sm text-gray-500">{{ user.email }}</p>
              <div class="flex items-center gap-2 mt-1">
                <app-badge
                  [label]="getRolLabel(user.rol)"
                  [status]="getRolStatus(user.rol)"
                  size="small"
                ></app-badge>
                <app-badge
                  *ngIf="!user.activo"
                  label="Inactivo"
                  status="cancelado"
                  size="small"
                ></app-badge>
              </div>
            </div>
          </div>

          <!-- Menú de acciones -->
          <button mat-icon-button [matMenuTriggerFor]="menu">
            <mat-icon>more_vert</mat-icon>
          </button>
          <mat-menu #menu="matMenu">
            <button mat-menu-item (click)="onViewProfile()">
              <mat-icon>visibility</mat-icon>
              <span>Ver Perfil</span>
            </button>
            <button mat-menu-item (click)="onEdit()">
              <mat-icon>edit</mat-icon>
              <span>Editar</span>
            </button>
            <button mat-menu-item (click)="onToggleStatus()">
              <mat-icon>{{ user.activo ? 'block' : 'check_circle' }}</mat-icon>
              <span>{{ user.activo ? 'Desactivar' : 'Activar' }}</span>
            </button>
            <mat-divider></mat-divider>
            <button mat-menu-item (click)="onDelete()" class="text-red-600">
              <mat-icon class="text-red-600">delete</mat-icon>
              <span>Eliminar</span>
            </button>
          </mat-menu>
        </div>

        <!-- Info adicional (expandible) -->
        <div *ngIf="showDetails" class="mt-4 pt-4 border-t border-gray-200">
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p class="text-gray-500">Teléfono</p>
              <p class="font-medium">{{ user.telefono || 'No disponible' }}</p>
            </div>
            <div>
              <p class="text-gray-500">Registro</p>
              <p class="font-medium">{{ user.fechaRegistro | date:'short' }}</p>
            </div>
          </div>
        </div>

        <!-- Botón expandir -->
        <button
          *ngIf="expandable"
          mat-button
          class="w-full mt-3"
          (click)="toggleDetails()"
        >
          <mat-icon>{{ showDetails ? 'expand_less' : 'expand_more' }}</mat-icon>
          {{ showDetails ? 'Menos detalles' : 'Más detalles' }}
        </button>
      </mat-card-content>
    </mat-card>
  `
})
export class UserCardComponent {
  @Input() user!: User;
  @Input() expandable: boolean = true;
  @Output() viewProfile = new EventEmitter<User>();
  @Output() edit = new EventEmitter<User>();
  @Output() delete = new EventEmitter<User>();
  @Output() toggleStatus = new EventEmitter<User>();

  showDetails: boolean = false;

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }

  onViewProfile(): void {
    this.viewProfile.emit(this.user);
  }

  onEdit(): void {
    this.edit.emit(this.user);
  }

  onDelete(): void {
    this.delete.emit(this.user);
  }

  onToggleStatus(): void {
    this.toggleStatus.emit(this.user);
  }

  getRolLabel(rol: string): string {
    const labels: { [key: string]: string } = {
      'administrador': 'Admin',
      'afiliado': 'Afiliado',
      'visitante': 'Visitante'
    };
    return labels[rol] || rol;
  }

  getRolStatus(rol: string): 'disponible' | 'ocupado' | 'reservado' | 'pendiente' | 'cancelado' {
    const statusMap: { [key: string]: any } = {
      'administrador': 'reservado',
      'afiliado': 'disponible',
      'visitante': 'pendiente'
    };
    return statusMap[rol] || 'pendiente';
  }
}