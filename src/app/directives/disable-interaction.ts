import {booleanAttribute, Directive, input} from '@angular/core';

@Directive({
  selector: '[appDisableInteraction]',
  host: {
    '[attr.inert]': "appDisableInteraction() ? '' : null",
    '[style.pointer-events]': "appDisableInteraction() ? 'none' : 'auto'",
    '[style.opacity]': "appDisableInteraction() ? '0.5' : '1'",
    '[style.user-select]': "appDisableInteraction() ? 'none' : 'auto'",
    '[attr.aria-disabled]': 'appDisableInteraction()',
  },
})
export class DisableInteractionDirective {
  /**
   * Если true, блокирует любое взаимодействие с элементом.
   */
  readonly appDisableInteraction = input<boolean, unknown>(false, {
    transform: booleanAttribute,
  });
}
