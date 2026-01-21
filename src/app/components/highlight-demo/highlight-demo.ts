import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../directives/highlight';

@Component({
  selector: 'app-highlight-demo',
  standalone: true,
  imports: [HighlightDirective, RouterLink],
  templateUrl: './highlight-demo.html',
  styleUrl: './highlight-demo.css',
})
export class HighlightDemo {}
