import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  HasPermissionDirective,
  HasPermissionElseDirective,
} from '../../directives/has-permission';
import { PermissionService, Role, Permission } from '../../services/permission.service';

@Component({
  selector: 'app-has-permission-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, HasPermissionDirective, HasPermissionElseDirective, TitleCasePipe],
  templateUrl: './has-permission-demo.html',
  styleUrl: './has-permission-demo.css',
})
export class HasPermissionDemo {
  protected readonly permissionService = inject(PermissionService);

  protected readonly roles: Role[] = this.permissionService.getAvailableRoles();

  /**
   * Все доступные разрешения для демонстрации.
   */
  protected readonly allPermissions: Permission[] = [
    'user:read',
    'user:write',
    'user:delete',
    'admin:access',
    'admin:manage',
    'reports:view',
    'reports:export',
    'settings:edit',
  ];

  /**
   * Обработчик смены роли.
   */
  protected onRoleChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.permissionService.setRole(select.value as Role);
  }
}
