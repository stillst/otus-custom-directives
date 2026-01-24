import { Directive, ElementRef, inject, input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class HighlightDirective {
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  //Чтобы задать дефолтное значение необходим transform
  readonly appHighlight = input<string, string>('yellow', {
    transform: (value: string) => value || 'yellow',
  });

  onMouseEnter() {
    this.highlight(this.appHighlight());
  }

  onMouseLeave() {
    this.highlight('');
  }

  private highlight(color: string) {
    //использование renderer2
    //this.el.nativeElement.style.backgroundColor = color;
    //this.renderer.setProperty(this.el.nativeElement, 'innerHTML', '<img src="invalid-url" onerror="alert(\'XSS via Renderer2\')">');
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);
  }

  ngOnInit() {
    console.log("ngOnInit")
  }

  ngOnChanges() {
    console.log("ngOnChanges")
  }

  ngDoCheck() {
    console.log("ngDoCheck")
  }

  ngAfterContentInit() {
    console.log("ngAfterContentInit")
  }

  ngAfterContentChecked() {
    console.log("ngAfterContentChecked")
  }

  ngOnDestroy() {
    console.log("ngOnDestroy")
  }
}
