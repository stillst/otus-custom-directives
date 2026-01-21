import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HighlightDemo } from './components/highlight-demo/highlight-demo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HighlightDemo],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('otus-directives');
}
