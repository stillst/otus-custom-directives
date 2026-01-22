import { Directive, ElementRef, inject, input, OnDestroy, OnInit, output } from '@angular/core';

export interface IntersectionOptions {
  root?: HTMLElement;
  rootMargin?: string;
  threshold?: number | number[];
  once?: boolean;
}

@Directive({
  selector: '[appIntersection]',
})
export class IntersectionDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef);
  private observer: IntersectionObserver | null = null;

  /**
   * Options for IntersectionObserver
   */
  readonly appIntersection = input<IntersectionOptions>();

  /**
   * Emits when visibility changes
   */
  readonly intersect = output<boolean>();

  ngOnInit() {
    this.createObserver();
  }

  ngOnDestroy() {
    this.disconnect();
  }

  private createObserver() {
    const options = this.appIntersection() || {};
    const { once, ...observerOptions } = options;

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const isVisible = entry.isIntersecting;
        this.intersect.emit(isVisible);

        if (isVisible && once) {
          this.disconnect();
        }
      });
    }, observerOptions);

    this.observer.observe(this.el.nativeElement);
  }

  private disconnect() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}
