import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { InputComponent } from '../../atoms/input/input';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, InputComponent],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => FormFieldComponent),
    multi: true
  }],
  template: `
    <div class="mb-4">
      <label *ngIf="label" class="block text-sm font-medium text-gray-700 mb-1">
        {{ label }}
        <span *ngIf="required" class="text-red-500 ml-1">*</span>
      </label>
      
      <app-input
        [placeholder]="placeholder"
        [type]="type"
        [disabled]="disabled"
        [icon]="icon"
        [errorMessage]="showError ? errorMessage : ''"
        [hint]="hint"
        [(ngModel)]="value"
        (ngModelChange)="onValueChange($event)"
        (blur)="onTouched()"
      ></app-input>
      
      <p *ngIf="helperText && !showError" class="mt-1 text-xs text-gray-500">
        {{ helperText }}
      </p>
    </div>
  `
})
export class FormFieldComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' = 'text';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() errorMessage: string = '';
  @Input() helperText: string = '';
  @Input() hint: string = '';
  @Input() icon?: string;
  @Input() showError: boolean = false;
  
  value: any = '';
  
  onChange: any = () => {};
  onTouched: any = () => {};

  onValueChange(newValue: any): void {
    this.value = newValue;
    this.onChange(this.value);
  }

  writeValue(value: any): void {
    this.value = value || '';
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