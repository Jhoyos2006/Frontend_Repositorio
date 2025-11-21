import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { BadgeComponent } from '../../atoms/Badge/Badge';

export interface MenuItem {
  label: string;
  route: string;
  icon: string;
  badge?: number;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatDividerModule,
    BadgeComponent
  ],
  template: `
    <div class="h-full bg-white border-r border-gray-200 flex flex-col">
      
      <!-- Header del Sidebar -->
      <div class="p-4 border-b border-gray-200">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <mat-icon class="text-white">business</mat-icon>
          </div>
          <div>
            <h3 class="font-bold text-gray-900">CoWorking</h3>
            <p class="text-xs text-gray-500">{{ userRole }}</p>
          </div>
        </div>
      </div>

      <!-- Navegación Principal -->
      <nav class="flex-1 overflow-y-auto py-4">
        <mat-nav-list>
          <ng-container *ngFor="let item of menuItems">
            
            <!-- Item sin hijos -->
            <a 
              *ngIf="!item.children"
              mat-list-item 
              [routerLink]="item.route"
              routerLinkActive="bg-blue-50 text-blue-600"
              class="mb-1 mx-2 rounded-lg"
            >
              <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
              <span matListItemTitle>{{ item.label }}</span>
              <span 
                *ngIf="item.badge && item.badge > 0"
                matListItemMeta
                class="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full"
              >
                {{ item.badge }}
              </span>
            </a>

            <!-- Item con hijos (submenu) -->
            <div *ngIf="item.children">
              <div 
                mat-list-item 
                class="mb-1 mx-2 rounded-lg cursor-pointer hover:bg-gray-100"
                (click)="toggleSubmenu(item)"
              >
                <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
                <span matListItemTitle>{{ item.label }}</span>
                <mat-icon matListItemMeta class="text-gray-400">
                  {{ isSubmenuOpen(item) ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </div>
              
              <!-- Submenu -->
              <div *ngIf="isSubmenuOpen(item)" class="ml-4">
                <a 
                  *ngFor="let child of item.children"
                  mat-list-item
                  [routerLink]="child.route"
                  routerLinkActive="bg-blue-50 text-blue-600"
                  class="mb-1 mx-2 rounded-lg text-sm"
                >
                  <mat-icon matListItemIcon class="text-lg">{{ child.icon }}</mat-icon>
                  <span matListItemTitle>{{ child.label }}</span>
                </a>
              </div>
            </div>
          </ng-container>
        </mat-nav-list>
      </nav>

      <!-- Footer del Sidebar -->
      <div class="p-4 border-t border-gray-200">
        <a 
          mat-list-item 
          routerLink="/ayuda"
          class="rounded-lg hover:bg-gray-100"
        >
          <mat-icon matListItemIcon class="text-gray-600">help</mat-icon>
          <span matListItemTitle class="text-gray-700">Ayuda y Soporte</span>
        </a>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100%;
    }
    
    mat-nav-list {
      padding-top: 0;
    }
  `]
})
export class SidebarComponent {
  @Input() userRole: string = 'Usuario';
  @Input() menuItems: MenuItem[] = [];
  
  @Output() itemClick = new EventEmitter<MenuItem>();

  private openSubmenus: Set<string> = new Set();

  toggleSubmenu(item: MenuItem): void {
    if (this.openSubmenus.has(item.label)) {
      this.openSubmenus.delete(item.label);
    } else {
      this.openSubmenus.add(item.label);
    }
  }

  isSubmenuOpen(item: MenuItem): boolean {
    return this.openSubmenus.has(item.label);
  }
}

// Configuraciones de menú por rol
export const MENU_USUARIO: MenuItem[] = [
  { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
  { label: 'Explorar Espacios', route: '/espacios', icon: 'search' },
  { label: 'Mis Reservas', route: '/mis-reservas', icon: 'event', badge: 0 },
  { label: 'Calendario', route: '/calendario', icon: 'calendar_today' },
  { label: 'Historial de Pagos', route: '/pagos', icon: 'payment' },
  { label: 'Mi Perfil', route: '/perfil', icon: 'person' }
];

export const MENU_ADMIN: MenuItem[] = [
  { label: 'Dashboard', route: '/admin/dashboard', icon: 'dashboard' },
  { 
    label: 'Gestión de Espacios', 
    route: '/admin/espacios', 
    icon: 'meeting_room',
    children: [
      { label: 'Todos los Espacios', route: '/admin/espacios', icon: 'list' },
      { label: 'Crear Espacio', route: '/admin/espacios/nuevo', icon: 'add' },
      { label: 'Categorías', route: '/admin/espacios/categorias', icon: 'category' }
    ]
  },
  { 
    label: 'Reservas', 
    route: '/admin/reservas', 
    icon: 'event',
    badge: 5
  },
  { 
    label: 'Usuarios', 
    route: '/admin/usuarios', 
    icon: 'group',
    children: [
      { label: 'Todos los Usuarios', route: '/admin/usuarios', icon: 'list' },
      { label: 'Afiliados', route: '/admin/usuarios/afiliados', icon: 'verified_user' },
      { label: 'Visitantes', route: '/admin/usuarios/visitantes', icon: 'person_outline' }
    ]
  },
  { label: 'Reportes', route: '/admin/reportes', icon: 'assessment' },
  { label: 'Configuración', route: '/admin/configuracion', icon: 'settings' }
];