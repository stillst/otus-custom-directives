import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Permission, PermissionService } from '../services/permission.service';

/**
 * Контекст, передаваемый в else-шаблон директивы.
 * Содержит информацию о причине отказа в доступе.
 */
export interface HasPermissionContext {
  /** Список отсутствующих разрешений */
  $implicit: Permission[];
  /** Все разрешения текущего пользователя */
  userPermissions: Permission[];
  /** Режим проверки */
  mode: 'all' | 'any';
}

/**
 * Вспомогательная директива для типизации контекста в else-блоках.
 * Применяется к ng-template.
 *
 * @example
 * <ng-template appHasPermissionElse let-missing let-userPerms="userPermissions">
 *   ...
 * </ng-template>
 */
@Directive({
  selector: 'ng-template[appHasPermissionElse]',
})
export class HasPermissionElseDirective {
  static ngTemplateContextGuard(
    dir: HasPermissionElseDirective,
    ctx: any,
  ): ctx is HasPermissionContext {
    return true;
  }
}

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
 *
 * <!-- С else блоком и контекстом -->
 * <div *appHasPermission="['admin:access', 'user:delete']; else denied">
 *   Контент для администраторов
 * </div>
 * <ng-template #denied let-missing let-required="required" let-mode="mode">
 *   <div>
 *     Отсутствуют разрешения: {{ missing.join(', ') }}
 *     <br>Требуется ({{ mode }}): {{ required.join(', ') }}
 *   </div>
 * </ng-template>
 * ```
 */
@Directive({
  selector: '[appHasPermission]',
})
export class HasPermissionDirective {
  /**
   * Статический гард для типизации контекста в шаблоне.
   */
  static ngTemplateContextGuard(
    dir: HasPermissionDirective,
    ctx: any,
  ): ctx is HasPermissionContext {
    return true;
  }

  private readonly templateRef = inject(TemplateRef<HasPermissionContext>);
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
  readonly appHasPermissionElse = input<TemplateRef<HasPermissionContext> | null>(null);

  private hasView = false;
  private hasElseView = false;

  constructor() {
    // Используем effect для реактивного обновления при смене роли
    effect(() => {
      const permissions = this.appHasPermission();
      const mode = this.appHasPermissionMode();
      const elseTemplate = this.appHasPermissionElse();

      // Подписываемся на изменения permissions из сервиса

      const permissionArray = Array.isArray(permissions) ? permissions : [permissions];
      const hasPermission = this.checkPermission(permissionArray, mode);
      const missingPermissions = this.getMissingPermissions(permissionArray);

      this.updateView(hasPermission, elseTemplate, {
        $implicit: missingPermissions,
        userPermissions: this.permissionService.permissions(),
        mode,
      });
    });
  }

  /**
   * Проверяет наличие разрешений.
   */
  private checkPermission(permissions: Permission[], mode: 'all' | 'any'): boolean {
    if (mode === 'any') {
      return this.permissionService.hasAnyPermission(permissions);
    }

    return this.permissionService.hasAllPermissions(permissions);
  }

  /**
   * Возвращает список отсутствующих разрешений.
   */
  private getMissingPermissions(permissions: Permission[]): Permission[] {
    return permissions.filter((p) => !this.permissionService.hasPermission(p));
  }

  /**
   * Обновляет представление на основе результата проверки.
   */
  private updateView(
    hasPermission: boolean,
    elseTemplate: TemplateRef<HasPermissionContext> | null,
    elseContext: HasPermissionContext,
  ): void {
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
      // Передаём контекст и в основной шаблон (missingPermissions будет [])
      this.viewContainer.createEmbeddedView(this.templateRef, elseContext);
      this.hasView = true;
    } else if (shouldShowElse) {
      // Передаём контекст в else-шаблон с информацией об отсутствующих разрешениях
      this.viewContainer.createEmbeddedView(elseTemplate, elseContext);
      this.hasElseView = true;
    }
  }
}
