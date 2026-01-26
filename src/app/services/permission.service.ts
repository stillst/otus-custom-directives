import { Injectable, signal, computed } from '@angular/core';

/**
 * Типы разрешений в системе.
 */
export type Permission = 
  | 'user:read' 
  | 'user:write' 
  | 'user:delete'
  | 'admin:access' 
  | 'admin:manage'
  | 'reports:view'
  | 'reports:export'
  | 'settings:edit';

/**
 * Роли пользователей.
 */
export type Role = 'guest' | 'user' | 'manager' | 'admin';

/**
 * Маппинг ролей на разрешения.
 */
const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  guest: ['user:read'],
  user: ['user:read', 'user:write', 'reports:view'],
  manager: ['user:read', 'user:write', 'reports:view', 'reports:export', 'settings:edit'],
  admin: [
    'user:read',
    'user:write',
    'user:delete',
    'admin:access',
    'admin:manage',
    'reports:view',
    'reports:export',
    'settings:edit',
  ],
};

/**
 * Сервис для управления правами доступа пользователя.
 * 
 * Это замоканная реализация, которая позволяет симулировать
 * различные роли и проверять разрешения.
 */
@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  /**
   * Текущая роль пользователя.
   */
  readonly currentRole = signal<Role>('user');

  /**
   * Вычисляемые разрешения на основе текущей роли.
   */
  readonly permissions = computed<Permission[]>(() => {
    return ROLE_PERMISSIONS[this.currentRole()];
  });

  /**
   * Проверяет, имеет ли пользователь указанное разрешение.
   */
  hasPermission(permission: Permission): boolean {
    return this.permissions().includes(permission);
  }

  /**
   * Проверяет, имеет ли пользователь все указанные разрешения.
   */
  hasAllPermissions(permissions: Permission[]): boolean {
    return permissions.every(p => this.permissions().includes(p));
  }

  /**
   * Проверяет, имеет ли пользователь хотя бы одно из указанных разрешений.
   */
  hasAnyPermission(permissions: Permission[]): boolean {
    return permissions.some(p => this.permissions().includes(p));
  }

  /**
   * Устанавливает роль пользователя (для демо/тестирования).
   */
  setRole(role: Role): void {
    this.currentRole.set(role);
  }

  /**
   * Возвращает все доступные роли.
   */
  getAvailableRoles(): Role[] {
    return ['guest', 'user', 'manager', 'admin'];
  }
}
