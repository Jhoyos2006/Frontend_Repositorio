import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { InputComponent } from '../../atoms/input/input';
import { DatepickerComponent } from '../../atoms/DatePicker/DatePicker';
import { SelectComponent, SelectOption } from '../../atoms/Select/Select';
import { TextareaComponent } from '../../atoms/TextArea/TextArea';
import { CheckboxComponent } from '../../atoms/Checkbox/Checkbox';
import { SpinnerComponent } from '../../atoms/Spiner/Spiner';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatStepperModule,
    MatButtonModule,
    MatIconModule,
    InputComponent,
    DatepickerComponent,
    SelectComponent,
    TextareaComponent,
    CheckboxComponent,
    SpinnerComponent,
    FormsModule
  ],
  template: `
    <mat-card class="w-full max-w-4xl mx-auto">
      <mat-card-header class="p-6 border-b border-gray-200">
        <div class="flex items-center justify-between w-full">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">
              {{ isEditMode ? 'Modificar Reserva' : 'Nueva Reserva' }}
            </h2>
            <p class="text-sm text-gray-500 mt-1">
              Complete los siguientes pasos para {{ isEditMode ? 'modificar' : 'crear' }} su reserva
            </p>
          </div>
          <button mat-icon-button (click)="onCancel()">
            <mat-icon>close</mat-icon>
          </button>
        </div>
      </mat-card-header>

      <mat-card-content class="p-6">
        <mat-stepper [linear]="true" #stepper>
          
          <!-- Paso 1: Seleccionar Espacio -->
          <mat-step [stepControl]="espacioForm">
            <ng-template matStepLabel>Seleccionar Espacio</ng-template>
            <form [formGroup]="espacioForm" class="mt-6">
              
              <app-select
                label="Tipo de Espacio *"
                [options]="tiposEspacio"
                formControlName="tipo"
                errorMessage="Seleccione un tipo de espacio"
                class="mb-4"
              ></app-select>

              <app-select
                label="Espacio Específico *"
                [options]="espaciosDisponibles"
                formControlName="espacioId"
                errorMessage="Seleccione un espacio"
                class="mb-4"
              ></app-select>

              <app-input
                label="Capacidad requerida"
                type="number"
                icon="group"
                formControlName="capacidad"
                hint="Número de personas"
                class="mb-4"
              ></app-input>

              <div class="flex justify-end gap-2 mt-6">
                <button mat-raised-button color="primary" matStepperNext>
                  Siguiente
                  <mat-icon>arrow_forward</mat-icon>
                </button>
              </div>
            </form>
          </mat-step>

          <!-- Paso 2: Fecha y Hora -->
          <mat-step [stepControl]="fechaForm">
            <ng-template matStepLabel>Fecha y Hora</ng-template>
            <form [formGroup]="fechaForm" class="mt-6">
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <app-datepicker
                  label="Fecha de Reserva *"
                  formControlName="fecha"
                  [minDate]="minDate"
                  errorMessage="Seleccione una fecha"
                ></app-datepicker>

                <app-select
                  label="Duración *"
                  [options]="duracionOptions"
                  formControlName="duracion"
                  errorMessage="Seleccione la duración"
                ></app-select>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <app-input
                  label="Hora de Inicio *"
                  type="time"
                  icon="schedule"
                  formControlName="horaInicio"
                  errorMessage="Ingrese la hora de inicio"
                ></app-input>

                <app-input
                  label="Hora de Fin"
                  type="time"
                  icon="schedule"
                  formControlName="horaFin"
                  [disabled]="true"
                  hint="Se calcula automáticamente"
                ></app-input>
              </div>

              <!-- Verificar disponibilidad -->
              <div *ngIf="checking" class="mb-4">
                <app-spinner 
                  size="sm" 
                  message="Verificando disponibilidad..."
                  [centered]="false"
                ></app-spinner>
              </div>

              <div *ngIf="availabilityMessage" 
                   [class]="availabilityMessage.type === 'success' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'"
                   class="p-4 rounded-lg border mb-4">
                <div class="flex items-center gap-2">
                  <mat-icon [class]="availabilityMessage.type === 'success' ? 'text-green-600' : 'text-red-600'">
                    {{ availabilityMessage.type === 'success' ? 'check_circle' : 'error' }}
                  </mat-icon>
                  <p [class]="availabilityMessage.type === 'success' ? 'text-green-700' : 'text-red-700'">
                    {{ availabilityMessage.text }}
                  </p>
                </div>
              </div>

              <div class="flex justify-between gap-2 mt-6">
                <button mat-button matStepperPrevious>
                  <mat-icon>arrow_back</mat-icon>
                  Atrás
                </button>
                <button mat-raised-button color="primary" matStepperNext>
                  Siguiente
                  <mat-icon>arrow_forward</mat-icon>
                </button>
              </div>
            </form>
          </mat-step>

          <!-- Paso 3: Servicios Adicionales -->
          <mat-step [stepControl]="serviciosForm">
            <ng-template matStepLabel>Servicios Adicionales</ng-template>
            <form [formGroup]="serviciosForm" class="mt-6">
              
              <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-900 mb-3">Equipamiento</h3>
                <div class="space-y-2">
                  <app-checkbox
                    *ngFor="let equipo of equipamientoDisponible"
                    [label]="equipo.label + ' (+$' + equipo.precio + ')'"
                    [formControlName]="equipo.value"
                  ></app-checkbox>
                </div>
              </div>

              <app-textarea
                label="Comentarios o requisitos especiales"
                placeholder="Escriba cualquier solicitud especial..."
                [rows]="4"
                [maxLength]="500"
                [showCharCount]="true"
                formControlName="comentarios"
                class="mb-4"
              ></app-textarea>

              <div class="flex justify-between gap-2 mt-6">
                <button mat-button matStepperPrevious>
                  <mat-icon>arrow_back</mat-icon>
                  Atrás
                </button>
                <button mat-raised-button color="primary" matStepperNext>
                  Siguiente
                  <mat-icon>arrow_forward</mat-icon>
                </button>
              </div>
            </form>
          </mat-step>

          <!-- Paso 4: Resumen y Confirmación -->
          <mat-step>
            <ng-template matStepLabel>Confirmar</ng-template>
            <div class="mt-6">
              
              <!-- Resumen de la reserva -->
              <div class="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Resumen de la Reserva</h3>
                
                <div class="space-y-3">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Espacio:</span>
                    <span class="font-medium">{{ getSummaryData().espacio }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Fecha:</span>
                    <span class="font-medium">{{ getSummaryData().fecha }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Horario:</span>
                    <span class="font-medium">{{ getSummaryData().horario }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Duración:</span>
                    <span class="font-medium">{{ getSummaryData().duracion }}</span>
                  </div>
                  
                  <div *ngIf="getSummaryData().servicios.length > 0" class="pt-3 border-t border-gray-200">
                    <p class="text-gray-600 mb-2">Servicios adicionales:</p>
                    <ul class="list-disc list-inside space-y-1">
                      <li *ngFor="let servicio of getSummaryData().servicios" class="text-sm">
                        {{ servicio }}
                      </li>
                    </ul>
                  </div>
                </div>

                <!-- Precio total -->
                <div class="mt-6 pt-4 border-t border-gray-300">
                  <div class="flex justify-between items-center">
                    <span class="text-xl font-semibold text-gray-900">Total:</span>
                    <span class="text-3xl font-bold text-blue-600">\${{ calculateTotal() }}</span>
                  </div>
                </div>
              </div>

              <!-- Términos y condiciones -->
              <div class="mb-6">
                <app-checkbox
                  label="Acepto los términos y condiciones de reserva"
                  [(ngModel)]="acceptTerms"
                  [ngModelOptions]="{standalone: true}"
                ></app-checkbox>
              </div>

              <div class="flex justify-between gap-2">
                <button mat-button matStepperPrevious>
                  <mat-icon>arrow_back</mat-icon>
                  Atrás
                </button>
                <button 
                  mat-raised-button 
                  color="primary"
                  [disabled]="!acceptTerms || submitting"
                  (click)="onSubmit()"
                >
                  <mat-icon>{{ isEditMode ? 'save' : 'check' }}</mat-icon>
                  {{ isEditMode ? 'Guardar Cambios' : 'Confirmar Reserva' }}
                </button>
              </div>
            </div>
          </mat-step>
        </mat-stepper>
      </mat-card-content>
    </mat-card>
  `
})
export class ReservationFormComponent implements OnInit {
  @Input() isEditMode: boolean = false;
  @Input() reservationData: any = null;
  @Input() espacios: SelectOption[] = [];
  
