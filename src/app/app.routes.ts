import { Routes } from '@angular/router';
import { HighlightDemo } from './components/highlight-demo/highlight-demo';
import { HomeComponent } from './components/home/home';
import { DisableInteractionDemo } from './components/disable-interaction-demo/disable-interaction-demo';
import { TooltipDemo } from './components/tooltip-demo/tooltip-demo';
import { InputMaskDemo } from './components/input-mask-demo/input-mask-demo';
import { IntersectionDemo } from './components/intersection-demo/intersection-demo';
import { MetricsDemo } from './components/metrics-demo/metrics-demo';
import { ConfirmDemo } from './components/confirm-demo/confirm-demo';
import { MatButtonColorDemo } from './components/mat-button-color-demo/mat-button-color-demo';
import { ActionButtonDemo } from './components/action-button-demo/action-button-demo';
import { HasPermissionDemo } from './components/has-permission-demo/has-permission-demo';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'highlight', component: HighlightDemo },
  { path: 'disable-interaction', component: DisableInteractionDemo },
  { path: 'tooltip', component: TooltipDemo },
  { path: 'input-mask', component: InputMaskDemo },
  { path: 'intersection', component: IntersectionDemo },
  { path: 'metrics', component: MetricsDemo },
  { path: 'confirm', component: ConfirmDemo },
  { path: 'mat-button-color', component: MatButtonColorDemo },
  { path: 'action-button', component: ActionButtonDemo },
  { path: 'has-permission', component: HasPermissionDemo },
];
