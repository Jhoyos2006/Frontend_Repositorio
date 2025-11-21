import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <mat-icon 
      [class]="getIconClasses()"
      [style.font-size.px]="customSize"
    >
      {{ name }}
    </mat-icon>
  `
})
export class IconComponent {
  @Input() name: string = '';
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() color: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'gray' = 'gray';
  @Input() customSize?: number;

  getIconClasses(): string {
    const sizeClasses = {
      xs: 'text-base',
      sm: 'text-lg',
      md: 'text-2xl',
      lg: 'text-3xl',
      xl: 'text-4xl'
    };

    const colorClasses = {
      primary: 'text-blue-600',
      secondary: 'text-purple-600',
      success: 'text-green-600',
      warning: 'text-yellow-600',
      danger: 'text-red-600',
      gray: 'text-gray-600'
    };

    return `${sizeClasses[this.size]} ${colorClasses[this.color]}`;
  }
}