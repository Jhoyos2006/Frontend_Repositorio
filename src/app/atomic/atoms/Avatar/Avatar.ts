import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getAvatarClasses()">
      <img 
        *ngIf="src; else initials" 
        [src]="src" 
        [alt]="alt"
        class="w-full h-full object-cover"
      />
      <ng-template #initials>
        <span [class]="getInitialsClasses()">
          {{ getInitials() }}
        </span>
      </ng-template>
      <span 
        *ngIf="showStatus" 
        [class]="getStatusClasses()"
      ></span>
    </div>
  `
})
export class AvatarComponent {
  @Input() src?: string;
  @Input() name: string = '';
  @Input() alt: string = 'Avatar';
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() showStatus: boolean = false;
  @Input() status: 'online' | 'offline' | 'busy' = 'offline';
  @Input() shape: 'circle' | 'square' = 'circle';

  getAvatarClasses(): string {
    const baseClasses = 'relative inline-flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600';
    
    const sizeClasses = {
      xs: 'w-6 h-6',
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
      xl: 'w-16 h-16'
    };

    const shapeClass = this.shape === 'circle' ? 'rounded-full' : 'rounded-lg';

    return `${baseClasses} ${sizeClasses[this.size]} ${shapeClass}`;
  }

  getInitialsClasses(): string {
    const sizeClasses = {
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
      xl: 'text-2xl'
    };

    return `font-semibold text-white ${sizeClasses[this.size]}`;
  }

  getStatusClasses(): string {
    const baseClasses = 'absolute bottom-0 right-0 rounded-full border-2 border-white';
    
    const sizeClasses = {
      xs: 'w-1.5 h-1.5',
      sm: 'w-2 h-2',
      md: 'w-2.5 h-2.5',
      lg: 'w-3 h-3',
      xl: 'w-4 h-4'
    };

    const statusClasses = {
      online: 'bg-green-500',
      offline: 'bg-gray-400',
      busy: 'bg-red-500'
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${statusClasses[this.status]}`;
  }

  getInitials(): string {
    if (!this.name) return '?';
    
    const names = this.name.trim().split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return names[0].substring(0, 2).toUpperCase();
  }
}