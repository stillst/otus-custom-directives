import { Directive, inject, input } from '@angular/core';
import { MetricsService } from '../services/metrics.service';
import { MetricsContextService } from '../services/metrics-context.service';

@Directive({
  selector: '[appMetrics]',
  host: {
    '(click)': 'onClick()',
  },
})
export class MetricsDirective {
  private metricsService = inject(MetricsService);
  private metricsContext = inject(MetricsContextService);

  // вот зачем нужен alias
  eventName = input.required<string>({ alias: 'appMetrics' });
  metricsPayload = input<Record<string, unknown>>();

  onClick() {
    const payload = {
      ...this.metricsContext.commonData(),
      ...this.metricsPayload(),
      timestamp: new Date().toISOString(),
    };

    this.metricsService.sendEvent(this.eventName(), payload);
  }
}
