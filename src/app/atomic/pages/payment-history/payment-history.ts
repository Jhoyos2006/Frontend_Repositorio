import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatChipsModule } from '@angular/material/chips';
import { BadgeComponent } from '../../atoms/Badge/Badge';
import { SearchBarComponent } from '../../molecules/search-bar/search-bar';

@Component({
  selector: 'app-payment-history',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    BadgeComponent,
    SearchBarComponent,
    MatMenuModule
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="container mx-auto px-4 max-w-6xl">
        
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Historial de Pagos</h1>
          <p class="text-gray-600">Todas tus transacciones y facturas</p>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <mat-card>
            <div class="p-6">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-500 mb-1">Total Gastado</p>
                  <h3 class="text-3xl font-bold text-gray-900">\$1,450</h3>
                  <p class="text-sm text-gray-500 mt-1">Últimos 30 días</p>
                </div>
                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-green-600">attach_money</mat-icon>
                </div>
              </div>
            </div>
          </mat-card>

          <mat-card>
            <div class="p-6">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-500 mb-1">Total Transacciones</p>
                  <h3 class="text-3xl font-bold text-gray-900">24</h3>
                  <p class="text-sm text-gray-500 mt-1">Este mes</p>
                </div>
                <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-blue-600">receipt</mat-icon>
                </div>
              </div>
            </div>
          </mat-card>

          <mat-card>
            <div class="p-6">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-500 mb-1">Próximo Pago</p>
                  <h3 class="text-2xl font-bold text-gray-900">\$99</h3>
                  <p class="text-sm text-gray-500 mt-1">15 Nov 2024</p>
                </div>
                <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-purple-600">schedule</mat-icon>
                </div>
              </div>
            </div>
          </mat-card>
        </div>

        <!-- Filters -->
        <mat-card class="mb-6">
          <div class="p-4">
            <div class="flex items-center justify-between">
              <div class="flex gap-2">
                <button mat-stroked-button [class.!bg-blue-50]="selectedFilter === 'todas'" (click)="selectedFilter = 'todas'">
                  Todas
                </button>
                <button mat-stroked-button [class.!bg-blue-50]="selectedFilter === 'completadas'" (click)="selectedFilter = 'completadas'">
                  Completadas
                </button>
                <button mat-stroked-button [class.!bg-blue-50]="selectedFilter === 'pendientes'" (click)="selectedFilter = 'pendientes'">
                  Pendientes
                </button>
                <button mat-stroked-button [class.!bg-blue-50]="selectedFilter === 'reembolsadas'" (click)="selectedFilter = 'reembolsadas'">
                  Reembolsadas
                </button>
              </div>
              
              <button mat-raised-button color="primary">
                <mat-icon>download</mat-icon>
                Exportar
              </button>
            </div>
          </div>
        </mat-card>

        <!-- Tabla de Pagos -->
        <mat-card>
          <div class="overflow-x-auto">
            <table mat-table [dataSource]="getFilteredPayments()" class="w-full">
              
              <!-- Fecha Column -->
              <ng-container matColumnDef="fecha">
                <th mat-header-cell *matHeaderCellDef class="font-semibold">Fecha</th>
                <td mat-cell *matCellDef="let payment">
                  <div>
                    <p class="font-medium">{{ payment.fecha | date:'dd/MM/yyyy' }}</p>
                    <p class="text-sm text-gray-500">{{ payment.fecha | date:'HH:mm' }}</p>
                  </div>
                </td>
              </ng-container>

              <!-- Descripción Column -->
              <ng-container matColumnDef="descripcion">
                <th mat-header-cell *matHeaderCellDef class="font-semibold">Descripción</th>
                <td mat-cell *matCellDef="let payment">
                  <div>
                    <p class="font-medium text-gray-900">{{ payment.descripcion }}</p>
                    <p class="text-sm text-gray-500">{{ payment.tipo }}</p>
                  </div>
                </td>
              </ng-container>

              <!-- Método Column -->
              <ng-container matColumnDef="metodo">
                <th mat-header-cell *matHeaderCellDef class="font-semibold">Método de Pago</th>
                <td mat-cell *matCellDef="let payment">
                  <div class="flex items-center gap-2">
                    <mat-icon class="text-gray-400">{{ getPaymentIcon(payment.metodo) }}</mat-icon>
                    <span>{{ payment.metodo }}</span>
                  </div>
                </td>
              </ng-container>

              <!-- Estado Column -->
              <ng-container matColumnDef="estado">
                <th mat-header-cell *matHeaderCellDef class="font-semibold">Estado</th>
                <td mat-cell *matCellDef="let payment">
                  <app-badge
                    [label]="getEstadoLabel(payment.estado)"
                    [status]="getEstadoBadgeStatus(payment.estado)"
                    size="small"
                  ></app-badge>
                </td>
              </ng-container>

              <!-- Monto Column -->
              <ng-container matColumnDef="monto">
                <th mat-header-cell *matHeaderCellDef class="font-semibold text-right">Monto</th>
                <td mat-cell *matCellDef="let payment" class="text-right">
                  <p class="font-bold text-lg" [class.text-gray-900]="payment.estado === 'completada'"
                     [class.text-gray-400]="payment.estado !== 'completada'">
                    \${{ payment.monto }}
                  </p>
                </td>
              </ng-container>

              <!-- Acciones Column -->
              <ng-container matColumnDef="acciones">
                <th mat-header-cell *matHeaderCellDef></th>
                <td mat-cell *matCellDef="let payment" class="text-right">
                  <button mat-icon-button [matMenuTriggerFor]="menu">
                    <mat-icon>more_vert</mat-icon>
                  </button>
                  <mat-menu #menu="matMenu">
                    <button mat-menu-item (click)="viewInvoice(payment)">
                      <mat-icon>visibility</mat-icon>
                      <span>Ver Factura</span>
                    </button>
                    <button mat-menu-item (click)="downloadInvoice(payment)">
                      <mat-icon>download</mat-icon>
                      <span>Descargar PDF</span>
                    </button>
                    <button mat-menu-item *ngIf="payment.estado === 'completada'" (click)="requestRefund(payment)">
                      <mat-icon>refresh</mat-icon>
                      <span>Solicitar Reembolso</span>
                    </button>
                  </mat-menu>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="hover:bg-gray-50"></tr>
            </table>
          </div>
        </mat-card>

        <!-- Empty State -->
        <div *ngIf="getFilteredPayments().length === 0" class="text-center py-12">
          <mat-icon class="text-gray-300 text-6xl mb-4">receipt_long</mat-icon>
          <h3 class="text-xl font-semibold text-gray-900 mb-2">No hay transacciones</h3>
          <p class="text-gray-600">No se encontraron pagos con los filtros seleccionados</p>
        </div>

        <!-- Métodos de Pago Guardados -->
        <mat-card class="mt-6">
          <div class="p-6">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-xl font-bold text-gray-900">Métodos de Pago</h2>
              <button mat-raised-button color="primary">
                <mat-icon>add</mat-icon>
                Agregar Método
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div *ngFor="let card of savedCards" 
                   class="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition cursor-pointer"
                   [class.border-blue-500]="card.default">
                <div class="flex items-start justify-between mb-3">
                  <div class="flex items-center gap-3">
                    <mat-icon class="text-gray-400">credit_card</mat-icon>
                    <div>
                      <p class="font-medium text-gray-900">{{ card.brand }} •••• {{ card.last4 }}</p>
                      <p class="text-sm text-gray-500">Expira {{ card.expMonth }}/{{ card.expYear }}</p>
                    </div>
                  </div>
                  <button mat-icon-button [matMenuTriggerFor]="cardMenu">
                    <mat-icon>more_vert</mat-icon>
                  </button>
                  <mat-menu #cardMenu="matMenu">
                    <button mat-menu-item *ngIf="!card.default" (click)="setDefault(card)">
                      <mat-icon>check_circle</mat-icon>
                      <span>Hacer predeterminada</span>
                    </button>
                    <button mat-menu-item (click)="editCard(card)">
                      <mat-icon>edit</mat-icon>
                      <span>Editar</span>
                    </button>
                    <button mat-menu-item (click)="removeCard(card)">
                      <mat-icon class="text-red-600">delete</mat-icon>
                      <span class="text-red-600">Eliminar</span>
                    </button>
                  </mat-menu>
                </div>
                <mat-chip *ngIf="card.default" class="!bg-blue-100 !text-blue-700">
                  Predeterminada
                </mat-chip>
              </div>
            </div>
          </div>
        </mat-card>
      </div>
    </div>
  `
})
export class PaymentHistoryComponent implements OnInit {
  selectedFilter = 'todas';
  displayedColumns = ['fecha', 'descripcion', 'metodo', 'estado', 'monto', 'acciones'];
  
  payments = [
    {
      id: 1,
      fecha: new Date('2024-11-15'),
      descripcion: 'Sala de Reuniones A1',
      tipo: 'Reserva de espacio',
      metodo: 'Visa •••• 4242',
      estado: 'completada',
      monto: 150
    },
    {
      id: 2,
      fecha: new Date('2024-11-10'),
      descripcion: 'Escritorio Premium 5',
      tipo: 'Reserva de espacio',
      metodo: 'Mastercard •••• 8888',
      estado: 'completada',
      monto: 80
    },
    {
      id: 3,
      fecha: new Date('2024-11-05'),
      descripcion: 'Membresía Mensual',
      tipo: 'Suscripción',
      metodo: 'Visa •••• 4242',
      estado: 'completada',
      monto: 99
    },
    {
      id: 4,
      fecha: new Date('2024-11-18'),
      descripcion: 'Sala de Reuniones B',
      tipo: 'Reserva de espacio',
      metodo: 'Visa •••• 4242',
      estado: 'pendiente',
      monto: 120
    },
    {
      id: 5,
      fecha: new Date('2024-10-28'),
      descripcion: 'Auditorio Principal',
      tipo: 'Reserva de espacio - Cancelada',
      metodo: 'Mastercard •••• 8888',
      estado: 'reembolsada',
      monto: 200
    }
  ];

  savedCards = [
    { id: 1, brand: 'Visa', last4: '4242', expMonth: '12', expYear: '25', default: true },
    { id: 2, brand: 'Mastercard', last4: '8888', expMonth: '06', expYear: '26', default: false }
  ];

  ngOnInit(): void {
    // Cargar datos
  }

  getFilteredPayments(): any[] {
    if (this.selectedFilter === 'todas') {
      return this.payments;
    }
    return this.payments.filter(p => {
      if (this.selectedFilter === 'completadas') return p.estado === 'completada';
      if (this.selectedFilter === 'pendientes') return p.estado === 'pendiente';
      if (this.selectedFilter === 'reembolsadas') return p.estado === 'reembolsada';
      return true;
    });
  }

  getPaymentIcon(metodo: string): string {
    if (metodo.includes('Visa')) return 'credit_card';
    if (metodo.includes('Mastercard')) return 'credit_card';
    return 'payment';
  }

  getEstadoLabel(estado: string): string {
    const labels: { [key: string]: string } = {
      'completada': 'Completada',
      'pendiente': 'Pendiente',
      'reembolsada': 'Reembolsada',
      'fallida': 'Fallida'
    };
    return labels[estado] || estado;
  }

  getEstadoBadgeStatus(estado: string): any {
    const statusMap: { [key: string]: any } = {
      'completada': 'disponible',
      'pendiente': 'pendiente',
      'reembolsada': 'reservado',
      'fallida': 'cancelado'
    };
    return statusMap[estado] || 'pendiente';
  }

  viewInvoice(payment: any): void {
    console.log('Ver factura:', payment);
  }

  downloadInvoice(payment: any): void {
    console.log('Descargar factura:', payment);
  }

  requestRefund(payment: any): void {
    console.log('Solicitar reembolso:', payment);
  }

  setDefault(card: any): void {
    console.log('Set default card:', card);
  }

  editCard(card: any): void {
    console.log('Edit card:', card);
  }

  removeCard(card: any): void {
    console.log('Remove card:', card);
  }
}