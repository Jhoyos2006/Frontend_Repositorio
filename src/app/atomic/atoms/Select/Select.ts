import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSelectModule, MatFormFieldModule],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => SelectComponent),
    multi: true
  }],
  template: `
    <mat-form-field class="w-full" appearance="outline">
      <mat-label *ngIf="label">{{ label }}</mat-label>
      <mat-select
        [placeholder]="placeholder"
        [disabled]="disabled"
        [multiple]="multiple"
        [value]="value"
        (selectionChange)="onSelectionChange($event)"
        (blur)="onTouched()"
      >
        <mat-option *ngFor="let option of options" 
                    [value]="option.value"
                    [disabled]="option.disabled">
          {{ option.label }}
        </mat-option>
      </mat-select>
      <mat-error *ngIf="errorMessage">{{ errorMessage }}</mat-error>
      <mat-hint *ngIf="hint">{{ hint }}</mat-hint>
    </mat-form-field>
  `
})
export class SelectComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = 'Seleccionar';
  @Input() disabled: boolean = false;
  @Input() multiple: boolean = false;
  @Input() errorMessage: string = '';
  @Input() hint: string = '';
  @Input() options: SelectOption[] = [];
  
  value: any = null;
  
  onChange: any = () => {};
  onTouched: any = () => {};

  onSelectionChange(event: any): void {
    this.value = event.value;
    this.onChange(this.value);
  }

  writeValue(value: any): void {
    this.value = value;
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