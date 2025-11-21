import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TextareaComponent),
    multi: true
  }],
  template: `
    <mat-form-field class="w-full" appearance="outline">
      <mat-label *ngIf="label">{{ label }}</mat-label>
      <textarea
        matInput
        [placeholder]="placeholder"
        [disabled]="disabled"
        [rows]="rows"
        [value]="value"
        (input)="onInput($event)"
        (blur)="onTouched()"
      ></textarea>
      <mat-error *ngIf="errorMessage">{{ errorMessage }}</mat-error>
      <mat-hint *ngIf="showCharCount && maxLength">
        {{ value.length }} / {{ maxLength }}
      </mat-hint>
    </mat-form-field>
  `
})
export class TextareaComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() rows: number = 4;
  @Input() maxLength?: number;
  @Input() disabled: boolean = false;
  @Input() errorMessage: string = '';
  @Input() showCharCount: boolean = false;
  
  value: string = '';
  
  onChange: any = () => {};
  onTouched: any = () => {};

  onInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.value = textarea.value;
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