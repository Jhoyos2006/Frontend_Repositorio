import { Directive, Input } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';

@Directive({
  selector: '[appTooltip]',
  standalone: true,
  hostDirectives: [{
    directive: MatTooltip, // <-- No MatTooltipModule
    inputs: ['matTooltip', 'matTooltipPosition', 'matTooltipShowDelay']
  }]
})
export class TooltipDirective {
  @Input() appTooltip: string = '';
  @Input() tooltipPosition: 'above' | 'below' | 'left' | 'right' = 'above';
  @Input() tooltipDelay: number = 500;
}
