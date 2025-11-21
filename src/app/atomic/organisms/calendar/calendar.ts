import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BadgeComponent } from '../../atoms/Badge/Badge';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  reservations: any[];
}

@Component({
  selector: 'app-calendar-view',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    BadgeComponent
  ],
  template: `
    <mat-card class="w-full">
      <mat-card-header class="p-4 border-b border-gray-200">
        <div class="flex items-center justify-between w-full">
          <div class="flex items-center gap-4">
            <button mat-icon-button (click)="previousMonth()">
              <mat-icon>chevron_left</mat-icon>
            </button>
            <h2 class="text-xl font-bold text-gray-900 min-w-[200px] text-center">
              {{ getMonthYear() }}
            </h2>
            <button mat-icon-button (click)="nextMonth()">
              <mat-icon>chevron_right</mat-icon>
            </button>
          </div>
          
          <div class="flex gap-2">
            <button 
              mat-stroked-button 
              (click)="goToToday()"
              [disabled]="isCurrentMonthView()"
            >
              Hoy
            </button>
            <button mat-raised-button color="primary" (click)="onNewReservation()">
              <mat-icon>add</mat-icon>
              Nueva Reserva
            </button>
          </div>
        </div>
      </mat-card-header>

      <mat-card-content class="p-4">
        <!-- Días de la semana -->
        <div class="grid grid-cols-7 gap-2 mb-2">
          <div 
            *ngFor="let day of weekDays"
            class="text-center text-sm font-semibold text-gray-600 py-2"
          >
            {{ day }}
          </div>
        </div>

        <!-- Días del mes -->
        <div class="grid grid-cols-7 gap-2">
          <div
            *ngFor="let day of calendarDays"
            [class]="getDayClasses(day)"
            (click)="onDayClick(day)"
          >
            <!-- Número del día -->
            <div class="flex items-center justify-between mb-1">
              <span [class]="getDayNumberClasses(day)">
                {{ day.date.getDate() }}
              </span>
              <span 
                *ngIf="day.reservations.length > 0"
                class="text-xs bg-blue-600 text-white px-1.5 py-0.5 rounded-full"
              >
                {{ day.reservations.length }}
              </span>
            </div>

            <!-- Indicadores de reservas -->
            <div class="space-y-1">
              <div
                *ngFor="let reservation of day.reservations.slice(0, 2)"
                class="text-xs p-1 rounded truncate cursor-pointer hover:shadow-md transition-shadow"
                [class.bg-blue-100]="reservation.estado === 'confirmada'"
                [class.bg-yellow-100]="reservation.estado === 'pendiente'"
                [class.bg-gray-100]="reservation.estado === 'cancelada'"
                [class.text-blue-700]="reservation.estado === 'confirmada'"
                [class.text-yellow-700]="reservation.estado === 'pendiente'"
                [class.text-gray-700]="reservation.estado === 'cancelada'"
                (click)="onReservationClick(reservation, $event)"
              >
                {{ reservation.horaInicio }} - {{ reservation.espacio }}
              </div>
              <div
                *ngIf="day.reservations.length > 2"
                class="text-xs text-blue-600 font-medium pl-1"
              >
                +{{ day.reservations.length - 2 }} más
              </div>
            </div>
          </div>
        </div>

        <!-- Leyenda -->
        <div class="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 bg-blue-100 rounded"></div>
            <span class="text-sm text-gray-600">Confirmada</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 bg-yellow-100 rounded"></div>
            <span class="text-sm text-gray-600">Pendiente</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 bg-gray-100 rounded"></div>
            <span class="text-sm text-gray-600">Cancelada</span>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class CalendarViewComponent implements OnInit {
  @Input() reservations: any[] = [];
  @Output() dayClick = new EventEmitter<Date>();
  @Output() reservationClick = new EventEmitter<any>();
  @Output() newReservation = new EventEmitter<void>();

  currentDate: Date = new Date();
  calendarDays: CalendarDay[] = [];
  weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  ngOnInit(): void {
    this.generateCalendar();
  }

  generateCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const prevMonthLastDay = new Date(year, month, 0);
    
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    const daysInPrevMonth = prevMonthLastDay.getDate();
    
    this.calendarDays = [];
    
    // Días del mes anterior
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, daysInPrevMonth - i);
      this.calendarDays.push({
        date,
        isCurrentMonth: false,
        isToday: this.isToday(date),
        reservations: this.getReservationsForDate(date)
      });
    }
    
    // Días del mes actual
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      this.calendarDays.push({
        date,
        isCurrentMonth: true,
        isToday: this.isToday(date),
        reservations: this.getReservationsForDate(date)
      });
    }
    
    // Días del mes siguiente
    const remainingDays = 42 - this.calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(year, month + 1, i);
      this.calendarDays.push({
        date,
        isCurrentMonth: false,
        isToday: this.isToday(date),
        reservations: this.getReservationsForDate(date)
      });
    }
  }

  getReservationsForDate(date: Date): any[] {
    return this.reservations.filter(r => {
      const reservationDate = new Date(r.fecha);
      return reservationDate.toDateString() === date.toDateString();
    });
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }

  isCurrentMonthView(): boolean {
    const today = new Date();
    return this.currentDate.getMonth() === today.getMonth() &&
           this.currentDate.getFullYear() === today.getFullYear();
  }

  previousMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }

  goToToday(): void {
    this.currentDate = new Date();
    this.generateCalendar();
  }

  getMonthYear(): string {
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return `${months[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
  }

  getDayClasses(day: CalendarDay): string {
    const baseClasses = 'min-h-[100px] p-2 border border-gray-200 rounded-lg cursor-pointer transition-all hover:shadow-md';
    const monthClass = day.isCurrentMonth ? 'bg-white' : 'bg-gray-50';
    const todayClass = day.isToday ? 'ring-2 ring-blue-500' : '';
    
    return `${baseClasses} ${monthClass} ${todayClass}`;
  }

  getDayNumberClasses(day: CalendarDay): string {
    const baseClasses = 'font-semibold';
    const monthClass = day.isCurrentMonth ? 'text-gray-900' : 'text-gray-400';
    const todayClass = day.isToday ? 'bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : '';
    
    return `${baseClasses} ${monthClass} ${todayClass}`;
  }

  onDayClick(day: CalendarDay): void {
    this.dayClick.emit(day.date);
  }

  onReservationClick(reservation: any, event: Event): void {
    event.stopPropagation();
    this.reservationClick.emit(reservation);
  }

  onNewReservation(): void {
    this.newReservation.emit();
  }
}