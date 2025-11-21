import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BadgeComponent } from '../../atoms/Badge/Badge';
import { SpinnerComponent } from '../../atoms/Spiner/Spiner';
import { SpaceCardComponent, Space } from '../../molecules/space-card/space-card';
import { ReservationCardComponent, Reservation } from '../../molecules/reservation-card/reservation-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    BadgeComponent,
    SpinnerComponent,
    SpaceCardComponent,
    ReservationCardComponent
  ],
  template: `
    <div class="p-6 bg-gray-50 min-h-screen">
      
      <!-- Bienvenida -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          ¡Bienvenido de nuevo, {{ userName }}! 👋
        </h1>
        <p class="text-gray-600">
          Aquí está un resumen de tu actividad
        </p>
      </div>

      <!-- Tarjetas de Estadísticas -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <!-- Reservas Activas -->
        <mat-card class="hover:shadow-lg transition-shadow cursor-pointer">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Reservas Activas</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.activeReservations }}</h3>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-blue-600">event</mat-icon>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <mat-icon class="text-green-500 text-sm mr-1">trending_up</mat-icon>
              <span class="text-green-500 font-medium">+12%</span>
              <span class="text-gray-500 ml-2">vs mes anterior</span>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Próxima Reserva -->
        <mat-card class="hover:shadow-lg transition-shadow cursor-pointer">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Próxima Reserva</p>
                <h3 class="text-xl font-bold text-gray-900">{{ stats.nextReservation }}</h3>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-purple-600">schedule</mat-icon>
              </div>
            </div>
            <p class="mt-4 text-sm text-gray-600">{{ stats.nextReservationSpace }}</p>
          </mat-card-content>
        </mat-card>

        <!-- Gasto Mensual -->
        <mat-card class="hover:shadow-lg transition-shadow cursor-pointer">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Gasto este mes</p>
                <h3 class="text-3xl font-bold text-gray-900">\${{ stats.monthlySpend }}</h3>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-green-600">attach_money</mat-icon>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <mat-icon class="text-red-500 text-sm mr-1">trending_down</mat-icon>
              <span class="text-red-500 font-medium">-5%</span>
              <span class="text-gray-500 ml-2">vs mes anterior</span>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Espacios Favoritos -->
        <mat-card class="hover:shadow-lg transition-shadow cursor-pointer">
          <mat-card-content class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Espacios Favoritos</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.favoriteSpaces }}</h3>
              </div>
              <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <mat-icon class="text-yellow-600">star</mat-icon>
              </div>
            </div>
            <p class="mt-4 text-sm text-gray-600">Sala A · Escritorio 5</p>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Contenido Principal -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Mis Reservas Recientes -->
        <div class="lg:col-span-2">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-2xl font-bold text-gray-900">Mis Reservas</h2>
            <button mat-button color="primary" routerLink="/mis-reservas">
              Ver todas
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>

          <div *ngIf="loading" class="flex justify-center py-12">
            <app-spinner size="md" message="Cargando reservas..."></app-spinner>
          </div>

          <div *ngIf="!loading && reservations.length > 0" class="space-y-4">
            <app-reservation-card
              *ngFor="let reservation of reservations.slice(0, 3)"
              [reservation]="reservation"
              (viewDetails)="onViewReservation($event)"
              (modify)="onModifyReservation($event)"
              (cancel)="onCancelReservation($event)"
            ></app-reservation-card>
          </div>

          <div *ngIf="!loading && reservations.length === 0" 
               class="bg-white rounded-lg p-12 text-center">
            <mat-icon class="text-gray-300 text-6xl mb-4">event_busy</mat-icon>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              No tienes reservas activas
            </h3>
            <p class="text-gray-600 mb-6">
              Explora nuestros espacios y haz tu primera reserva
            </p>
            <button mat-raised-button color="primary" routerLink="/espacios">
              <mat-icon>search</mat-icon>
              Explorar Espacios
            </button>
          </div>
        </div>

        <!-- Sidebar: Acceso Rápido -->
        <div>
          <!-- Acción Rápida -->
          <mat-card class="mb-6">
            <mat-card-content class="p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Acción Rápida</h3>
              <button 
                mat-raised-button 
                color="primary" 
                class="w-full mb-3"
                routerLink="/reservar"
              >
                <mat-icon>add</mat-icon>
                Nueva Reserva
              </button>
              <button 
                mat-stroked-button 
                class="w-full"
                routerLink="/espacios"
              >
                <mat-icon>search</mat-icon>
                Explorar Espacios
              </button>
            </mat-card-content>
          </mat-card>

          <!-- Espacios Populares -->
          <mat-card>
            <mat-card-content class="p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Espacios Populares</h3>
              
              <div class="space-y-3">
                <div 
                  *ngFor="let space of popularSpaces"
                  class="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                  (click)="onViewSpace(space)"
                >
                  <img 
                    [src]="space.imagen" 
                    [alt]="space.nombre"
                    class="w-16 h-16 object-cover rounded-lg"
                  />
                  <div class="flex-1 min-w-0">
                    <h4 class="font-medium text-gray-900 truncate">{{ space.nombre }}</h4>
                    <p class="text-sm text-gray-500">{{ space.tipo }}</p>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-sm font-semibold text-blue-600">\${{ space.precio }}/h</span>
                      <app-badge 
                        [label]="space.disponible ? 'Disponible' : 'Ocupado'"
                        [status]="space.disponible ? 'disponible' : 'ocupado'"
                        size="small"
                      ></app-badge>
                    </div>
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
export class DashboardComponent implements OnInit {
  userName: string = 'Usuario';
  loading: boolean = true;

  stats = {
    activeReservations: 3,
    nextReservation: 'Hoy 3:00 PM',
    nextReservationSpace: 'Sala de Reuniones A',
    monthlySpend: 450,
    favoriteSpaces: 2
  };

  reservations: Reservation[] = [];
  popularSpaces: Space[] = [];

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Simular carga de datos
    setTimeout(() => {
      this.reservations = [
        {
          id: 1,
          espacio: 'Sala de Reuniones A',
          tipoEspacio: 'Sala de Reuniones',
          fecha: new Date(),
          horaInicio: '15:00',
          horaFin: '17:00',
          estado: 'confirmada',
          precio: 100,
          equipamiento: ['Proyector', 'WiFi']
        },
        {
          id: 2,
          espacio: 'Escritorio 5',
          tipoEspacio: 'Escritorio',
          fecha: new Date(Date.now() + 86400000),
          horaInicio: '09:00',
          horaFin: '13:00',
          estado: 'pendiente',
          precio: 80
        }
      ];

      this.popularSpaces = [
        {
          id: 1,
          nombre: 'Sala A',
          tipo: 'Sala de Reuniones',
          capacidad: 8,
          precio: 50,
          imagen: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
          disponible: true,
          equipamiento: ['WiFi', 'Proyector']
        },
        {
          id: 2,
          nombre: 'Escritorio Premium',
          tipo: 'Escritorio',
          capacidad: 1,
          precio: 25,
          imagen: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400',
          disponible: true,
          equipamiento: ['WiFi']
        }
      ];

      this.loading = false;
    }, 1000);
  }

  onViewReservation(reservation: Reservation): void {
    console.log('Ver reserva:', reservation);
  }

  onModifyReservation(reservation: Reservation): void {
    console.log('Modificar reserva:', reservation);
  }

  onCancelReservation(reservation: Reservation): void {
    console.log('Cancelar reserva:', reservation);
  }

  onViewSpace(space: Space): void {
    console.log('Ver espacio:', space);
  }
}