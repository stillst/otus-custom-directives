import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TooltipDirective } from '../../directives/tooltip';

@Component({
  selector: 'app-tooltip-demo',
  imports: [TooltipDirective],
  templateUrl: './tooltip-demo.html',
  styleUrl: './tooltip-demo.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipDemo {}
