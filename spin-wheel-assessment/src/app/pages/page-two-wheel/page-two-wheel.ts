import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Button } from '../../shared/components/button/button';
import { Wheel, WheelSegment } from '../../shared/components/wheel/wheel';
import { WheelResultStore } from '../../shared/services/wheel-result-store';

@Component({
  selector: 'app-page-two-wheel',
  imports: [Wheel, Button],
  templateUrl: './page-two-wheel.html',
  styleUrl: './page-two-wheel.css',
})
export class PageTwoWheel {
  private readonly router = inject(Router);
  private readonly resultStore = inject(WheelResultStore);

  protected readonly style = {
    page: 'wheel-page',
    actions: 'wheel-actions',
  } as const;

  protected onSpinFinished(segment: WheelSegment): void {
    this.resultStore.result.set(segment);
    this.router.navigate(['/results']);
  }
}
