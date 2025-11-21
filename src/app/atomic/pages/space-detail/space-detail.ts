import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { PLATFORM_ID } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { BadgeComponent } from '../../atoms/Badge/Badge';
import { CalendarViewComponent } from '../../organisms/calendar/calendar';

@Component({
  selector: 'app-space-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatChipsModule,
    BadgeComponent,
    CalendarViewComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      
      <!-- Breadcrumb -->
      <div class="bg-white border-b">
        <div class="container mx-auto px-4 py-3">
          <div class="flex items-center gap-2 text-sm text-gray-600">
            <a routerLink="/user/dashboard" class="hover:text-blue-600">Espacios</a>
            <mat-icon class="text-xs">chevron_right</mat-icon>
            <span class="text-gray-900">{{ space.nombre }}</span>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4 py-8">
        <div class="grid lg:grid-cols-3 gap-8">
          
          <!-- Contenido Principal -->
          <div class="lg:col-span-2">
            
            <!-- Galería de Imágenes -->
            <div class="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <div class="relative h-96">
                <img 
                  [src]="space.imagenes[selectedImage]" 
                  [alt]="space.nombre"
                  class="w-full h-full object-cover"
                />
                
                <!-- Badges flotantes -->
                <div class="absolute top-4 right-4 flex gap-2">
                  <app-badge
                    [label]="space.disponible ? 'Disponible' : 'Ocupado'"
                    [status]="space.disponible ? 'disponible' : 'ocupado'"
                  ></app-badge>
                </div>

                <!-- Navegación de imágenes -->
                <button 
                  mat-icon-button 
                  class="!absolute left-4 top-1/2 transform -translate-y-1/2 !bg-white/80 hover:!bg-white"
                  (click)="previousImage()"
                >
                  <mat-icon>chevron_left</mat-icon>
                </button>
                <button 
                  mat-icon-button 
                  class="!absolute right-4 top-1/2 transform -translate-y-1/2 !bg-white/80 hover:!bg-white"
                  (click)="nextImage()"
                >
                  <mat-icon>chevron_right</mat-icon>
                </button>
              </div>

              <!-- Miniaturas -->
              <div class="flex gap-2 p-4 overflow-x-auto">
                <img 
                  *ngFor="let img of space.imagenes; let i = index"
                  [src]="img"
                  [class.ring-2]="i === selectedImage"
                  [class.ring-blue-500]="i === selectedImage"
                  class="w-20 h-20 object-cover rounded cursor-pointer hover:opacity-75 transition"
                  (click)="selectedImage = i"
                />
              </div>
            </div>

            <!-- Información -->
            <div class="bg-white rounded-lg shadow-md p-6 mb-6">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ space.nombre }}</h1>
                  <p class="text-lg text-gray-600">{{ space.tipo }}</p>
                </div>
                <div class="text-right">
                  <div class="text-3xl font-bold text-blue-600">\${{ space.precio }}</div>
                  <div class="text-sm text-gray-500">por hora</div>
                </div>
              </div>

              <!-- Características rápidas -->
              <div class="grid grid-cols-3 gap-4 py-6 border-y border-gray-200">
                <div class="text-center">
                  <mat-icon class="text-gray-400 mb-2">group</mat-icon>
                  <div class="text-lg font-semibold">{{ space.capacidad }}</div>
                  <div class="text-sm text-gray-500">Personas</div>
                </div>
                <div class="text-center">
                  <mat-icon class="text-gray-400 mb-2">square_foot</mat-icon>
                  <div class="text-lg font-semibold">{{ space.area }}m²</div>
                  <div class="text-sm text-gray-500">Área</div>
                </div>
                <div class="text-center">
                  <mat-icon class="text-gray-400 mb-2">schedule</mat-icon>
                  <div class="text-lg font-semibold">24/7</div>
                  <div class="text-sm text-gray-500">Acceso</div>
                </div>
              </div>

              <!-- Tabs -->
              <mat-tab-group class="mt-6">
                <mat-tab label="Descripción">
                  <div class="py-6">
                    <p class="text-gray-700 leading-relaxed mb-4">{{ space.descripcion }}</p>
                    <h3 class="font-semibold text-gray-900 mb-3">Ideal para:</h3>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                      <li *ngFor="let uso of space.usosIdeales">{{ uso }}</li>
                    </ul>
                  </div>
                </mat-tab>

                <mat-tab label="Equipamiento">
                  <div class="py-6">
                    <div class="grid grid-cols-2 gap-4">
                      <div 
                        *ngFor="let equipo of space.equipamiento"
                        class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <mat-icon class="text-blue-600">{{ getEquipmentIcon(equipo) }}</mat-icon>
                        <span class="text-gray-700">{{ equipo }}</span>
                      </div>
                    </div>
                  </div>
                </mat-tab>

                <mat-tab label="Normas">
                  <div class="py-6">
                    <ul class="space-y-3">
                      <li *ngFor="let norma of space.normas" class="flex items-start gap-3">
                        <mat-icon class="text-green-600 text-lg">check_circle</mat-icon>
                        <span class="text-gray-700">{{ norma }}</span>
                      </li>
                    </ul>
                  </div>
                </mat-tab>

                <mat-tab label="Reseñas">
                  <div class="py-6">
                    <div class="flex items-center gap-4 mb-6">
                      <div class="text-center">
                        <div class="text-4xl font-bold text-gray-900">{{ space.rating }}</div>
                        <div class="flex gap-1 mt-1">
                          <mat-icon *ngFor="let i of [1,2,3,4,5]" 
                                    class="text-yellow-400">
                            {{ i <= space.rating ? 'star' : 'star_border' }}
                          </mat-icon>
                        </div>
                        <div class="text-sm text-gray-500 mt-1">{{ space.totalReviews }} reseñas</div>
                      </div>
                    </div>

                    <div class="space-y-4">
                      <div *ngFor="let review of space.reviews" class="border-b border-gray-200 pb-4">
                        <div class="flex items-center gap-3 mb-2">
                          <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <span class="font-semibold text-blue-600">{{ review.user[0] }}</span>
                          </div>
                          <div>
                            <div class="font-semibold text-gray-900">{{ review.user }}</div>
                            <div class="flex gap-1">
                              <mat-icon *ngFor="let i of [1,2,3,4,5]" class="text-xs text-yellow-400">
                                {{ i <= review.rating ? 'star' : 'star_border' }}
                              </mat-icon>
                            </div>
                          </div>
                        </div>
                        <p class="text-gray-700">{{ review.comment }}</p>
                      </div>
                    </div>
                  </div>
                </mat-tab>
              </mat-tab-group>
            </div>

            <!-- Calendario de Disponibilidad -->
            <div class="bg-white rounded-lg shadow-md p-6">
              <h2 class="text-2xl font-bold text-gray-900 mb-4">Disponibilidad</h2>
              <app-calendar-view
                [reservations]="reservations"
                (dayClick)="onDayClick($event)"
                (newReservation)="onReserve()"
              ></app-calendar-view>
            </div>
          </div>

          <!-- Sidebar de Reserva -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div class="text-3xl font-bold text-blue-600 mb-4">
                \${{ space.precio }}<span class="text-lg text-gray-500">/hora</span>
              </div>

              <button 
                mat-raised-button 
                color="primary"
                class="w-full !py-3 mb-4"
                [disabled]="!space.disponible"
                (click)="onReserve()"
              >
                <mat-icon>event</mat-icon>
                Reservar Ahora
              </button>

              <div class="space-y-3 text-sm">
                <div class="flex items-center gap-2 text-gray-600">
                  <mat-icon class="text-lg">check_circle</mat-icon>
                  <span>Confirmación instantánea</span>
                </div>
                <div class="flex items-center gap-2 text-gray-600">
                  <mat-icon class="text-lg">check_circle</mat-icon>
                  <span>Cancelación gratuita (24h)</span>
                </div>
                <div class="flex items-center gap-2 text-gray-600">
                  <mat-icon class="text-lg">check_circle</mat-icon>
                  <span>Soporte 24/7</span>
                </div>
              </div>

              <div class="border-t border-gray-200 mt-6 pt-6">
                <h3 class="font-semibold text-gray-900 mb-3">¿Necesitas ayuda?</h3>
                <button mat-stroked-button class="w-full">
                  <mat-icon>phone</mat-icon>
                  Contactar
                </button>
              </div>

              <div class="border-t border-gray-200 mt-6 pt-6">
                <button mat-button class="w-full text-gray-600">
                  <mat-icon>favorite_border</mat-icon>
                  Guardar en favoritos
                </button>
                <button mat-button class="w-full text-gray-600">
                  <mat-icon>share</mat-icon>
                  Compartir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SpaceDetailComponent implements OnInit {
  spaceId: string = '';
  selectedImage = 0;
  reservations: any[] = [];

  space = {
    id: 1,
    nombre: 'Sala de Reuniones A1',
    tipo: 'Sala de Reuniones',
    precio: 50,
    capacidad: 8,
    area: 25,
    disponible: true,
    rating: 4.8,
    totalReviews: 24,
    descripcion: 'Sala de reuniones moderna y espaciosa, perfecta para presentaciones y reuniones de equipo. Cuenta con luz natural, ambiente climatizado y todo el equipamiento necesario para sesiones productivas.',
    imagenes: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800'
    ],
    equipamiento: ['WiFi de Alta Velocidad', 'Proyector 4K', 'Pizarra Digital', 'TV 65"', 'Sistema de Audio', 'Aire Acondicionado', 'Cafetera', 'Videoconferencia'],
    usosIdeales: [
      'Reuniones de equipo',
      'Presentaciones a clientes',
      'Workshops y capacitaciones',
      'Entrevistas grupales',
      'Sesiones de brainstorming'
    ],
    normas: [
      'Capacidad máxima: 8 personas',
      'No se permite fumar',
      'Mantener el volumen moderado',
      'Dejar el espacio limpio y ordenado',
      'Reportar cualquier daño o problema técnico'
    ],
    reviews: [
      { user: 'Juan Pérez', rating: 5, comment: 'Excelente espacio, muy bien equipado y cómodo.' },
      { user: 'María García', rating: 4, comment: 'Muy buena sala, solo mejoraría el sistema de aire acondicionado.' },
      { user: 'Carlos López', rating: 5, comment: 'Perfecta para nuestras reuniones de equipo. Altamente recomendada.' }
    ]
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.spaceId = this.route.snapshot.params['id'];
    const navigationState = this.router.getCurrentNavigation()?.extras.state?.['space'];
    const historyState = isPlatformBrowser(this.platformId) ? window.history.state?.space : null;
    const stateSpace = navigationState ?? historyState;

    if (stateSpace) {
      this.space = {
        ...this.space,
        ...stateSpace,
        imagenes: stateSpace.imagenes?.length ? stateSpace.imagenes : this.space.imagenes,
        equipamiento: stateSpace.equipamiento?.length ? stateSpace.equipamiento : this.space.equipamiento,
        usosIdeales: stateSpace.usosIdeales ?? this.space.usosIdeales,
        normas: stateSpace.normas ?? this.space.normas,
        reviews: stateSpace.reviews ?? this.space.reviews,
        rating: stateSpace.rating ?? this.space.rating,
        totalReviews: stateSpace.totalReviews ?? this.space.totalReviews,
        area: stateSpace.area ?? this.space.area
      };
    }
  }

  nextImage(): void {
    this.selectedImage = (this.selectedImage + 1) % this.space.imagenes.length;
  }

  previousImage(): void {
    this.selectedImage = this.selectedImage === 0 
      ? this.space.imagenes.length - 1 
      : this.selectedImage - 1;
  }

  getEquipmentIcon(equipment: string): string {
    const icons: { [key: string]: string } = {
      'WiFi de Alta Velocidad': 'wifi',
      'Proyector 4K': 'videocam',
      'Pizarra Digital': 'dashboard',
      'TV 65"': 'tv',
      'Sistema de Audio': 'volume_up',
      'Aire Acondicionado': 'ac_unit',
      'Cafetera': 'coffee',
      'Videoconferencia': 'video_call'
    };
    return icons[equipment] || 'check_circle';
  }

  onDayClick(date: Date): void {
    console.log('Día seleccionado:', date);
  }

  onReserve(): void {
    console.log('Reservar espacio');
    // Navegar al formulario de reserva
  }
}