import { Component } from '@angular/core';
import { InputMaskDirective } from '../../directives/input-mask';

@Component({
  selector: 'app-input-mask-demo',
  standalone: true,
  imports: [InputMaskDirective],
  templateUrl: './input-mask-demo.html',
  styleUrl: './input-mask-demo.css',
})
export class InputMaskDemo {}
