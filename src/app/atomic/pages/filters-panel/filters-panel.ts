import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { SelectComponent, SelectOption } from '../../atoms/Select/Select';
import { CheckboxComponent } from '../../atoms/Checkbox/Checkbox';
import { InputComponent } from '../../atoms/input/input';

@Component({
  selector: 'app-filters-panel',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatExpansionModule,
    MatButtonModule,
    SelectComponent,
    CheckboxComponent,
    InputComponent
  ],
  template: `
    <div class="bg-white rounded-lg shadow-md p-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900">Filtros</h3>
        <button
          mat-button
          color="primary"
          (click)="onReset()"
        >
          Limpiar
        </button>
      </div>

      <form [formGroup]="filterForm">
        
        <!-- Tipo de Espacio -->
        <mat-expansion-panel [expanded]="true" class="mb-2">
          <mat-expansion-panel-header>
            <mat-panel-title>Tipo de Espacio</mat-panel-title>
          </mat-expansion-panel-header>
          
          <div class="space-y-2 pt-2">
            <app-checkbox
              *ngFor="let tipo of tiposEspacio"
              [label]="tipo.label"
              [formControlName]="tipo.value"
            ></app-checkbox>
          </div>
        </mat-expansion-panel>

        <!-- Capacidad -->
        <mat-expansion-panel [expanded]="true" class="mb-2">
          <mat-expansion-panel-header>
            <mat-panel-title>Capacidad</mat-panel-title>
          </mat-expansion-panel-header>
          
          <div class="pt-2">
            <app-select
              label="Número de personas"
              [options]="capacidadOptions"
              formControlName="capacidad"
            ></app-select>
          </div>
        </mat-expansion-panel>

        <!-- Rango de Precio -->
        <mat-expansion-panel [expanded]="true" class="mb-2">
          <mat-expansion-panel-header>
            <mat-panel-title>Precio por hora</mat-panel-title>
          </mat-expansion-panel-header>
          
          <div class="grid grid-cols-2 gap-2 pt-2">
            <app-input
              label="Mínimo"
              type="number"
              placeholder="$0"
              formControlName="precioMin"
            ></app-input>
            <app-input
              label="Máximo"
              type="number"
              placeholder="$200"
              formControlName="precioMax"
            ></app-input>
          </div>
        </mat-expansion-panel>

        <!-- Equipamiento -->
        <mat-expansion-panel [expanded]="true" class="mb-2">
          <mat-expansion-panel-header>
            <mat-panel-title>Equipamiento</mat-panel-title>
          </mat-expansion-panel-header>
          
          <div class="space-y-2 pt-2">
            <app-checkbox
              *ngFor="let equipo of equipamiento"
              [label]="equipo.label"
              [formControlName]="equipo.value"
            ></app-checkbox>
          </div>
        </mat-expansion-panel>

        <!-- Disponibilidad -->
        <mat-expansion-panel [expanded]="true" class="mb-2">
          <mat-expansion-panel-header>
            <mat-panel-title>Disponibilidad</mat-panel-title>
          </mat-expansion-panel-header>
          
          <div class="space-y-2 pt-2">
            <app-checkbox
              label="Solo disponibles ahora"
              formControlName="soloDisponibles"
            ></app-checkbox>
          </div>
        </mat-expansion-panel>

        <!-- Botón Aplicar -->
        <button
          mat-raised-button
          color="primary"
          class="w-full mt-4"
          (click)="onApply()"
        >
          Aplicar Filtros
        </button>
      </form>
    </div>
  `,
  styles: [`
    ::ng-deep .mat-expansion-panel {
      box-shadow: none !important;
      border: 1px solid #e5e7eb;
    }
  `]
})
export class FiltersPanelComponent {
  @Output() filtersApplied = new EventEmitter<any>();

  filterForm: FormGroup;

  tiposEspacio = [
    { value: 'sala', label: 'Sala de Reuniones' },
    { value: 'escritorio', label: 'Escritorio' },
    { value: 'oficina', label: 'Oficina Privada' },
    { value: 'auditorio', label: 'Auditorio' }
  ];

  capacidadOptions: SelectOption[] = [
    { value: '', label: 'Cualquiera' },
    { value: 1, label: '1 persona' },
    { value: 2, label: '2-4 personas' },
    { value: 5, label: '5-10 personas' },
    { value: 11, label: '10+ personas' }
  ];

  equipamiento = [
    { value: 'wifi', label: 'WiFi' },
    { value: 'proyector', label: 'Proyector' },
    { value: 'pizarra', label: 'Pizarra' },
    { value: 'tv', label: 'TV' },
    { value: 'aire', label: 'Aire Acondicionado' },
    { value: 'cafetera', label: 'Cafetera' }
  ];

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      // Tipos
      sala: [false],
      escritorio: [false],
      oficina: [false],
      auditorio: [false],
      // Capacidad
      capacidad: [''],
      // Precio
      precioMin: [''],
      precioMax: [''],
      // Equipamiento
      wifi: [false],
      proyector: [false],
      pizarra: [false],
      tv: [false],
      aire: [false],
      cafetera: [false],
      // Disponibilidad
      soloDisponibles: [false]
    });
  }

  onApply(): void {
    const filters = this.filterForm.value;
    this.filtersApplied.emit(filters);
  }

  onReset(): void {
    this.filterForm.reset();
    this.onApply();
  }
}