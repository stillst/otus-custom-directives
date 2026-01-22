import { Component } from '@angular/core';
import { MetricsDirective } from '../../directives/metrics';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metrics-demo',
  standalone: true,
  imports: [CommonModule, MetricsDirective],
  templateUrl: './metrics-demo.html',
  styleUrl: './metrics-demo.css',
})
export class MetricsDemo {
  userData = {
    id: 123,
    role: 'admin',
    lastLogin: new Date().toISOString(),
  };
}
