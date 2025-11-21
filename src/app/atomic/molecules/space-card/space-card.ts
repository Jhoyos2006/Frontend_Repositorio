import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BadgeComponent } from '../../atoms/Badge/Badge';
import { IconComponent } from '../../atoms/Icon/Icon';

export interface Space {
  id: number;
  nombre: string;
  tipo: string;
  capacidad: number;
  precio: number;
  imagen: string;
  disponible: boolean;
  equipamiento: string[];
  descripcion?: string;
}

@Component({
  selector: 'app-space-card',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule,
    BadgeComponent,
    IconComponent
  ],
  template: `
    <mat-card class="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
      <!-- Imagen -->
      <div class="relative h-48 overflow-hidden" (click)="onCardClick()">
        <img 
          [src]="space.imagen" 
          [alt]="space.nombre"
          class="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <div class="absolute top-3 right-3">
          <app-badge
            [label]="space.disponible ? 'Disponible' : 'Ocupado'"
            [status]="space.disponible ? 'disponible' : 'ocupado'"
            size="small"
          ></app-badge>
        </div>
      </div>

      <!-- Contenido -->
      <mat-card-content class="p-4 flex-1 flex flex-col">
        <div class="flex justify-between items-start mb-2">
          <div class="flex-1">
            <h3 class="text-lg font-bold text-gray-900 mb-1">{{ space.nombre }}</h3>
            <p class="text-sm text-gray-500">{{ space.tipo }}</p>
          </div>
          <div class="text-right">
            <p class="text-xl font-bold text-blue-600">\${{ space.precio }}</p>
            <p class="text-xs text-gray-500">por hora</p>
          </div>
        </div>

        <p *ngIf="space.descripcion" class="text-sm text-gray-600 mb-3 line-clamp-2">
          {{ space.descripcion }}
        </p>

        <!-- Características -->
        <div class="flex items-center gap-4 mb-3 text-sm text-gray-600">
          <div class="flex items-center gap-1">
            <mat-icon class="text-lg">group</mat-icon>
            <span>{{ space.capacidad }} personas</span>
          </div>
        </div>

        <!-- Equipamiento -->
        <div class="flex flex-wrap gap-2 mb-3">
          <span 
            *ngFor="let equipo of space.equipamiento.slice(0, 3)"
            class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full flex items-center gap-1"
          >
            <mat-icon class="text-sm">{{ getEquipmentIcon(equipo) }}</mat-icon>
            {{ equipo }}
          </span>
          <span 
            *ngIf="space.equipamiento.length > 3"
            class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
          >
            +{{ space.equipamiento.length - 3 }}
          </span>
        </div>

        <!-- Botones -->
        <div class="flex gap-2 mt-auto">
          <button 
            mat-stroked-button 
            class="flex-1"
            (click)="onViewDetails()"
          >
            Ver Detalles
          </button>
          <button 
            mat-raised-button 
            color="primary"
            class="flex-1"
            [disabled]="!space.disponible"
            (click)="onReserve()"
          >
            <mat-icon class="mr-1">event</mat-icon>
            Reservar
          </button>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class SpaceCardComponent {
  @Input() space!: Space;
  @Output() reserve = new EventEmitter<Space>();
  @Output() viewDetails = new EventEmitter<Space>();
  @Output() cardClick = new EventEmitter<Space>();

  onReserve(): void {
    if (this.space.disponible) {
      this.reserve.emit(this.space);
    }
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.space);
  }

  onCardClick(): void {
    this.cardClick.emit(this.space);
  }

  getEquipmentIcon(equipment: string): string {
    const icons: { [key: string]: string } = {
      'WiFi': 'wifi',
      'Proyector': 'videocam',
      'Pizarra': 'dashboard',
      'TV': 'tv',
      'Aire Acondicionado': 'ac_unit',
      'Cafetera': 'coffee',
      'Impresora': 'print'
    };
    return icons[equipment] || 'check_circle';
  }
}