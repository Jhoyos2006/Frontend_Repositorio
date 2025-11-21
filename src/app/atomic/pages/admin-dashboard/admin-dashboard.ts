import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { BadgeComponent } from '../../atoms/Badge/Badge';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    BadgeComponent
  ],
  template: `
    <div class="p-6 bg-gray-50 min-h-screen">
      
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Dashboard Administrativo
        </h1>
        <p class="text-gray-600">
          Vista general del sistema
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <!-- Total Espacios -->
        <mat-card class="hover:shadow-lg transition-shadow">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Total Espacios</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.totalSpaces }}</h3>
                <p class="text-sm text-green-600 mt-2">{{ stats.availableSpaces }} disponibles</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-blue-600">meeting_room</mat-icon>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Reservas Hoy -->
        <mat-card class="hover:shadow-lg transition-shadow">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Reservas Hoy</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.todayReservations }}</h3>
                <p class="text-sm text-blue-600 mt-2">{{ stats.pendingReservations }} pendientes</p>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-green-600">event</mat-icon>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Usuarios Activos -->
        <mat-card class="hover:shadow-lg transition-shadow">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Usuarios Activos</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.activeUsers }}</h3>
                <p class="text-sm text-purple-600 mt-2">{{ stats.newUsersThisMonth }} nuevos este mes</p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-purple-600">group</mat-icon>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Ingresos del Mes -->
        <mat-card class="hover:shadow-lg transition-shadow">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Ingresos del Mes</p>
                <h3 class="text-3xl font-bold text-gray-900">\${{ stats.monthlyRevenue }}</h3>
                <div class="flex items-center text-sm mt-2">
                  <mat-icon class="text-green-500 text-sm">trending_up</mat-icon>
                  <span class="text-green-500 font-medium ml-1">+15%</span>
                </div>
              </div>
              <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-yellow-600">attach_money</mat-icon>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Reservas Recientes -->
        <div class="lg:col-span-2">
          <mat-card>
            <mat-card-header class="p-4 border-b border-gray-200">
              <div class="flex items-center justify-between w-full">
                <h2 class="text-xl font-bold text-gray-900">Reservas Recientes</h2>
                <button mat-button color="primary" routerLink="/admin/reservas">
                  Ver todas
                </button>
              </div>
            </mat-card-header>
            <mat-card-content class="p-0">
              <table mat-table [dataSource]="recentReservations" class="w-full">
                
                <!-- Espacio Column -->
                <ng-container matColumnDef="espacio">
                  <th mat-header-cell *matHeaderCellDef class="font-semibold">Espacio</th>
                  <td mat-cell *matCellDef="let element">{{ element.espacio }}</td>
                </ng-container>

                <!-- Usuario Column -->
                <ng-container matColumnDef="usuario">
                  <th mat-header-cell *matHeaderCellDef class="font-semibold">Usuario</th>
                  <td mat-cell *matCellDef="let element">{{ element.usuario }}</td>
                </ng-container>

                <!-- Fecha Column -->
                <ng-container matColumnDef="fecha">
                  <th mat-header-cell *matHeaderCellDef class="font-semibold">Fecha</th>
                  <td mat-cell *matCellDef="let element">{{ element.fecha | date:'short' }}</td>
                </ng-container>

                <!-- Estado Column -->
                <ng-container matColumnDef="estado">
                  <th mat-header-cell *matHeaderCellDef class="font-semibold">Estado</th>
                  <td mat-cell *matCellDef="let element">
                    <app-badge
                      [label]="element.estado"
                      [status]="getBadgeStatus(element.estado)"
                      size="small"
                    ></app-badge>
                  </td>
                </ng-container>

                <!-- Precio Column -->
                <ng-container matColumnDef="precio">
                  <th mat-header-cell *matHeaderCellDef class="font-semibold">Precio</th>
                  <td mat-cell *matCellDef="let element" class="font-medium">
                    \${{ element.precio }}
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;" 
                    class="hover:bg-gray-50 cursor-pointer"></tr>
              </table>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Acciones Rápidas y Estadísticas -->
        <div class="space-y-6">
          
          <!-- Acciones Rápidas -->
          <mat-card>
            <mat-card-content class="p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
              <div class="space-y-3">
                <button 
                  mat-stroked-button 
                  class="w-full justify-start"
                  routerLink="/admin/espacios/nuevo"
                >
                  <mat-icon>add</mat-icon>
                  Agregar Espacio
                </button>
                <button 
                  mat-stroked-button 
                  class="w-full justify-start"
                  routerLink="/admin/configuracion"
                >
                  <mat-icon>settings</mat-icon>
                  Configuración
                </button>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Ocupación -->
          <mat-card>
            <mat-card-content class="p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Ocupación Hoy</h3>
              
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600">Salas de Reuniones</span>
                    <span class="font-medium">75%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" style="width: 75%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600">Escritorios</span>
                    <span class="font-medium">60%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-green-600 h-2 rounded-full" style="width: 60%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600">Oficinas</span>
                    <span class="font-medium">90%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-yellow-600 h-2 rounded-full" style="width: 90%"></div>
                  </div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  stats = {
    totalSpaces: 45,
    availableSpaces: 28,
    todayReservations: 23,
    pendingReservations: 5,
    activeUsers: 156,
    newUsersThisMonth: 12,
    monthlyRevenue: 15420
  };

  displayedColumns: string[] = ['espacio', 'usuario', 'fecha', 'estado', 'precio'];
  recentReservations: any[] = [];

  ngOnInit(): void {
    this.loadRecentReservations();
  }

  loadRecentReservations(): void {
    this.recentReservations = [
      {
        id: 1,
        espacio: 'Sala A',
        usuario: 'Juan Pérez',
        fecha: new Date(),
        estado: 'confirmada',
        precio: 100
      },
      {
        id: 2,
        espacio: 'Escritorio 5',
        usuario: 'María García',
        fecha: new Date(),
        estado: 'pendiente',
        precio: 50
      },
      {
        id: 3,
        espacio: 'Oficina 3',
        usuario: 'Carlos López',
        fecha: new Date(),
        estado: 'confirmada',
        precio: 150
      },
      {
        id: 4,
        espacio: 'Auditorio',
        usuario: 'Ana Martínez',
        fecha: new Date(),
        estado: 'pendiente',
        precio: 200
      }
    ];
  }

  getBadgeStatus(estado: string): 'disponible' | 'ocupado' | 'reservado' | 'pendiente' | 'cancelado' {
    const statusMap: { [key: string]: any } = {
      'confirmada': 'disponible',
      'pendiente': 'pendiente',
      'cancelada': 'cancelado'
    };
    return statusMap[estado] || 'pendiente';
  }
}