import { Directive, ElementRef, inject, input, OnDestroy, OnInit, output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
})
export class ConfirmDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);

  /**
   * Текст сообщения для подтверждения.
   */
  message = input<string>('Вы уверены?', { alias: 'appConfirm' });

  /**
   * Событие, которое генерируется при подтверждении действия.
   */
  confirm = output<void>();

  private onClick = (event: Event) => {
    const isConfirmed = window.confirm(this.message());

    if (isConfirmed) {
      this.confirm.emit();
    } else {
      // Блокируем ВСЁ: и другие обработчики на этом элементе, и всплытие
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  };

  ngOnInit() {
    // Регистрируем обработчик на фазе захвата (capture: true)
    // Это гарантирует, что наш обработчик сработает ПЕРВЫМ
    this.el.nativeElement.addEventListener('click', this.onClick, true);
  }

  ngOnDestroy() {
    this.el.nativeElement.removeEventListener('click', this.onClick, true);
  }
}
