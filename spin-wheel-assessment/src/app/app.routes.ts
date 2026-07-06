import { Routes } from '@angular/router';

import { PageOneSplash } from './pages/page-one-splash/page-one-splash';
import { PageThreeResults } from './pages/page-three-results/page-three-results';
import { PageTwoWheel } from './pages/page-two-wheel/page-two-wheel';

export const routes: Routes = [
  { path: '', component: PageOneSplash },
  { path: 'wheel', component: PageTwoWheel },
  { path: 'results', component: PageThreeResults },
];
