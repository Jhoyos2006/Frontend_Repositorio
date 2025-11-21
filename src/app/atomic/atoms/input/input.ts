import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputComponent),
    multi: true
  }],
  template: `
    <div class="w-full">
      <label *ngIf="label" class="block text-sm font-medium text-gray-700 mb-1">
        {{ label }}
        <span *ngIf="required" class="text-red-500 ml-1">*</span>
      </label>
      
      <div class="relative">
        <!-- Ícono prefijo -->
        <div *ngIf="icon" class="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <span class="material-icons text-gray-400 text-xl">{{ icon }}</span>
        </div>

        <!-- Input -->
        <input
          [type]="type"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [value]="value"
          (input)="onInput($event)"
          (blur)="onTouched()"
          [class]="getInputClasses()"
        />

        <!-- Ícono sufijo (opcional) -->
        <div *ngIf="suffixIcon" class="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer">
          <span class="material-icons text-gray-400 text-xl hover:text-gray-600">{{ suffixIcon }}</span>
        </div>
      </div>

      <!-- Mensaje de error -->
      <p *ngIf="errorMessage" class="mt-1 text-sm text-red-600 flex items-center gap-1">
        <span>⚠️</span>
        {{ errorMessage }}
      </p>

      <!-- Hint -->
      <p *ngIf="hint && !errorMessage" class="mt-1 text-sm text-gray-500">
        {{ hint }}
      </p>
    </div>
  `
})
export class InputComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'time' = 'text';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  @Input() errorMessage: string = '';
  @Input() hint: string = '';
  @Input() icon?: string;
  @Input() suffixIcon?: string;
  @Input() customClass: string = '';
  
  value: string = '';
  
  onChange: any = () => {};
  onTouched: any = () => {};

  getInputClasses(): string {
    const baseClasses = 'w-full px-4 py-3 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2';
    const iconPadding = this.icon ? 'pl-11' : '';
    const suffixPadding = this.suffixIcon ? 'pr-11' : '';
    const errorClasses = this.errorMessage 
      ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200';
    const disabledClasses = this.disabled 
      ? 'bg-gray-100 cursor-not-allowed text-gray-500' 
      : 'bg-white hover:border-gray-400';

    return `${baseClasses} ${iconPadding} ${suffixPadding} ${errorClasses} ${disabledClasses} ${this.customClass}`;
  }

  getIconSymbol(iconName: string): string {
    const icons: { [key: string]: string } = {
      'email': '✉',
      'lock': '🔒',
      'person': '👤',
      'phone': '📱',
      'search': '🔍',
      'calendar': '📅',
      'location': '📍',
      'home': '🏠',
      'work': '💼',
      'settings': '⚙️',
      'visibility': '👁',
      'visibility_off': '🙈'
    };
    return icons[iconName] || '';
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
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