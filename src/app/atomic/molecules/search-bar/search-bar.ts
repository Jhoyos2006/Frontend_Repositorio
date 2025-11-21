import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <div class="flex items-center gap-2 w-full">
      <mat-form-field class="flex-1" appearance="outline">
        <mat-icon matPrefix class="text-gray-400">search</mat-icon>
        <input
          matInput
          [placeholder]="placeholder"
          [(ngModel)]="searchTerm"
          (ngModelChange)="onSearchChange($event)"
          (keyup.enter)="onSearch()"
        />
        <button
          *ngIf="searchTerm"
          matSuffix
          mat-icon-button
          (click)="clearSearch()"
        >
          <mat-icon>close</mat-icon>
        </button>
      </mat-form-field>
      
      <button
        *ngIf="showSearchButton"
        mat-raised-button
        color="primary"
        (click)="onSearch()"
        class="h-14"
      >
        <mat-icon>search</mat-icon>
        <span class="ml-2">{{ searchButtonText }}</span>
      </button>
      
      <button
        *ngIf="showFilterButton"
        mat-icon-button
        (click)="onFilterClick.emit()"
        class="h-14"
      >
        <mat-icon>filter_list</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    
    mat-form-field {
      width: 100%;
    }
  `]
})
export class SearchBarComponent {
  @Input() placeholder: string = 'Buscar...';
  @Input() showSearchButton: boolean = false;
  @Input() searchButtonText: string = 'Buscar';
  @Input() showFilterButton: boolean = false;
  @Input() debounceTime: number = 300;
  
  @Output() search = new EventEmitter<string>();
  @Output() onFilterClick = new EventEmitter<void>();
  
  searchTerm: string = '';
  private debounceTimer: any;

  onSearchChange(term: string): void {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.search.emit(term);
    }, this.debounceTime);
  }

  onSearch(): void {
    this.search.emit(this.searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.search.emit('');
  }
}