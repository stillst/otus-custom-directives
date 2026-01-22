import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ConfirmDirective } from '../../directives/confirm';

@Component({
  selector: 'app-confirm-demo',
  imports: [ConfirmDirective],
  templateUrl: './confirm-demo.html',
  styleUrl: './confirm-demo.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDemo {
  lastAction = signal<string>('Ничего не сделано');

  onDelete() {
    this.lastAction.set('Файл успешно "удален" (подтверждено)');
    console.log('Action confirmed: Delete');
  }

  onReset() {
    this.lastAction.set('Настройки сброшены (подтверждено)');
    console.log('Action confirmed: Reset');
  }
}
