import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-chip',
  standalone: true,
  imports: [CommonModule, MatChipsModule, MatIconModule],
  template: `
    <mat-chip 
      [class]="getChipClasses()"
      [disabled]="disabled"
      [removable]="removable"
      (removed)="onRemove.emit()"
    >
      <mat-icon *ngIf="icon" class="mr-1">{{ icon }}</mat-icon>
      {{ label }}
      <button *ngIf="removable" matChipRemove>
        <mat-icon>cancel</mat-icon>
      </button>
    </mat-chip>
  `
})
export class ChipComponent {
  @Input() label: string = '';
  @Input() icon?: string;
  @Input() removable: boolean = false;
  @Input() disabled: boolean = false;
  @Input() variant: 'filled' | 'outlined' | 'basic' = 'filled';
  @Input() color: 'primary' | 'accent' | 'warn' | 'default' = 'default';
  @Input() size: 'small' | 'medium' = 'medium';
  
  @Output() onRemove = new EventEmitter<void>();

  getChipClasses(): string {
    const baseClasses = 'inline-flex items-center';
    
    const sizeClasses = {
      small: 'text-xs px-2 py-1',
      medium: 'text-sm px-3 py-1.5'
    };

    const variantClasses = {
      filled: 'bg-gray-200 text-gray-800',
      outlined: 'border border-gray-300 bg-transparent',
      basic: 'bg-transparent'
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]}`;
  }
}