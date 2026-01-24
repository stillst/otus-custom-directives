import {
  Directive,
  ElementRef,
  inject,
  input,
  OnDestroy,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class HighlightDirective implements OnDestroy {
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private timeoutId: number | null = null;

  //Чтобы задать дефолтное значение необходим transform
  readonly appHighlight = input<string, string>('yellow', {
    transform: (value: string) => value || 'yellow',
  });

  // Инпут для задержки перед убиранием цвета (в мс)
  readonly delay = input<number>(0);

  onMouseEnter() {
    this.clearTimer();
    this.highlight(this.appHighlight());
  }

  onMouseLeave() {
    const delayTime = this.delay();

    if (delayTime > 0) {
      this.timeoutId = setTimeout(() => {
        this.highlight('');
        this.timeoutId = null;
      }, delayTime);
    } else {
      this.highlight('');
    }
  }

  ngOnDestroy() {
    this.clearTimer();
  }

  private highlight(color: string) {
    //можно и так, но лучше трансформ
    //this.el.nativeElement.style.backgroundColor = color;
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);

    // const children = this.el.nativeElement.querySelectorAll('*');
    //
    // children.forEach((child: Element) => {
    //   this.renderer.setStyle(child, 'background-color', color);
    // });
  }

  private clearTimer() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
}
