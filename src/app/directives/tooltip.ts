import {
  Directive,
  ElementRef,
  EmbeddedViewRef,
  inject,
  input,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(focus)': 'show()',
    '(blur)': 'hide()',
  },
})
export class TooltipDirective  {
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly vcr = inject(ViewContainerRef);

  readonly appTooltip = input<string | TemplateRef<any>>('');

  private tooltipElement: HTMLElement | null = null;
  private viewRef: EmbeddedViewRef<any> | null = null;

  show() {
    const content = this.appTooltip();
    if (!content || this.tooltipElement) return;

    this.tooltipElement = this.renderer.createElement('div');
    this.renderer.addClass(this.tooltipElement, 'app-tooltip');

    if (content instanceof TemplateRef) {
      this.viewRef = this.vcr.createEmbeddedView(content);
      this.viewRef.rootNodes.forEach((node) => {
        this.renderer.appendChild(this.tooltipElement, node);
      });
    } else {
      const textNode = this.renderer.createText(content);
      this.renderer.appendChild(this.tooltipElement, textNode);
    }

    this.renderer.appendChild(document.body, this.tooltipElement);
    this.setPosition();
  }

  hide() {
    if (this.tooltipElement) {
      this.renderer.removeChild(document.body, this.tooltipElement);
      this.tooltipElement = null;
    }
    if (this.viewRef) {
      this.viewRef.destroy();
      this.viewRef = null;
    }
  }

  private setPosition() {
    if (!this.tooltipElement) return;

    const hostPos = this.el.nativeElement.getBoundingClientRect();
    const tooltipPos = this.tooltipElement.getBoundingClientRect();

    const top = hostPos.top - tooltipPos.height - 10;
    const left = hostPos.left + (hostPos.width - tooltipPos.width) / 2;

    this.renderer.setStyle(this.tooltipElement, 'top', `${top + window.scrollY}px`);
    this.renderer.setStyle(this.tooltipElement, 'left', `${left + window.scrollX}px`);
  }
}
