import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-datepicker',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatDatepickerModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatNativeDateModule
  ],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DatepickerComponent),
    multi: true
  }],
  template: `
    <mat-form-field class="w-full" appearance="outline">
      <mat-label *ngIf="label">{{ label }}</mat-label>
      <input
        matInput
        [matDatepicker]="picker"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [min]="minDate"
        [max]="maxDate"
        [value]="value"
        (dateChange)="onDateChange($event)"
        (blur)="onTouched()"
      />
      <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
      <mat-datepicker #picker></mat-datepicker>
      <mat-error *ngIf="errorMessage">{{ errorMessage }}</mat-error>
      <mat-hint *ngIf="hint">{{ hint }}</mat-hint>
    </mat-form-field>
  `
})
export class DatepickerComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = 'Seleccionar fecha';
  @Input() disabled: boolean = false;
  @Input() errorMessage: string = '';
  @Input() hint: string = '';
  @Input() minDate?: Date;
  @Input() maxDate?: Date;
  
  value: Date | null = null;
  
  onChange: any = () => {};
  onTouched: any = () => {};

  onDateChange(event: any): void {
    this.value = event.value;
    this.onChange(this.value);
  }

  writeValue(value: Date): void {
    this.value = value || null;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}