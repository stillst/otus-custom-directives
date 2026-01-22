import {Directive, ElementRef, inject, input} from '@angular/core';

@Directive({
  selector: 'input[appInputMask]',
  host: {
    '(input)': 'onInput()',
  },
})
export class InputMaskDirective {
  private readonly el = inject(ElementRef<HTMLInputElement>);

  readonly mask = input.required<string>({ alias: 'appInputMask' });

  onInput(): void {
    const input = this.el.nativeElement;
    input.value = this.applyMask(input.value, this.mask());
  }

  private applyMask(value: string, mask: string): string {
    const clean = value.replace(/[^0-9a-zA-Z]/g, '');
    let result = '';
    let valueIndex = 0;

    for (const m of mask) {
      const v = clean[valueIndex];

      if (!v) {
        break;
      }

      if (m === '0' && /\d/.test(v)) {
        result += v;
        valueIndex++;
      } else if (m === 'A' && /[a-zA-Z]/.test(v)) {
        result += v;
        valueIndex++;
      } else if (m !== '0' && m !== 'A') {
        result += m;
      } else {
        // символ не подошёл — просто пропускаем
        valueIndex++;
      }
    }

    return result;
  }
}
