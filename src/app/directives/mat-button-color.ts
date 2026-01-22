import { Directive, ElementRef, effect, inject, input } from '@angular/core';

@Directive({
  selector: '[appMatButtonColor]',
})
export class MatButtonColorDirective {
  private readonly el = inject(ElementRef<HTMLButtonElement>);

  /** Цвет фона кнопки */
  readonly appMatButtonColor = input.required<string>();

  constructor() {
    effect(() => {
      this.applyColor();
    });
  }

  private applyColor(): void {
    const color = this.appMatButtonColor();

    this.el.nativeElement.style.backgroundColor = color;
    this.el.nativeElement.style.color = '#fff';
  }
}