  @Output() submit = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  espacioForm!: FormGroup;
  fechaForm!: FormGroup;
  serviciosForm!: FormGroup;

  minDate = new Date();
  acceptTerms = false;
  submitting = false;
  checking = false;
  availabilityMessage: any = null;

  tiposEspacio: SelectOption[] = [
    { value: 'sala', label: 'Sala de Reuniones' },
    { value: 'escritorio', label: 'Escritorio' },
    { value: 'oficina', label: 'Oficina Privada' },
    { value: 'auditorio', label: 'Auditorio' }
  ];

  espaciosDisponibles: SelectOption[] = [];

  duracionOptions: SelectOption[] = [
    { value: 1, label: '1 hora' },
    { value: 2, label: '2 horas' },
    { value: 3, label: '3 horas' },
    { value: 4, label: '4 horas' },
    { value: 8, label: 'Día completo' }
  ];

  equipamientoDisponible = [
    { value: 'proyector', label: 'Proyector', precio: 10 },
    { value: 'pizarra', label: 'Pizarra Digital', precio: 5 },
    { value: 'videoconferencia', label: 'Sistema de Videoconferencia', precio: 15 },
    { value: 'catering', label: 'Servicio de Catering', precio: 25 }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForms();
    if (this.isEditMode && this.reservationData) {
      this.loadReservationData();
    }
    this.espaciosDisponibles = this.espacios;
  }

