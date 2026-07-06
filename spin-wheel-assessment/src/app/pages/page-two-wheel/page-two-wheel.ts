import { Component } from '@angular/core';

import { Button } from '../../shared/components/button/button';
import { Wheel } from '../../shared/components/wheel/wheel';

@Component({
  selector: 'app-page-two-wheel',
  imports: [Wheel, Button],
  templateUrl: './page-two-wheel.html',
  styleUrl: './page-two-wheel.css',
})
export class PageTwoWheel {
  protected readonly style = {
    page: 'wheel-page',
    actions: 'wheel-actions',
  } as const;
}
