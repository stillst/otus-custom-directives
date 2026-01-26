import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Permission, PermissionService } from '../services/permission.service';

/**
 * Структурная директива для условного отображения элементов
 * на основе разрешений пользователя.
 *
 * @example
 * ```html
 * <!-- Одно разрешение -->
 * <div *appHasPermission="'admin:access'">
 *   Только для администраторов
 * </div>
 *
 * <!-- Несколько разрешений (все должны быть) -->
 * <div *appHasPermission="['user:read', 'user:write']">
 *   Требуются оба разрешения
 * </div>
 *
 * <!-- Любое из разрешений -->
 * <div *appHasPermission="['admin:access', 'reports:export']; mode: 'any'">
 *   Достаточно одного из разрешений
 * </div>
 *
 * <!-- С else блоком -->
 * <div *appHasPermission="'admin:access'; else noPermission">
 *   Контент для администраторов
 * </div>
 * <ng-template #noPermission>
 *   <div>У вас нет доступа к этому разделу</div>
 * </ng-template>
 * ```
 */
@Directive({
  selector: '[appHasPermission]',
})
export class HasPermissionDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly permissionService = inject(PermissionService);

  /**
   * Требуемое разрешение или массив разрешений.
   */
  readonly appHasPermission = input.required<Permission | Permission[]>();

  /**
   * Режим проверки: 'all' - все разрешения, 'any' - любое из разрешений.
   */
  readonly appHasPermissionMode = input<'all' | 'any'>('all');

  /**
   * Альтернативный шаблон, отображаемый при отсутствии разрешений.
   */
  readonly appHasPermissionElse = input<TemplateRef<unknown> | null>(null);

  private hasView = false;
  private hasElseView = false;

  constructor() {
    // Используем effect для реактивного обновления при смене роли
    effect(() => {
      const permissions = this.appHasPermission();
      const mode = this.appHasPermissionMode();
      const elseTemplate = this.appHasPermissionElse();

      // Подписываемся на изменения permissions из сервиса
      this.permissionService.permissions();

      const hasPermission = this.checkPermission(permissions, mode);
      this.updateView(hasPermission, elseTemplate);
    });
  }

  /**
   * Проверяет наличие разрешений.
   */
  private checkPermission(permissions: Permission | Permission[], mode: 'all' | 'any'): boolean {
    const permissionArray = Array.isArray(permissions) ? permissions : [permissions];

    if (mode === 'any') {
      return this.permissionService.hasAnyPermission(permissionArray);
    }

    return this.permissionService.hasAllPermissions(permissionArray);
  }

  /**
   * Обновляет представление на основе результата проверки.
   */
  private updateView(hasPermission: boolean, elseTemplate: TemplateRef<unknown> | null): void {
    const shouldShowMain = hasPermission;
    const shouldShowElse = !hasPermission && elseTemplate !== null;

    // Если состояние не изменилось, ничего не делаем
    if (this.hasView === shouldShowMain && this.hasElseView === shouldShowElse) {
      return;
    }

    // Очищаем контейнер
    this.viewContainer.clear();
    this.hasView = false;
    this.hasElseView = false;

    // Показываем нужный шаблон
    if (shouldShowMain) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (shouldShowElse) {
      this.viewContainer.createEmbeddedView(elseTemplate);
      this.hasElseView = true;
    }
  }
}
