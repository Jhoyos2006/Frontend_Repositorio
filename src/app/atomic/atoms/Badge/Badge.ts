import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="getBadgeClasses()">
      <span *ngIf="showDot" [class]="getDotClasses()"></span>
      {{ label }}
    </span>
  `
})
export class BadgeComponent {
  @Input() label: string = '';
  @Input() status: 'disponible' | 'ocupado' | 'reservado' | 'pendiente' | 'cancelado' = 'disponible';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() showDot: boolean = true;

  getBadgeClasses(): string {
    const baseClasses = 'inline-flex items-center gap-1.5 font-medium rounded-full border';
    
    const sizeClasses = {
      small: 'px-2 py-0.5 text-xs',
      medium: 'px-3 py-1 text-sm',
      large: 'px-4 py-1.5 text-base'
    };

    const statusClasses = {
      disponible: 'bg-green-50 text-green-700 border-green-200',
      ocupado: 'bg-red-50 text-red-700 border-red-200',
      reservado: 'bg-blue-50 text-blue-700 border-blue-200',
      pendiente: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      cancelado: 'bg-gray-50 text-gray-700 border-gray-200'
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${statusClasses[this.status]}`;
  }

  getDotClasses(): string {
    const statusDotClasses = {
      disponible: 'bg-green-500',
      ocupado: 'bg-red-500',
      reservado: 'bg-blue-500',
      pendiente: 'bg-yellow-500',
      cancelado: 'bg-gray-500'
    };

    return `w-2 h-2 rounded-full ${statusDotClasses[this.status]}`;
  }
}