import { Routes } from '@angular/router';
import { HighlightDemo } from './components/highlight-demo/highlight-demo';
import { HomeComponent } from './components/home/home';
    import { DisableInteractionDemo } from './components/disable-interaction-demo/disable-interaction-demo';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'highlight', component: HighlightDemo },
  { path: 'disable-interaction', component: DisableInteractionDemo },
];