  initForms(): void {
    this.espacioForm = this.fb.group({
      tipo: ['', Validators.required],
      espacioId: ['', Validators.required],
      capacidad: [1, [Validators.required, Validators.min(1)]]
    });

    this.fechaForm = this.fb.group({
      fecha: [new Date(), Validators.required],
      horaInicio: ['', Validators.required],
      horaFin: [{value: '', disabled: true}],
      duracion: [1, Validators.required]
    });

    this.serviciosForm = this.fb.group({
      proyector: [false],
      pizarra: [false],
      videoconferencia: [false],
      catering: [false],
      comentarios: ['']
    });

    // Auto-calcular hora de fin
    this.fechaForm.get('duracion')?.valueChanges.subscribe(() => {
      this.updateEndTime();
    });
    this.fechaForm.get('horaInicio')?.valueChanges.subscribe(() => {
      this.updateEndTime();
    });
  }

  updateEndTime(): void {
    const inicio = this.fechaForm.get('horaInicio')?.value;
    const duracion = this.fechaForm.get('duracion')?.value;
    
    if (inicio && duracion) {
      const [hours, minutes] = inicio.split(':').map(Number);
      const endHours = (hours + duracion) % 24;
      const endTime = `${endHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      this.fechaForm.patchValue({ horaFin: endTime });
    }
  }

  loadReservationData(): void {
    // Cargar datos existentes
    if (this.reservationData) {
      this.espacioForm.patchValue({
        tipo: this.reservationData.tipo,
        espacioId: this.reservationData.espacioId,
        capacidad: this.reservationData.capacidad
      });
      // ... más campos
    }
  }

  getSummaryData(): any {
    return {
      espacio: 'Sala de Reuniones A',
      fecha: this.fechaForm.get('fecha')?.value?.toLocaleDateString(),
      horario: `${this.fechaForm.get('horaInicio')?.value} - ${this.fechaForm.get('horaFin')?.value}`,
      duracion: `${this.fechaForm.get('duracion')?.value} hora(s)`,
      servicios: this.getSelectedServices()
    };
  }

  getSelectedServices(): string[] {
    const services: string[] = [];
    this.equipamientoDisponible.forEach(equipo => {
      if (this.serviciosForm.get(equipo.value)?.value) {
        services.push(equipo.label);
      }
    });
    return services;
  }

  calculateTotal(): number {
    let total = 100; // Precio base por hora
    const duracion = this.fechaForm.get('duracion')?.value || 1;
    total *= duracion;

    // Sumar servicios adicionales
    this.equipamientoDisponible.forEach(equipo => {
      if (this.serviciosForm.get(equipo.value)?.value) {
        total += equipo.precio * duracion;
      }
    });

    return total;
  }

  onSubmit(): void {
    if (this.espacioForm.valid && this.fechaForm.valid && this.acceptTerms) {
      this.submitting = true;
      
      const reservationData = {
        ...this.espacioForm.value,
        ...this.fechaForm.value,
        ...this.serviciosForm.value,
        total: this.calculateTotal()
      };

      this.submit.emit(reservationData);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}