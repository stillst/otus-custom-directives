import { Component, input, output } from '@angular/core';
import { HighlightDirective } from '../../directives/highlight';
import { TooltipDirective } from '../../directives/tooltip';
import { MetricsDirective } from '../../directives/metrics';
import { ConfirmDirective } from '../../directives/confirm';

/**
 * Компонент ActionButton демонстрирует использование Directive Composition API.
 * Все директивы применяются автоматически через hostDirectives.
 */
@Component({
  selector: 'app-action-button',
  standalone: true,
  templateUrl: './action-button.html',
  styleUrls: ['./action-button.css'],
  hostDirectives: [
    {
      directive: HighlightDirective,
      inputs: ['appHighlight:highlight', 'delay'],
    },
    {
      directive: TooltipDirective,
      inputs: ['appTooltip: tooltip'],
    },
    {
      directive: ConfirmDirective,
      inputs: ['appConfirm: confirmMessage'],
      outputs: ['confirm'],
    },
    {
      directive: MetricsDirective,
      inputs: ['appMetrics: eventName', 'metricsPayload'],
    },
  ],
})
export class ActionButtonComponent {
  /**
   * Вариант стиля кнопки
   */
  variant = input<'primary' | 'secondary' | 'danger'>('primary');

}
