import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class HighlightDirective {
  private readonly el = inject(ElementRef);

  //Чтобы задать дефолтное значение необходим transform
  readonly appHighlight = input<string, string>('yellow', {
    transform: (value: string) => value || "yellow"
  });

  onMouseEnter() {
    this.highlight(this.appHighlight());
  }

  onMouseLeave() {
    this.highlight('');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}
