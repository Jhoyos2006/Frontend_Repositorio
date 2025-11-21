import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { AvatarComponent } from '../../atoms/Avatar/Avatar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatBadgeModule,
    AvatarComponent,
    MatDividerModule
  ],
  template: `
    <mat-toolbar class="bg-white shadow-md fixed top-0 left-0 right-0 z-50 h-16">
      <div class="container mx-auto flex items-center justify-between px-4">
        
        <!-- Logo y Menú Toggle -->
        <div class="flex items-center gap-4">
          <button 
            mat-icon-button 
            (click)="onMenuToggle()"
            class="lg:hidden"
          >
            <mat-icon>menu</mat-icon>
          </button>
          
          <a routerLink="/" class="flex items-center gap-2 no-underline">
            <mat-icon class="text-blue-600 text-3xl">business</mat-icon>
            <span class="text-xl font-bold text-gray-900 hidden sm:block">CoWorking</span>
          </a>
        </div>

        <!-- Navegación Desktop -->
        <nav class="hidden lg:flex items-center gap-1">
          <a 
            *ngFor="let item of menuItems"
            [routerLink]="item.route"
            routerLinkActive="text-blue-600 bg-blue-50"
            class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors no-underline flex items-center gap-2"
          >
            <mat-icon>{{ item.icon }}</mat-icon>
            <span>{{ item.label }}</span>
          </a>
        </nav>

        <!-- Acciones del Usuario -->
        <div class="flex items-center gap-2">
          
          <!-- Notificaciones -->
          <button 
            mat-icon-button 
            [matMenuTriggerFor]="notificationsMenu"
            [matBadge]="notificationCount"
            [matBadgeHidden]="notificationCount === 0"
            matBadgeColor="warn"
            matBadgeSize="small"
          >
            <mat-icon>notifications</mat-icon>
          </button>

          <mat-menu #notificationsMenu="matMenu" class="w-80">
            <div class="px-4 py-3 border-b border-gray-200">
              <h3 class="font-semibold text-gray-900">Notificaciones</h3>
            </div>
            <div class="max-h-96 overflow-y-auto">
              <button 
                *ngFor="let notif of notifications"
                mat-menu-item 
                class="whitespace-normal h-auto py-3"
                (click)="onNotificationClick(notif)"
              >
                <div class="flex gap-3">
                  <mat-icon [class]="getNotificationIconClass(notif.tipo)">
                    {{ getNotificationIcon(notif.tipo) }}
                  </mat-icon>
                  <div class="flex-1">
                    <p class="text-sm font-medium text-gray-900">{{ notif.titulo }}</p>
                    <p class="text-xs text-gray-500">{{ notif.mensaje }}</p>
                    <p class="text-xs text-gray-400 mt-1">{{ notif.fecha | date:'short' }}</p>
                  </div>
                </div>
              </button>
              <button 
                *ngIf="notifications.length === 0"
                mat-menu-item
                disabled
              >
                <span class="text-gray-500">No hay notificaciones</span>
              </button>
            </div>
            <div class="px-4 py-2 border-t border-gray-200">
              <button mat-button color="primary" class="w-full" (click)="onViewAllNotifications()">
                Ver todas
              </button>
            </div>
          </mat-menu>

          <!-- Perfil de Usuario -->
          <button mat-button [matMenuTriggerFor]="userMenu" class="flex items-center gap-2">
            <app-avatar
              [src]="currentUser?.foto"
              [name]="currentUser?.nombre || 'Usuario'"
              size="sm"
              [showStatus]="false"
            ></app-avatar>
            <span class="hidden md:block text-sm font-medium">{{ currentUser?.nombre }}</span>
            <mat-icon class="text-gray-400">arrow_drop_down</mat-icon>
          </button>

          <mat-menu #userMenu="matMenu">
            <div class="px-4 py-3 border-b border-gray-200">
              <p class="font-semibold text-gray-900">{{ currentUser?.nombre }}</p>
              <p class="text-sm text-gray-500">{{ currentUser?.email }}</p>
            </div>
            <button mat-menu-item routerLink="/perfil">
              <mat-icon>person</mat-icon>
              <span>Mi Perfil</span>
            </button>
            <button mat-menu-item routerLink="/mis-reservas">
              <mat-icon>event</mat-icon>
              <span>Mis Reservas</span>
            </button>
            <button mat-menu-item routerLink="/pagos">
              <mat-icon>payment</mat-icon>
              <span>Pagos</span>
            </button>
            <button mat-menu-item routerLink="/configuracion">
              <mat-icon>settings</mat-icon>
              <span>Configuración</span>
            </button>
            <mat-divider></mat-divider>
            <button mat-menu-item (click)="onLogout()" class="text-red-600">
              <mat-icon class="text-red-600">logout</mat-icon>
              <span>Cerrar Sesión</span>
            </button>
          </mat-menu>
        </div>
      </div>
    </mat-toolbar>
    
    <!-- Spacer para compensar el header fijo -->
    <div class="h-16"></div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeaderComponent {
  @Input() currentUser: any = null;
  @Input() notifications: any[] = [];
  @Input() menuItems: any[] = [
    { label: 'Inicio', route: '/dashboard', icon: 'home' },
    { label: 'Espacios', route: '/espacios', icon: 'meeting_room' },
    { label: 'Mis Reservas', route: '/mis-reservas', icon: 'event' },
    { label: 'Calendario', route: '/calendario', icon: 'calendar_today' }
  ];

  @Output() menuToggle = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
  @Output() notificationClick = new EventEmitter<any>();
  @Output() viewAllNotifications = new EventEmitter<void>();

  get notificationCount(): number {
    return this.notifications.filter(n => !n.leida).length;
  }

  onMenuToggle(): void {
    this.menuToggle.emit();
  }

  onLogout(): void {
    this.logout.emit();
  }

  onNotificationClick(notification: any): void {
    this.notificationClick.emit(notification);
  }

  onViewAllNotifications(): void {
    this.viewAllNotifications.emit();
  }

  getNotificationIcon(tipo: string): string {
    const icons: { [key: string]: string } = {
      'reserva': 'event',
      'pago': 'payment',
      'recordatorio': 'notifications',
      'cancelacion': 'cancel',
      'confirmacion': 'check_circle'
    };
    return icons[tipo] || 'info';
  }

  getNotificationIconClass(tipo: string): string {
    const classes: { [key: string]: string } = {
      'reserva': 'text-blue-600',
      'pago': 'text-green-600',
      'recordatorio': 'text-yellow-600',
      'cancelacion': 'text-red-600',
      'confirmacion': 'text-green-600'
    };
    return classes[tipo] || 'text-gray-600';
  }
}