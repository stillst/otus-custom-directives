import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { DisableInteractionDirective } from '../../directives/disable-interaction';

@Component({
  selector: 'app-disable-interaction-demo',
  imports: [DisableInteractionDirective],
  templateUrl: './disable-interaction-demo.html',
  styleUrl: './disable-interaction-demo.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DisableInteractionDemo {
  isDisabled = signal(false);
  logs = signal<string[]>([]);

  logClick(element: string = 'Блок') {
    this.addLog(`Клик по: ${element}`);
  }

  logInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.addLog(`Ввод текста: ${value}`);
  }

  private addLog(message: string) {
    const time = new Date().toLocaleTimeString();
    this.logs.update((l) => [`[${time}] ${message}`, ...l].slice(0, 10));
  }
}
