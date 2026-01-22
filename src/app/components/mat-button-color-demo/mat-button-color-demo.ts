import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonColorDirective } from '../../directives/mat-button-color';

@Component({
  selector: 'app-mat-button-color-demo',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, MatButtonColorDirective],
  templateUrl: './mat-button-color-demo.html',
  styleUrl: './mat-button-color-demo.css',
})
export class MatButtonColorDemo {
  // Динамический цвет для демонстрации
  readonly dynamicColor = signal('#ff5722');

  // Предустановленные кастомные цвета
  readonly customColors = [
    { name: 'Deep Orange', value: '#ff5722' },
    { name: 'Pink', value: '#e91e63' },
    { name: 'Teal', value: '#009688' },
    { name: 'Lime', value: '#cddc39' },
    { name: 'Purple', value: '#9c27b0' },
    { name: 'Cyan', value: '#00bcd4' },
  ];

  setDynamicColor(color: string) {
    this.dynamicColor.set(color);
  }
}
