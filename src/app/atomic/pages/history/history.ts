import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { ReservationCardComponent, Reservation } from '../../molecules/reservation-card/reservation-card';
import { SpinnerComponent } from '../../atoms/Spiner/Spiner';

interface ReservationFilter {
  label: string;
  value: Reservation['estado'] | 'all';
  icon: string;
}

@Component({
  selector: 'app-reservation-history',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    ReservationCardComponent,
    SpinnerComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-4">
      <div class="max-w-6xl mx-auto space-y-8">
        <header class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p class="text-sm uppercase tracking-[0.35em] text-blue-500 font-semibold mb-2">
              Historial de reservas
            </p>
            <h1 class="text-3xl font-bold text-gray-900">Tu línea de tiempo</h1>
            <p class="text-gray-600 mt-1">
              Revisa todas tus reservas pasadas y futuras en un solo lugar.
            </p>
          </div>
          <div class="flex gap-3">
            <button mat-stroked-button routerLink="/user/dashboard">
              <mat-icon>arrow_back</mat-icon>
              Volver al dashboard
            </button>
            <button mat-raised-button color="primary" routerLink="/reservar">
              <mat-icon>add_circle</mat-icon>
              Nueva reserva
            </button>
          </div>
        </header>

        <section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <mat-card class="shadow-sm">
            <mat-card-content class="p-5">
              <p class="text-sm text-gray-500">Reservas totales</p>
              <p class="text-3xl font-bold text-gray-900">{{ stats.total }}</p>
            </mat-card-content>
          </mat-card>
          <mat-card class="shadow-sm">
            <mat-card-content class="p-5">
              <p class="text-sm text-gray-500">Próximas</p>
              <p class="text-3xl font-bold text-blue-600">{{ stats.upcoming }}</p>
            </mat-card-content>
          </mat-card>
          <mat-card class="shadow-sm">
            <mat-card-content class="p-5">
              <p class="text-sm text-gray-500">Completadas</p>
              <p class="text-3xl font-bold text-green-600">{{ stats.completed }}</p>
            </mat-card-content>
          </mat-card>
          <mat-card class="shadow-sm">
            <mat-card-content class="p-5">
              <p class="text-sm text-gray-500">Canceladas</p>
              <p class="text-3xl font-bold text-rose-500">{{ stats.cancelled }}</p>
            </mat-card-content>
          </mat-card>
        </section>

        <section class="bg-white rounded-xl shadow-md p-6 space-y-6">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">Reservas</h2>
              <p class="text-gray-500">Filtra por estado para encontrar reservas específicas.</p>
            </div>
            <mat-chip-listbox class="flex flex-wrap gap-2" multiple="false">
              <mat-chip-option
                *ngFor="let filter of reservationFilters"
                [selected]="activeFilter === filter.value"
                (selectionChange)="onFilterSelect(filter.value, $event.selected)"
              >
                <mat-icon>{{ filter.icon }}</mat-icon>
                {{ filter.label }}
              </mat-chip-option>
            </mat-chip-listbox>
          </div>

          <mat-divider></mat-divider>

          <div *ngIf="loading" class="py-12 flex justify-center">
            <app-spinner size="md" message="Cargando historial..."></app-spinner>
          </div>

          <ng-container *ngIf="!loading">
            <div>
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-semibold text-gray-900">Próximas</h3>
                <span class="text-sm text-gray-500">{{ filteredUpcoming().length }} reservas</span>
              </div>
              <div *ngIf="filteredUpcoming().length; else noUpcoming" class="space-y-4">
                <app-reservation-card
                  *ngFor="let reservation of filteredUpcoming()"
                  [reservation]="reservation"
                  (viewDetails)="onViewReservation(reservation)"
                  (modify)="onModifyReservation(reservation)"
                  (cancel)="onCancelReservation(reservation)"
                ></app-reservation-card>
              </div>
              <ng-template #noUpcoming>
                <div class="py-10 text-center text-gray-500">
                  <mat-icon class="text-5xl text-gray-300 mb-3">event_available</mat-icon>
                  <p>No tienes reservas próximas bajo este filtro.</p>
                </div>
              </ng-template>
            </div>

            <mat-divider class="my-6"></mat-divider>

            <div>
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-semibold text-gray-900">Historial pasado</h3>
                <span class="text-sm text-gray-500">{{ filteredPast().length }} registros</span>
              </div>
              <div *ngIf="filteredPast().length; else noPast" class="space-y-4">
                <app-reservation-card
                  *ngFor="let reservation of filteredPast()"
                  [reservation]="reservation"
                  [allowModify]="false"
                  [allowCancel]="false"
                  (viewDetails)="onViewReservation(reservation)"
                ></app-reservation-card>
              </div>
              <ng-template #noPast>
                <div class="py-10 text-center text-gray-500">
                  <mat-icon class="text-5xl text-gray-300 mb-3">event_note</mat-icon>
                  <p>No encontramos registros pasados con este filtro.</p>
                </div>
              </ng-template>
            </div>
          </ng-container>
        </section>
      </div>
    </div>
  `
})
export class ReservationHistoryComponent implements OnInit {
  loading = true;
  reservations: Reservation[] = [];
  upcomingReservations: Reservation[] = [];
  pastReservations: Reservation[] = [];
  activeFilter: ReservationFilter['value'] = 'all';

  stats = {
    total: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0
  };

  reservationFilters: ReservationFilter[] = [
    { label: 'Todas', value: 'all', icon: 'all_inclusive' },
    { label: 'Pendientes', value: 'pendiente', icon: 'pending_actions' },
    { label: 'Confirmadas', value: 'confirmada', icon: 'check_circle' },
    { label: 'Completadas', value: 'completada', icon: 'task_alt' },
    { label: 'Canceladas', value: 'cancelada', icon: 'cancel' }
  ];

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    setTimeout(() => {
      this.reservations = [
        {
          id: 301,
          espacio: 'Sala Creativa Orange',
          tipoEspacio: 'Sala de Reuniones',
          fecha: new Date(Date.now() + 86400000 * 2),
          horaInicio: '15:00',
          horaFin: '17:00',
          estado: 'confirmada',
          precio: 110,
          equipamiento: ['WiFi', 'Pizarra', 'Proyector']
        },
        {
          id: 302,
          espacio: 'Desk Premium 12',
          tipoEspacio: 'Escritorio',
          fecha: new Date(Date.now() + 86400000 * 4),
          horaInicio: '09:00',
          horaFin: '13:00',
          estado: 'pendiente',
          precio: 60,
          equipamiento: ['WiFi']
        },
        {
          id: 240,
          espacio: 'Oficina Boutique Azul',
          tipoEspacio: 'Oficina',
          fecha: new Date(Date.now() - 86400000 * 3),
          horaInicio: '10:00',
          horaFin: '18:00',
          estado: 'completada',
          precio: 320,
          equipamiento: ['WiFi', 'TV', 'Aire Acondicionado']
        },
        {
          id: 199,
          espacio: 'Desk Flex Norte',
          tipoEspacio: 'Escritorio',
          fecha: new Date(Date.now() - 86400000 * 12),
          horaInicio: '08:00',
          horaFin: '12:00',
          estado: 'cancelada',
          precio: 45,
          comentarios: 'Cancelada por el usuario 12h antes.'
        }
      ];

      this.partitionReservations();
      this.updateStats();
      this.loading = false;
    }, 600);
  }

  partitionReservations(): void {
    const now = new Date();
    this.upcomingReservations = this.reservations.filter(reservation =>
      reservation.fecha >= now && reservation.estado !== 'cancelada'
    );
    this.pastReservations = this.reservations.filter(reservation =>
      reservation.fecha < now || reservation.estado === 'cancelada'
    );
  }

  updateStats(): void {
    this.stats = {
      total: this.reservations.length,
      upcoming: this.upcomingReservations.length,
      completed: this.reservations.filter(r => r.estado === 'completada').length,
      cancelled: this.reservations.filter(r => r.estado === 'cancelada').length
    };
  }

  onFilterSelect(value: ReservationFilter['value'], selected: boolean): void {
    if (!selected) {
      return;
    }
    this.activeFilter = value;
  }

  filteredUpcoming(): Reservation[] {
    return this.upcomingReservations.filter(reservation => this.matchesFilter(reservation));
  }

  filteredPast(): Reservation[] {
    return this.pastReservations.filter(reservation => this.matchesFilter(reservation));
  }

  private matchesFilter(reservation: Reservation): boolean {
    if (this.activeFilter === 'all') {
      return true;
    }
    return reservation.estado === this.activeFilter;
  }

  onViewReservation(reservation: Reservation): void {
    console.log('Ver detalle de reserva', reservation);
  }

  onModifyReservation(reservation: Reservation): void {
    console.log('Modificar reserva', reservation);
  }

  onCancelReservation(reservation: Reservation): void {
    console.log('Cancelar reserva', reservation);
  }
}
