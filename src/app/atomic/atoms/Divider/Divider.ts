import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-divider',
  standalone: true,
  imports: [CommonModule, MatDividerModule],
  template: `
    <mat-divider 
      [inset]="inset"
      [vertical]="vertical"
      [class]="getDividerClasses()"
    ></mat-divider>
  `
})
export class DividerComponent {
  @Input() inset: boolean = false;
  @Input() vertical: boolean = false;
  @Input() spacing: 'none' | 'sm' | 'md' | 'lg' = 'md';
  @Input() color: 'light' | 'medium' | 'dark' = 'medium';

  getDividerClasses(): string {
    const spacingClasses = {
      none: '',
      sm: this.vertical ? 'mx-2' : 'my-2',
      md: this.vertical ? 'mx-4' : 'my-4',
      lg: this.vertical ? 'mx-6' : 'my-6'
    };

    const colorClasses = {
      light: 'border-gray-200',
      medium: 'border-gray-300',
      dark: 'border-gray-400'
    };

    return `${spacingClasses[this.spacing]} ${colorClasses[this.color]}`;
  }
}