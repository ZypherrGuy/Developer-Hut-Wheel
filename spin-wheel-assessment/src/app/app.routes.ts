import { Routes } from '@angular/router';

import { PageOneSplash } from './pages/page-one-splash/page-one-splash';
import { PageTwoWheel } from './pages/page-two-wheel/page-two-wheel';

export const routes: Routes = [
  { path: '', component: PageOneSplash },
  { path: 'wheel', component: PageTwoWheel },
];
