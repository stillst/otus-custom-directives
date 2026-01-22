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
      letter-spacing: -0.05em;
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
    }

    .btn-primary,
    .btn-secondary {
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

    .btn-primary:hover,
    .btn-secondary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .btn-tooltip {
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
      background: #10b981;
      color: white;
    }

    .btn-tooltip:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
      background: #059669;
    }
  `,
})
export class HomeComponent {}
