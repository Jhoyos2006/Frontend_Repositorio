import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule, MatChipSelectionChange } from '@angular/material/chips';
import { SpinnerComponent } from '../../atoms/Spiner/Spiner';
import { SpaceCardComponent, Space } from '../../molecules/space-card/space-card';
import { ReservationCardComponent, Reservation } from '../../molecules/reservation-card/reservation-card';

interface SpaceFilter {
  label: string;
  value: string;
  icon: string;
}

interface Review {
  user: string;
  rating: number;
  comment: string;
}

interface SpaceDetailState extends Space {
  imagenes?: string[];
  descripcion?: string;
  usosIdeales?: string[];
  normas?: string[];
  reviews?: Review[];
  rating?: number;
  totalReviews?: number;
  area?: number;
}

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    SpinnerComponent,
    SpaceCardComponent,
    ReservationCardComponent
  ],
  template: `
    <div class="p-6 bg-gradient-to-b from-white to-gray-50 min-h-screen">
      <div class="max-w-6xl mx-auto space-y-10">
        <header>
          <p class="text-sm uppercase tracking-[0.3em] text-blue-500 font-semibold mb-3">
            Panel de usuario
          </p>
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
                Hola {{ userName }} 👋
              </h1>
              <p class="text-gray-600 mt-2">
                Revisa tus próximas reservas y descubre nuevos espacios inspiradores para trabajar.
              </p>
            </div>
            <div class="flex gap-3 flex-wrap">
              <button mat-stroked-button class="h-12 px-5" routerLink="/perfil">
                <mat-icon>person</mat-icon>
                Perfil
              </button>
              <button mat-stroked-button class="h-12 px-5" routerLink="/reservas/historial">
                <mat-icon>history</mat-icon>
                Historial
              </button>
              <button mat-raised-button color="primary" class="h-12 px-6" (click)="scrollToCatalog()">
                <mat-icon>add_circle</mat-icon>
                Nueva reserva
              </button>
            </div>
          </div>
        </header>

        <!-- Stats cards -->
        <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <mat-card class="shadow-sm hover:shadow-lg transition-all">
            <mat-card-content class="p-5 flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <mat-icon>event_available</mat-icon>
              </div>
              <div>
                <p class="text-sm text-gray-500">Reservas activas</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.activeReservations }}</p>
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card class="shadow-sm hover:shadow-lg transition-all">
            <mat-card-content class="p-5 flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <mat-icon>schedule</mat-icon>
              </div>
              <div>
                <p class="text-sm text-gray-500">Próxima reserva</p>
                <p class="text-lg font-semibold text-gray-900">{{ stats.nextReservation }}</p>
                <p class="text-sm text-gray-500">{{ stats.nextReservationSpace }}</p>
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card class="shadow-sm hover:shadow-lg transition-all">
            <mat-card-content class="p-5 flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">
                <mat-icon>payments</mat-icon>
              </div>
              <div>
                <p class="text-sm text-gray-500">Gasto del mes</p>
                <p class="text-2xl font-bold text-gray-900">
                  {{ stats.monthlySpend | currency:'USD':'symbol':'1.0-0' }}
                </p>
              </div>
            </mat-card-content>
          </mat-card>

          <mat-card class="shadow-sm hover:shadow-lg transition-all">
            <mat-card-content class="p-5 flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <mat-icon>star</mat-icon>
              </div>
              <div>
                <p class="text-sm text-gray-500">Favoritos</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.favoriteSpaces }}</p>
              </div>
            </mat-card-content>
          </mat-card>
        </section>

        <!-- Upcoming reservations + quick actions -->
        <section class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <mat-card class="lg:col-span-2">
            <mat-card-content class="p-6">
              <div class="flex items-center justify-between mb-5">
                <div>
                  <h2 class="text-2xl font-bold text-gray-900">Mis reservas</h2>
                  <p class="text-gray-500 text-sm">Gestiona tus próximas reservas y revisa su estado.</p>
                </div>
                <button mat-button color="primary" routerLink="/reservas">
                  Ver todas
                  <mat-icon>chevron_right</mat-icon>
                </button>
              </div>

              <div *ngIf="loading" class="py-10 flex justify-center">
                <app-spinner size="md" message="Cargando reservas..."></app-spinner>
              </div>

              <div *ngIf="!loading && reservations.length" class="space-y-4">
                <app-reservation-card
                  *ngFor="let reservation of reservations"
                  [reservation]="reservation"
                  (viewDetails)="onViewReservation($event)"
                  (modify)="onModifyReservation($event)"
                  (cancel)="onCancelReservation($event)"
                ></app-reservation-card>
              </div>

              <div *ngIf="!loading && !reservations.length" class="py-12 text-center text-gray-500">
                <mat-icon class="text-6xl text-gray-300 mb-4">event_busy</mat-icon>
                <p class="text-lg font-semibold text-gray-800 mb-1">Aún no tienes reservas activas</p>
                <p class="mb-5">Explora el catálogo y reserva tu primer espacio.</p>
                <button mat-raised-button color="primary" routerLink="/espacios">
                  Explorar espacios
                </button>
              </div>
            </mat-card-content>
          </mat-card>

          <div class="space-y-6">
            <mat-card>
              <mat-card-content class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Atajos rápidos</h3>
                <div class="space-y-3">
                  <button mat-raised-button color="primary" class="w-full" (click)="scrollToCatalog()">
                    <mat-icon>event</mat-icon>
                    Reservar para hoy
                  </button>
                  <button mat-stroked-button class="w-full" routerLink="/membresias">
                    <mat-icon>workspace_premium</mat-icon>
                    Revisar membresías
                  </button>
                  <button mat-stroked-button class="w-full" routerLink="/soporte">
                    <mat-icon>help_outline</mat-icon>
                    Centro de ayuda
                  </button>
                </div>
              </mat-card-content>
            </mat-card>

            <mat-card>
              <mat-card-content class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Tips para aprovechar el espacio</h3>
                <ul class="space-y-3 text-sm text-gray-600">
                  <li class="flex gap-2">
                    <mat-icon class="text-green-500">bolt</mat-icon>
                    Reserva con al menos 24h de anticipación para mejores tarifas.
                  </li>
                  <li class="flex gap-2">
                    <mat-icon class="text-blue-500">wifi</mat-icon>
                    Verifica el equipamiento disponible antes de tu reunión.
                  </li>
                  <li class="flex gap-2">
                    <mat-icon class="text-amber-500">emoji_events</mat-icon>
                    Marca tus espacios favoritos y recíbelos en recomendaciones.
                  </li>
                </ul>
              </mat-card-content>
            </mat-card>
          </div>
        </section>

        <!-- Catalog section -->
        <section class="space-y-4" #catalogSection>
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p class="text-sm uppercase tracking-wide text-blue-500 font-semibold">Catálogo</p>
              <h2 class="text-3xl font-bold text-gray-900">Explora nuestros espacios</h2>
              <p class="text-gray-600 mt-1">Elige entre salas de reuniones, escritorios y oficinas privadas.</p>
            </div>
            <mat-chip-listbox class="flex gap-2" multiple>
              <mat-chip-option
                *ngFor="let filter of spaceFilters"
                [selected]="activeFilters.includes(filter.value)"
                (selectionChange)="onFilterSelectionChange(filter.value, $event)"
              >
                <mat-icon>{{ filter.icon }}</mat-icon>
                {{ filter.label }}
              </mat-chip-option>
            </mat-chip-listbox>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <app-space-card
              *ngFor="let space of filteredSpaces()"
              [space]="space"
              (reserve)="onReserveSpace($event)"
              (viewDetails)="onViewSpace($event)"
            ></app-space-card>
          </div>
        </section>
      </div>
    </div>
  `
})
export class UserDashboardComponent implements OnInit {
  @ViewChild('catalogSection') private catalogSection?: ElementRef<HTMLElement>;

