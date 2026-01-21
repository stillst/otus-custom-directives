import { Routes } from '@angular/router';
import { HighlightDemo } from './components/highlight-demo/highlight-demo';
import { HomeComponent } from './components/home/home';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'highlight', component: HighlightDemo },
];
