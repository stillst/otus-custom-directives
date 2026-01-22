import { Component, signal } from '@angular/core';
import { IntersectionDirective } from '../../directives/intersection';

@Component({
  selector: 'app-intersection-demo',
  imports: [IntersectionDirective],
  templateUrl: './intersection-demo.html',
  styleUrl: './intersection-demo.css',
})
export class IntersectionDemo {
  items = Array.from({ length: 12 }, (_, i) => i + 1);
  visibleItems = signal<Set<number>>(new Set());
  lastStatus = signal<string>('Waiting for interaction...');
  specialTriggered = signal(false);

  onIntersect(isVisible: boolean, item: number) {
    const current = new Set(this.visibleItems());
    if (isVisible) {
      current.add(item);
      this.lastStatus.set(`Item #${item} appeared`);
    } else {
      current.delete(item);
      this.lastStatus.set(`Item #${item} disappeared`);
    }
    this.visibleItems.set(current);
  }

  onSpecialIntersect(isVisible: boolean) {
    if (isVisible && !this.specialTriggered()) {
      this.specialTriggered.set(true);
      this.lastStatus.set('Special card triggered once!');
    }
  }
}
