import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  template: `
    <div [class]="getContainerClasses()">
      <mat-spinner 
        [diameter]="getDiameter()"
        [strokeWidth]="getStrokeWidth()"
        [color]="color"
      ></mat-spinner>
      <p *ngIf="message" [class]="getMessageClasses()">
        {{ message }}
      </p>
    </div>
  `
})
export class SpinnerComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
  @Input() message?: string;
  @Input() centered: boolean = true;

  getContainerClasses(): string {
    const baseClasses = 'flex flex-col items-center gap-3';
    const centerClass = this.centered ? 'justify-center min-h-[200px]' : '';
    return `${baseClasses} ${centerClass}`;
  }

  getDiameter(): number {
    const sizes = {
      sm: 24,
      md: 40,
      lg: 60
    };
    return sizes[this.size];
  }

  getStrokeWidth(): number {
    const widths = {
      sm: 3,
      md: 4,
      lg: 5
    };
    return widths[this.size];
  }

  getMessageClasses(): string {
    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg'
    };
    return `text-gray-600 font-medium ${sizeClasses[this.size]}`;
  }
}