  private readonly router = inject(Router);
  userName = 'Ana';
  loading = true;

  stats = {
    activeReservations: 2,
    nextReservation: 'Jueves 3:00 PM',
    nextReservationSpace: 'Sala Creativa Orange',
    monthlySpend: 320,
    favoriteSpaces: 4
  };

  reservations: Reservation[] = [];
  spaces: Space[] = [];

  spaceFilters: SpaceFilter[] = [
    { label: 'Todos', value: 'all', icon: 'grid_view' },
    { label: 'Salas de reunión', value: 'Sala de Reuniones', icon: 'meeting_room' },
    { label: 'Escritorios', value: 'Escritorio', icon: 'chair' },
    { label: 'Oficinas', value: 'Oficina', icon: 'domain' }
  ];

  activeFilters: string[] = ['all'];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    setTimeout(() => {
      this.reservations = [
        {
          id: 1,
          espacio: 'Sala Creativa Orange',
          tipoEspacio: 'Sala de Reuniones',
          fecha: new Date(),
          horaInicio: '15:00',
          horaFin: '17:00',
          estado: 'confirmada',
          precio: 110,
          equipamiento: ['WiFi', 'Pizarra', 'Proyector']
        },
        {
          id: 2,
          espacio: 'Desk Premium 12',
          tipoEspacio: 'Escritorio',
          fecha: new Date(Date.now() + 86400000),
          horaInicio: '09:00',
          horaFin: '13:00',
          estado: 'pendiente',
          precio: 60,
          equipamiento: ['WiFi']
        }
      ];

      this.spaces = [
        {
          id: 1,
          nombre: 'Sala Creativa Orange',
          tipo: 'Sala de Reuniones',
          capacidad: 10,
          precio: 55,
          imagen: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600',
          disponible: true,
          equipamiento: ['WiFi', 'Pizarra', 'Proyector'],
          descripcion: 'Espacio ideal para workshops y sesiones creativas.'
        },
        {
          id: 2,
          nombre: 'Desk Premium 12',
          tipo: 'Escritorio',
          capacidad: 1,
          precio: 18,
          imagen: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600',
          disponible: true,
          equipamiento: ['WiFi', 'Cafetera'],
          descripcion: 'Escritorio individual en área tranquila con luz natural.'
        },
        {
          id: 3,
          nombre: 'Oficina Boutique Azul',
          tipo: 'Oficina',
          capacidad: 4,
          precio: 85,
          imagen: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=600',
          disponible: false,
          equipamiento: ['WiFi', 'TV', 'Aire Acondicionado'],
          descripcion: 'Oficina privada perfecta para equipos pequeños.'
        },
        {
          id: 4,
          nombre: 'Sala Boardroom 360',
          tipo: 'Sala de Reuniones',
          capacidad: 14,
          precio: 70,
          imagen: 'https://images.unsplash.com/photo-1485137895871-9c3c9da71a1d?w=600',
          disponible: true,
          equipamiento: ['WiFi', 'Proyector', 'TV'],
          descripcion: 'Boardroom premium equipada para presentaciones ejecutivas.'
        },
        {
          id: 5,
          nombre: 'Desk Flex Norte',
          tipo: 'Escritorio',
          capacidad: 1,
          precio: 15,
          imagen: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600',
          disponible: true,
          equipamiento: ['WiFi'],
          descripcion: 'Estación flexible en zona abierta con vista a la ciudad.'
        }
      ];

      this.loading = false;
    }, 800);
  }

  filteredSpaces(): Space[] {
    if (this.activeFilters.includes('all')) {
      return this.spaces;
    }
    return this.spaces.filter(space => this.activeFilters.includes(space.tipo));
  }

  onFilterSelectionChange(filter: string, event: MatChipSelectionChange): void {
    if (!event.isUserInput) {
      return;
    }

    this.toggleFilter(filter, event.selected);
  }

  toggleFilter(filter: string, selected: boolean): void {
    if (filter === 'all') {
      this.activeFilters = ['all'];
      return;
    }

    this.activeFilters = this.activeFilters.filter(f => f !== 'all');

    if (selected) {
      this.activeFilters = [...this.activeFilters, filter];
    } else {
      this.activeFilters = this.activeFilters.filter(f => f !== filter);
    }

    if (!this.activeFilters.length) {
      this.activeFilters = ['all'];
    }
  }

  onViewReservation(reservation: Reservation): void {
    console.log('Ver reserva', reservation);
  }

  onModifyReservation(reservation: Reservation): void {
    console.log('Modificar reserva', reservation);
  }

  onCancelReservation(reservation: Reservation): void {
    console.log('Cancelar reserva', reservation);
  }

  onReserveSpace(space: Space): void {
    console.log('Reservar espacio', space);
  }

  onViewSpace(space: Space): void {
    const detailState = this.buildSpaceDetailState(space);
    this.router.navigate(['/spaces', space.id], { state: { space: detailState } });
  }

  scrollToCatalog(): void {
    this.catalogSection?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private buildSpaceDetailState(space: Space): SpaceDetailState {
    const fallbackImages = [
      space.imagen,
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800'
    ].filter(Boolean) as string[];

    const defaultUses = [
      'Reuniones de equipo',
      'Presentaciones a clientes',
      'Workshops creativos'
    ];

    const defaultRules = [
      'Respeta la capacidad del espacio',
      'Mantén el lugar ordenado',
      'Reporta cualquier novedad al staff'
    ];

    const defaultReviews: Review[] = [
      { user: 'Ana López', rating: 5, comment: 'Espacio perfecto para nuestras sesiones híbridas.' },
      { user: 'Ricardo Gómez', rating: 4, comment: 'Muy cómodo, volvería a reservar.' }
    ];

    return {
      ...space,
      descripcion: space.descripcion ?? 'Espacio cuidadosamente diseñado para sesiones de trabajo productivas.',
      imagenes: fallbackImages,
      equipamiento: space.equipamiento?.length ? space.equipamiento : ['WiFi', 'Proyector', 'TV'],
      usosIdeales: defaultUses,
      normas: defaultRules,
      reviews: defaultReviews,
      rating: 4.8,
      totalReviews: 18,
      area: Math.max(space.capacidad * 2, 20)
    };
  }
}
