import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Button } from '../../shared/components/button/button';
import { WheelResultStore } from '../../shared/services/wheel-result-store';

const NO_RESULT_REDIRECT_MS = 3000;

@Component({
  selector: 'app-page-three-results',
  imports: [Button],
  templateUrl: './page-three-results.html',
  styleUrl: './page-three-results.css',
})
export class PageThreeResults {
  private readonly router = inject(Router);
  private readonly resultStore = inject(WheelResultStore);

  protected readonly style = {
    page: 'results-page',
    title: 'results-title',
    subtitle: 'results-subtitle',
    image: 'results-image',
  } as const;

  protected readonly result = this.resultStore.result;

  constructor() {
    if (!this.result()) {
      setTimeout(() => this.router.navigate(['/']), NO_RESULT_REDIRECT_MS);
    }
  }

  protected onStartOver(): void {
    this.router.navigate(['/']);
  }
}
