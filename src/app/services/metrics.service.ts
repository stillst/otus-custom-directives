import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MetricsService {
  sendEvent(name: string, payload?: any) {
    console.log(`[MetricsService] Sending event: ${name}`, payload);
    // Here we would typically make an HTTP call to an analytics backend
  }
}
