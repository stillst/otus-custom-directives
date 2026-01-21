import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../directives/highlight';

@Component({
  selector: 'app-highlight-demo',
  standalone: true,
  imports: [HighlightDirective, RouterLink],
  template: `
    <div class="container">
      <header>
        <div class="nav-back">
          <a routerLink="/" class="btn-back">← Back to Home</a>
        </div>
        <h1>Highlight Directive Demo</h1>
        <p>
          Hover over the elements below to see the <code>appHighlight</code> directive in action!
        </p>
      </header>

      <div class="demo-grid">
        <!-- Standard Hover with Default Color (Yellow) -->
        <div class="card" appHighlight>
          <h3>Default Highlight</h3>
          <p>I turn yellow on hover because that's the default color.</p>
        </div>

        <!-- Hover with Custom Color String -->
        <div class="card" appHighlight="cyan">
          <h3>Cyan Highlight</h3>
          <p>I highlighted myself with a custom color string: <code>cyan</code>.</p>
        </div>

        <!-- Hover with Color passed via defaultColor input -->
        <div class="card" appHighlight>
          <h3>Hex Code Highlight</h3>
          <p>I use a hex code via the <code>defaultColor</code> input: <code>#ffcccc</code>.</p>
        </div>

        <!-- Dynamic Highlight using a variable (emulated here) -->
        <div class="card" [appHighlight]="'lime'">
          <h3>Bound Highlight</h3>
          <p>My color is bound via <code>[appHighlight]</code>.</p>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: flex;
      justify-content: center;
      padding: 2rem;
      min-height: 100vh;
      background-color: #f9fafb;
      color: #111827;
      font-family:
        'Inter',
        system-ui,
        -apple-system,
        sans-serif;
    }

    .container {
      max-width: 800px;
      width: 100%;
    }

    .nav-back {
      text-align: left;
      margin-bottom: 1rem;
    }

    .btn-back {
      color: #6366f1;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.2s;
    }

    .btn-back:hover {
      color: #4f46e5;
    }

    header {
      text-align: center;
      margin-bottom: 3rem;
    }

    header h1 {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
      background: linear-gradient(to right, #4f46e5, #9333ea);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    header p {
      color: #4b5563;
      font-size: 1.1rem;
    }

    .demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .card {
      background: white;
      padding: 2rem;
      border-radius: 1rem;
      box-shadow:
        0 4px 6px -1px rgb(0 0 0 / 0.1),
        0 2px 4px -2px rgb(0 0 0 / 0.1);
      transition:
        transform 0.2s,
        box-shadow 0.2s,
        background-color 0.3s ease;
      cursor: default;
      border: 1px solid #e5e7eb;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow:
        0 10px 15px -3px rgb(0 0 0 / 0.1),
        0 4px 6px -4px rgb(0 0 0 / 0.1);
    }

    .card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
      color: #1f2937;
    }

    .card p {
      color: #4b5563;
      line-height: 1.5;
    }

    code {
      background-color: #f3f4f6;
      padding: 0.2rem 0.4rem;
      border-radius: 0.25rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.875em;
      color: #374151;
    }
  `,
})
export class HighlightDemo {}
