import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BadgeComponent } from '../../atoms/Badge/Badge';

export interface Reservation {
  id: number;
  espacio: string;
  tipoEspacio: string;
  fecha: Date;
  horaInicio: string;
  horaFin: string;
  usuario?: string;
  estado: 'pendiente' | 'confirmada' | 'cancelada' | 'completada';
  precio: number;
  equipamiento?: string[];
  comentarios?: string;
}

@Component({
  selector: 'app-reservation-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    BadgeComponent
  ],
  template: `
    <mat-card class="hover:shadow-lg transition-shadow duration-300">
      <mat-card-content class="p-4">
        <!-- Header -->
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <mat-icon class="text-blue-600">meeting_room</mat-icon>
              <h3 class="text-lg font-bold text-gray-900">{{ reservation.espacio }}</h3>
            </div>
            <p class="text-sm text-gray-500">{{ reservation.tipoEspacio }}</p>
          </div>
          <app-badge
            [label]="getEstadoLabel(reservation.estado)"
            [status]="getEstadoBadgeStatus(reservation.estado)"
          ></app-badge>
        </div>

        <!-- Información de fecha y hora -->
        <div class="bg-gray-50 rounded-lg p-3 mb-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="flex items-center gap-2">
              <mat-icon class="text-gray-400 text-lg">calendar_today</mat-icon>
              <div>
                <p class="text-xs text-gray-500">Fecha</p>
                <p class="text-sm font-medium">{{ reservation.fecha | date:'dd/MM/yyyy' }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <mat-icon class="text-gray-400 text-lg">schedule</mat-icon>
              <div>
                <p class="text-xs text-gray-500">Horario</p>
                <p class="text-sm font-medium">{{ reservation.horaInicio }} - {{ reservation.horaFin }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Usuario (solo para admin) -->
        <div *ngIf="reservation.usuario" class="flex items-center gap-2 mb-3">
          <mat-icon class="text-gray-400 text-lg">person</mat-icon>
          <span class="text-sm text-gray-700">{{ reservation.usuario }}</span>
        </div>

        <!-- Equipamiento -->
        <div *ngIf="reservation.equipamiento && reservation.equipamiento.length > 0" class="mb-3">
          <p class="text-xs text-gray-500 mb-2">Equipamiento adicional:</p>
          <div class="flex flex-wrap gap-1">
            <span 
              *ngFor="let equipo of reservation.equipamiento"
              class="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
            >
              {{ equipo }}
            </span>
          </div>
        </div>

        <!-- Comentarios -->
        <div *ngIf="reservation.comentarios" class="mb-3 p-2 bg-yellow-50 rounded border-l-4 border-yellow-400">
          <p class="text-xs text-gray-500 mb-1">Comentarios:</p>
          <p class="text-sm text-gray-700">{{ reservation.comentarios }}</p>
        </div>

        <!-- Precio -->
        <div class="flex items-center justify-between mb-4 pt-3 border-t border-gray-200">
          <span class="text-sm text-gray-500">Total</span>
          <span class="text-xl font-bold text-blue-600">\${{ reservation.precio }}</span>
        </div>

        <!-- Acciones -->
        <div class="flex gap-2">
          <button 
            mat-stroked-button 
            class="flex-1"
            (click)="onViewDetails()"
          >
            <mat-icon>visibility</mat-icon>
            Ver
          </button>
          
          <button 
            *ngIf="canModify()"
            mat-stroked-button 
            class="flex-1"
            (click)="onModify()"
          >
            <mat-icon>edit</mat-icon>
            Modificar
          </button>
          
          <button 
            *ngIf="canCancel()"
            mat-stroked-button 
            color="warn"
            class="flex-1"
            (click)="onCancel()"
          >
            <mat-icon>cancel</mat-icon>
            Cancelar
          </button>
        </div>
      </mat-card-content>
    </mat-card>
  `
})
export class ReservationCardComponent {
  @Input() reservation!: Reservation;
  @Input() allowModify: boolean = true;
  @Input() allowCancel: boolean = true;
  
  @Output() viewDetails = new EventEmitter<Reservation>();
  @Output() modify = new EventEmitter<Reservation>();
  @Output() cancel = new EventEmitter<Reservation>();

  onViewDetails(): void {
    this.viewDetails.emit(this.reservation);
  }

  onModify(): void {
    this.modify.emit(this.reservation);
  }

  onCancel(): void {
    this.cancel.emit(this.reservation);
  }

  canModify(): boolean {
    return this.allowModify && 
           (this.reservation.estado === 'pendiente' || this.reservation.estado === 'confirmada');
  }

  canCancel(): boolean {
    return this.allowCancel && 
           (this.reservation.estado === 'pendiente' || this.reservation.estado === 'confirmada');
  }

  getEstadoLabel(estado: string): string {
    const labels: { [key: string]: string } = {
      'pendiente': 'Pendiente',
      'confirmada': 'Confirmada',
      'cancelada': 'Cancelada',
      'completada': 'Completada'
    };
    return labels[estado] || estado;
  }

  getEstadoBadgeStatus(estado: string): 'disponible' | 'ocupado' | 'reservado' | 'pendiente' | 'cancelado' {
    const statusMap: { [key: string]: any } = {
      'pendiente': 'pendiente',
      'confirmada': 'disponible',
      'cancelada': 'cancelado',
      'completada': 'reservado'
    };
    return statusMap[estado] || 'pendiente';
  }
}