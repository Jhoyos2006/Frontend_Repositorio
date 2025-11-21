import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { InputComponent } from '../../atoms/input/input';
import { TextareaComponent } from '../../atoms/TextArea/TextArea';
import { SelectComponent, SelectOption } from '../../atoms/Select/Select';
import { CheckboxComponent } from '../../atoms/Checkbox/Checkbox';
import { ToggleComponent } from '../../atoms/Toggle/Toggle';

@Component({
  selector: 'app-space-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatStepperModule,
    MatSnackBarModule,
    InputComponent,
    TextareaComponent,
    SelectComponent,
    CheckboxComponent,
    ToggleComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="container mx-auto px-4 max-w-4xl">
        
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">
              {{ isEditMode ? 'Editar Espacio' : 'Nuevo Espacio' }}
            </h1>
            <p class="text-gray-600 mt-1">
              {{ isEditMode ? 'Modifica la información del espacio' : 'Completa el formulario para crear un nuevo espacio' }}
            </p>
          </div>
          <button mat-button routerLink="/admin/espacios">
            <mat-icon>arrow_back</mat-icon>
            Volver
          </button>
        </div>

        <!-- Formulario con Stepper -->
        <mat-card>
          <mat-card-content class="p-6">
            <mat-stepper [linear]="true" #stepper>
              
              <!-- Paso 1: Información Básica -->
              <mat-step [stepControl]="basicInfoForm">
                <ng-template matStepLabel>Información Básica</ng-template>
                
                <form [formGroup]="basicInfoForm" class="mt-6">
                  
                  <div class="mb-4">
                    <app-input
                      label="Nombre del Espacio"
                      type="text"
                      icon="meeting_room"
                      placeholder="Ej: Sala de Reuniones A1"
                      formControlName="nombre"
                      [required]="true"
                      [errorMessage]="getError('basicInfoForm', 'nombre')"
                    ></app-input>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <app-select
                        label="Tipo de Espacio"
                        [options]="tiposEspacio"
                        formControlName="tipo"
                        [errorMessage]="getError('basicInfoForm', 'tipo')"
                      ></app-select>
                    </div>
                    <div>
                      <app-input
                        label="Capacidad (personas)"
                        type="number"
                        icon="group"
                        placeholder="8"
                        formControlName="capacidad"
                        [required]="true"
                        [errorMessage]="getError('basicInfoForm', 'capacidad')"
                      ></app-input>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <app-input
                        label="Área (m²)"
                        type="number"
                        icon="square_foot"
                        placeholder="25"
                        formControlName="area"
                        [errorMessage]="getError('basicInfoForm', 'area')"
                      ></app-input>
                    </div>
                    <div>
                      <app-input
                        label="Ubicación/Piso"
                        type="text"
                        icon="location_on"
                        placeholder="Ej: Piso 2, Ala Norte"
                        formControlName="ubicacion"
                      ></app-input>
                    </div>
                  </div>

                  <div class="mb-4">
                    <app-textarea
                      label="Descripción"
                      placeholder="Describe las características principales del espacio..."
                      formControlName="descripcion"
                      [rows]="4"
                      [maxLength]="500"
                      [showCharCount]="true"
                      [errorMessage]="getError('basicInfoForm', 'descripcion')"
                    ></app-textarea>
                  </div>

                  <div class="mb-4">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Estado del Espacio
                    </label>
                    <app-toggle
                      label="Disponible para reservas"
                      formControlName="disponible"
                    ></app-toggle>
                  </div>

                  <div class="flex justify-end gap-2 mt-6">
                    <button mat-raised-button color="primary" matStepperNext>
                      Siguiente
                      <mat-icon>arrow_forward</mat-icon>
                    </button>
                  </div>
                </form>
              </mat-step>

              <!-- Paso 2: Precios y Horarios -->
              <mat-step [stepControl]="pricingForm">
                <ng-template matStepLabel>Precios y Horarios</ng-template>
                
                <form [formGroup]="pricingForm" class="mt-6">
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <app-input
                        label="Precio por Hora ($)"
                        type="number"
                        icon="attach_money"
                        placeholder="50"
                        formControlName="precioHora"
                        [required]="true"
                        [errorMessage]="getError('pricingForm', 'precioHora')"
                      ></app-input>
                    </div>
                    <div>
                      <app-input
                        label="Precio por Día ($)"
                        type="number"
                        icon="today"
                        placeholder="300"
                        formControlName="precioDia"
                      ></app-input>
                    </div>
                    <div>
                      <app-input
                        label="Precio por Mes ($)"
                        type="number"
                        icon="calendar_month"
                        placeholder="5000"
                        formControlName="precioMes"
                      ></app-input>
                    </div>
                  </div>

                  <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <h3 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <mat-icon class="text-blue-600">schedule</mat-icon>
                      Horario de Disponibilidad
                    </h3>
                    <div class="grid grid-cols-2 gap-4">
                      <div>
                        <app-input
                          label="Hora de Apertura"
                          type="time"
                          formControlName="horaApertura"
                        ></app-input>
                      </div>
                      <div>
                        <app-input
                          label="Hora de Cierre"
                          type="time"
                          formControlName="horaCierre"
                        ></app-input>
                      </div>
                    </div>
                  </div>

                  <div class="mb-4">
                    <label class="block text-sm font-medium text-gray-700 mb-3">
                      Días Disponibles
                    </label>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <app-checkbox
                        *ngFor="let dia of diasSemana"
                        [label]="dia.label"
                        [formControlName]="dia.value"
                      ></app-checkbox>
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

              <!-- Paso 3: Equipamiento y Servicios -->
              <mat-step [stepControl]="equipmentForm">
                <ng-template matStepLabel>Equipamiento</ng-template>
                
                <form [formGroup]="equipmentForm" class="mt-6">
                  
                  <div class="mb-6">
                    <h3 class="font-semibold text-gray-900 mb-4">Equipamiento Incluido</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div *ngFor="let equipo of equipamientoDisponible" 
                           class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div class="flex items-center gap-3">
                          <mat-icon class="text-gray-400">{{ equipo.icon }}</mat-icon>
                          <div>
                            <p class="font-medium text-gray-900">{{ equipo.label }}</p>
                            <p class="text-xs text-gray-500">{{ equipo.description }}</p>
                          </div>
                        </div>
                        <app-checkbox
                          [formControlName]="equipo.value"
                        ></app-checkbox>
                      </div>
                    </div>
                  </div>

                  <div class="mb-4">
                    <app-textarea
                      label="Equipamiento Adicional"
                      placeholder="Describe otro equipamiento no listado..."
                      formControlName="equipamientoAdicional"
                      [rows]="3"
                    ></app-textarea>
                  </div>

                  <div class="mb-6">
                    <h3 class="font-semibold text-gray-900 mb-4">Servicios Especiales</h3>
                    <div class="space-y-3">
                      <app-checkbox
                        label="Servicio de limpieza incluido"
                        formControlName="servicioLimpieza"
                      ></app-checkbox>
                      <app-checkbox
                        label="Servicio de catering disponible"
                        formControlName="servicioCatering"
                      ></app-checkbox>
                      <app-checkbox
                        label="Soporte técnico incluido"
                        formControlName="soporteTecnico"
                      ></app-checkbox>
                      <app-checkbox
                        label="Acceso 24/7"
                        formControlName="acceso24h"
                      ></app-checkbox>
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

              <!-- Paso 4: Imágenes y Normas -->
              <mat-step [stepControl]="mediaForm">
                <ng-template matStepLabel>Imágenes y Normas</ng-template>
                
                <form [formGroup]="mediaForm" class="mt-6">
                  
                  <!-- Upload de Imágenes -->
                  <div class="mb-6">
                    <h3 class="font-semibold text-gray-900 mb-3">Imágenes del Espacio</h3>
                    <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                      <mat-icon class="text-gray-400 text-5xl mb-2">cloud_upload</mat-icon>
                      <p class="text-gray-600 mb-2">Arrastra imágenes aquí o haz clic para seleccionar</p>
                      <p class="text-sm text-gray-500">PNG, JPG hasta 5MB (máximo 5 imágenes)</p>
                      <input type="file" multiple accept="image/*" class="hidden" #fileInput>
                      <button mat-stroked-button class="mt-4" (click)="fileInput.click()">
                        <mat-icon>add_photo_alternate</mat-icon>
                        Seleccionar Imágenes
                      </button>
                    </div>
                    
                    <!-- Preview de imágenes (simulado) -->
                    <div class="grid grid-cols-3 gap-3 mt-4">
                      <div *ngFor="let i of [1,2,3]" 
                           class="relative aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                        <mat-icon class="text-gray-400">image</mat-icon>
                        <button mat-icon-button class="!absolute top-1 right-1 !bg-white">
                          <mat-icon class="text-red-600">close</mat-icon>
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- URLs de Imágenes (alternativa) -->
                  <div class="mb-6">
                    <app-textarea
                      label="URLs de Imágenes (una por línea)"
                      placeholder="https://ejemplo.com/imagen1.jpg"
                      formControlName="imagenesUrls"
                      [rows]="3"
                      hint="Puedes pegar URLs directas de imágenes"
                    ></app-textarea>
                  </div>

                  <!-- Normas y Reglas -->
                  <div class="mb-6">
                    <h3 class="font-semibold text-gray-900 mb-3">Normas del Espacio</h3>
                    <app-textarea
                      label="Reglas y Restricciones"
                      placeholder="Ej: No fumar, Capacidad máxima 8 personas, Mantener volumen moderado..."
                      formControlName="normas"
                      [rows]="5"
                      [maxLength]="1000"
                      [showCharCount]="true"
                    ></app-textarea>
                  </div>

                  <div class="mb-4">
                    <app-textarea
                      label="Usos Ideales"
                      placeholder="Ej: Reuniones de equipo, Presentaciones, Workshops..."
                      formControlName="usosIdeales"
                      [rows]="3"
                    ></app-textarea>
                  </div>

                  <div class="flex justify-between gap-2 mt-6">
                    <button mat-button matStepperPrevious>
                      <mat-icon>arrow_back</mat-icon>
                      Atrás
                    </button>
                    <button mat-raised-button color="primary" matStepperNext>
                      Revisar
                      <mat-icon>arrow_forward</mat-icon>
                    </button>
                  </div>
                </form>
              </mat-step>

              <!-- Paso 5: Resumen y Confirmación -->
              <mat-step>
                <ng-template matStepLabel>Confirmar</ng-template>
                
                <div class="mt-6">
                  <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-2">Resumen del Espacio</h3>
                    <p class="text-gray-600">Revisa la información antes de guardar</p>
                  </div>

                  <!-- Resumen en Cards -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    
                    <!-- Información Básica -->
                    <mat-card>
                      <div class="p-4">
                        <h4 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <mat-icon class="text-blue-600">info</mat-icon>
                          Información Básica
                        </h4>
                        <dl class="space-y-2 text-sm">
                          <div class="flex justify-between">
                            <dt class="text-gray-600">Nombre:</dt>
                            <dd class="font-medium">{{ basicInfoForm.value.nombre }}</dd>
                          </div>
                          <div class="flex justify-between">
                            <dt class="text-gray-600">Tipo:</dt>
                            <dd class="font-medium">{{ basicInfoForm.value.tipo }}</dd>
                          </div>
                          <div class="flex justify-between">
                            <dt class="text-gray-600">Capacidad:</dt>
                            <dd class="font-medium">{{ basicInfoForm.value.capacidad }} personas</dd>
                          </div>
                          <div class="flex justify-between">
                            <dt class="text-gray-600">Estado:</dt>
                            <dd>
                              <span class="px-2 py-1 text-xs rounded-full"
                                    [class.bg-green-100]="basicInfoForm.value.disponible"
                                    [class.text-green-700]="basicInfoForm.value.disponible"
                                    [class.bg-red-100]="!basicInfoForm.value.disponible"
                                    [class.text-red-700]="!basicInfoForm.value.disponible">
                                {{ basicInfoForm.value.disponible ? 'Disponible' : 'No disponible' }}
                              </span>
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </mat-card>

                    <!-- Precios -->
                    <mat-card>
                      <div class="p-4">
                        <h4 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <mat-icon class="text-green-600">attach_money</mat-icon>
                          Precios
                        </h4>
                        <dl class="space-y-2 text-sm">
                          <div class="flex justify-between">
                            <dt class="text-gray-600">Por hora:</dt>
                            <dd class="font-bold text-green-600">\${{ pricingForm.value.precioHora }}</dd>
                          </div>
                          <div class="flex justify-between" *ngIf="pricingForm.value.precioDia">
                            <dt class="text-gray-600">Por día:</dt>
                            <dd class="font-bold text-green-600">\${{ pricingForm.value.precioDia }}</dd>
                          </div>
                          <div class="flex justify-between" *ngIf="pricingForm.value.precioMes">
                            <dt class="text-gray-600">Por mes:</dt>
                            <dd class="font-bold text-green-600">\${{ pricingForm.value.precioMes }}</dd>
                          </div>
                          <div class="flex justify-between pt-2 border-t">
                            <dt class="text-gray-600">Horario:</dt>
                            <dd class="font-medium text-right">
                              {{ pricingForm.value.horaApertura || '00:00' }} - 
                              {{ pricingForm.value.horaCierre || '23:59' }}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </mat-card>
                  </div>

                  <!-- Equipamiento Seleccionado -->
                  <mat-card class="mb-6">
                    <div class="p-4">
                      <h4 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <mat-icon class="text-purple-600">devices</mat-icon>
                        Equipamiento y Servicios
                      </h4>
                      <div class="flex flex-wrap gap-2">
                        <span *ngFor="let equipo of getSelectedEquipment()" 
                              class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                          {{ equipo }}
                        </span>
                      </div>
                    </div>
                  </mat-card>

                  <!-- Botones de Acción -->
                  <div class="flex justify-between gap-3">
                    <button mat-button matStepperPrevious>
                      <mat-icon>arrow_back</mat-icon>
                      Atrás
                    </button>
                    <div class="flex gap-3">
                      <button mat-button (click)="onCancel()">
                        Cancelar
                      </button>
                      <button 
                        mat-raised-button 
                        color="primary"
                        [disabled]="loading"
                        (click)="onSubmit()">
                        <mat-icon *ngIf="!loading">{{ isEditMode ? 'save' : 'check' }}</mat-icon>
                        <span *ngIf="loading">Guardando...</span>
                        <span *ngIf="!loading">{{ isEditMode ? 'Guardar Cambios' : 'Crear Espacio' }}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </mat-step>

            </mat-stepper>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `
})
export class SpaceFormComponent implements OnInit {
  basicInfoForm!: FormGroup;
  pricingForm!: FormGroup;
  equipmentForm!: FormGroup;
  mediaForm!: FormGroup;
  
  isEditMode = false;
  spaceId: string | null = null;
  loading = false;

  tiposEspacio: SelectOption[] = [
    { value: 'sala_reunion', label: 'Sala de Reuniones' },
    { value: 'escritorio', label: 'Escritorio' },
    { value: 'oficina', label: 'Oficina Privada' },
    { value: 'auditorio', label: 'Auditorio' },
    { value: 'sala_conferencias', label: 'Sala de Conferencias' },
    { value: 'espacio_colaborativo', label: 'Espacio Colaborativo' }
  ];

  diasSemana = [
    { value: 'lunes', label: 'Lunes' },
    { value: 'martes', label: 'Martes' },
    { value: 'miercoles', label: 'Miércoles' },
    { value: 'jueves', label: 'Jueves' },
    { value: 'viernes', label: 'Viernes' },
    { value: 'sabado', label: 'Sábado' },
    { value: 'domingo', label: 'Domingo' }
  ];

  equipamientoDisponible = [
    { value: 'wifi', label: 'WiFi Alta Velocidad', icon: 'wifi', description: 'Conexión rápida' },
    { value: 'proyector', label: 'Proyector', icon: 'videocam', description: '4K' },
    { value: 'pizarra', label: 'Pizarra', icon: 'dashboard', description: 'Digital/tradicional' },
    { value: 'tv', label: 'TV/Monitor', icon: 'tv', description: '55" o mayor' },
    { value: 'audio', label: 'Sistema de Audio', icon: 'volume_up', description: 'Altavoces profesionales' },
    { value: 'aire', label: 'Aire Acondicionado', icon: 'ac_unit', description: 'Climatizado' },
    { value: 'cafetera', label: 'Cafetera', icon: 'coffee', description: 'Café ilimitado' },
    { value: 'videoconf', label: 'Videoconferencia', icon: 'video_call', description: 'Zoom/Teams ready' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForms();
    
    // Verificar si es modo edición
    this.spaceId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.spaceId;
    
    if (this.isEditMode) {
      this.loadSpaceData();
    }
  }

  initForms(): void {
    // Paso 1: Información Básica
    this.basicInfoForm = this.fb.group({
      nombre: ['', Validators.required],
      tipo: ['', Validators.required],
      capacidad: [1, [Validators.required, Validators.min(1)]],
      area: [''],
      ubicacion: [''],
      descripcion: ['', Validators.required],
      disponible: [true]
    });

    // Paso 2: Precios
    this.pricingForm = this.fb.group({
      precioHora: ['', [Validators.required, Validators.min(0)]],
      precioDia: [''],
      precioMes: [''],
      horaApertura: ['08:00'],
      horaCierre: ['18:00'],
      lunes: [true],
      martes: [true],
      miercoles: [true],
      jueves: [true],
      viernes: [true],
      sabado: [false],
      domingo: [false]
    });

    // Paso 3: Equipamiento
    this.equipmentForm = this.fb.group({
      wifi: [false],
      proyector: [false],
      pizarra: [false],
      tv: [false],
      audio: [false],
      aire: [false],
      cafetera: [false],
      videoconf: [false],
      equipamientoAdicional: [''],
      servicioLimpieza: [true],
      servicioCatering: [false],
      soporteTecnico: [false],
      acceso24h: [false]
    });

    // Paso 4: Imágenes
    this.mediaForm = this.fb.group({
      imagenesUrls: [''],
      normas: [''],
      usosIdeales: ['']
    });
  }

  loadSpaceData(): void {
    // TODO: Cargar datos del espacio desde el servicio
    console.log('Cargar espacio ID:', this.spaceId);
  }

  getError(formName: string, field: string): string {
    const form = (this as any)[formName] as FormGroup;
    const control = form.get(field);
    
    if (control?.hasError('required')) return 'Este campo es requerido';
    if (control?.hasError('min')) return 'El valor mínimo es ' + control.errors?.['min'].min;
    return '';
  }

  getSelectedEquipment(): string[] {
    const equipment: string[] = [];
    const equipmentValues = this.equipmentForm.value;
    
    this.equipamientoDisponible.forEach(equipo => {
      if (equipmentValues[equipo.value]) {
        equipment.push(equipo.label);
      }
    });
    
    return equipment;
  }

  onSubmit(): void {
    if (this.basicInfoForm.valid && this.pricingForm.valid) {
      this.loading = true;
      
      const spaceData = {
        ...this.basicInfoForm.value,
        ...this.pricingForm.value,
        ...this.equipmentForm.value,
        ...this.mediaForm.value
      };
      
      console.log('Datos del espacio:', spaceData);
      
      // TODO: Llamar al servicio para guardar
      
      // Simular guardado
      setTimeout(() => {
        this.loading = false;
        this.snackBar.open(
          this.isEditMode ? 'Espacio actualizado exitosamente' : 'Espacio creado exitosamente',
          'Cerrar',
          { duration: 3000, panelClass: ['success-snackbar'] }
        );
        this.router.navigate(['/admin/espacios']);
      }, 1500);
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/espacios']);
  }
}