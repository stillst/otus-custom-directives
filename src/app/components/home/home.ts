import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="hero">
      <div class="content">
        <h1>Welcome to Otus Directives</h1>
        <p>This is a laboratory for experimenting with custom Angular directives.</p>

        <div class="actions">
          <a routerLink="/highlight" class="btn-primary"> Explore Highlight Directive </a>
          <a routerLink="/disable-interaction" class="btn-secondary"> Disable Interaction Demo </a>
          <a routerLink="/tooltip" class="btn-tooltip"> Tooltip Demo </a>
          <a routerLink="/input-mask" class="btn-mask"> Input Mask Demo </a>
          <a routerLink="/intersection" class="btn-intersection"> Intersection Demo </a>
          <a routerLink="/metrics" class="btn-metrics"> Metrics Demo </a>
          <a routerLink="/confirm" class="btn-confirm"> Action Confirmation </a>
          <a routerLink="/mat-button-color" class="btn-mat-color"> Mat Button Color </a>
          <a routerLink="/action-button" class="btn-action-composition"> 🚀 Directive Composition API </a>
          <a routerLink="/has-permission" class="btn-permission"> 🔐 Has Permission </a>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: 'Inter', system-ui, sans-serif;
      color: white;
    }

    .hero {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem 1rem;
      min-height: 100vh;
      text-align: center;
    }

    .content {
      max-width: 600px;
    }

    h1 {
      font-size: 3.5rem;
      font-weight: 900;
      margin-bottom: 1.5rem;
      letter-spacing: -0.02em;
      line-height: 1.2;
    }

    p {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 2.5rem;
      line-height: 1.6;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn-primary,
    .btn-secondary,
    .btn-tooltip,
    .btn-mask,
    .btn-intersection,
    .btn-metrics,
    .btn-confirm,
    .btn-mat-color,
    .btn-action-composition,
    .btn-permission {
      display: inline-block;
      padding: 1rem 2rem;
      border-radius: 0.75rem;
      font-weight: 700;
      font-size: 1.1rem;
      text-decoration: none;
      transition:
        transform 0.2s,
        box-shadow 0.2s;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .btn-primary {
      background: white;
      color: #4338ca;
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
      backdrop-filter: blur(10px);
    }

    .btn-tooltip {
      background: #10b981;
      color: white;
    }

    .btn-mask {
      background: #f59e0b;
      color: white;
    }

    .btn-intersection {
      background: #8b5cf6;
      color: white;
    }

    .btn-metrics {
      background: #ec4899;
      color: white;
    }

    .btn-confirm {
      background: #3b82f6;
      color: white;
    }

    .btn-mat-color {
      background: linear-gradient(45deg, #ff6b6b, #feca57);
      color: white;
    }

    .btn-action-composition {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.5);
      font-size: 1.2rem;
    }

    .btn-permission {
      background: linear-gradient(135deg, #1e3a5f 0%, #0d1b2a 100%);
      color: white;
      border: 2px solid #64b5f6;
    }

    .btn-primary:hover,
    .btn-secondary:hover,
    .btn-tooltip:hover,
    .btn-mask:hover,
    .btn-intersection:hover,
    .btn-metrics:hover,
    .btn-confirm:hover,
    .btn-mat-color:hover,
    .btn-action-composition:hover,
    .btn-permission:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .btn-tooltip:hover {
      background: #059669;
    }

    .btn-mask:hover {
      background: #d97706;
    }

    .btn-intersection:hover {
      background: #7c3aed;
    }

    .btn-metrics:hover {
      background: #db2777;
    }

    .btn-confirm:hover {
      background: #2563eb;
    }

    .btn-mat-color:hover {
      background: linear-gradient(45deg, #ee5a5a, #f5b84d);
    }

    .btn-action-composition:hover {
      background: linear-gradient(135deg, #5568d3 0%, #6a3f94 100%);
      transform: translateY(-3px) scale(1.02);
    }

    .btn-permission:hover {
      background: linear-gradient(135deg, #2a4a6f 0%, #1a2b3a 100%);
      border-color: #90caf9;
    }
  `,
})
export class HomeComponent {}
