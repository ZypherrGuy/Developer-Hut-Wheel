import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Button } from '../../shared/components/button/button';
import { Wheel } from '../../shared/components/wheel/wheel';

@Component({
  selector: 'app-page-two-wheel',
  imports: [Wheel, Button],
  templateUrl: './page-two-wheel.html',
  styleUrl: './page-two-wheel.css',
})
export class PageTwoWheel {
  private readonly router = inject(Router);

  protected readonly style = {
    page: 'wheel-page',
    actions: 'wheel-actions',
  } as const;

  protected onSpinFinished(): void {
    this.router.navigate(['/results']);
  }
}
