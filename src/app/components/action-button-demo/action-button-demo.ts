import { Component } from '@angular/core';
import { ActionButtonComponent } from '../action-button/action-button';
import { RouterLink } from '@angular/router';
import {HighlightDirective} from '../../directives/highlight';
import {TooltipDirective} from '../../directives/tooltip';
import {MetricsDirective} from '../../directives/metrics';
import {ConfirmDirective} from '../../directives/confirm';

@Component({
  selector: 'app-action-button-demo',
  standalone: true,
  imports: [ActionButtonComponent, RouterLink, HighlightDirective, TooltipDirective, MetricsDirective, ConfirmDirective],
  templateUrl: './action-button-demo.html',
  styleUrls: ['./action-button-demo.css'],
})
export class ActionButtonDemo {
  counter = 0;
  message = '';

  onSaveClick() {
    this.counter++;
    this.message = `Сохранение выполнено ${this.counter} раз(а)`;
    console.log('Save action confirmed!', { counter: this.counter });
  }

  onDeleteClick() {
    this.message = 'Удаление выполнено!';
    console.log('Delete action confirmed!');
  }

  onSimpleClick() {
    this.message = 'Простой клик без подтверждения';
    console.log('Simple click without confirmation');
  }
}
