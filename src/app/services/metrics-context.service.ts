import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MetricsContextService {
  private readonly _commonData = signal<Record<string, any>>({
    app_version: '1.0.0',
    platform: 'web',
    session_id: Math.random().toString(36).substring(7),
  });

  readonly commonData = this._commonData.asReadonly();

  updateContext(data: Record<string, any>) {
    this._commonData.update((prev) => ({ ...prev, ...data }));
  }
}
