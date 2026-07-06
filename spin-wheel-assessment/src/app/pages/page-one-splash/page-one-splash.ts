import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Button } from '../../shared/components/button/button';
import { WelcomeHeader } from '../../shared/components/welcome-header/welcome-header';

@Component({
  selector: 'app-page-one-splash',
  imports: [WelcomeHeader, Button],
  templateUrl: './page-one-splash.html',
  styleUrl: './page-one-splash.css',
})
export class PageOneSplash {
  private readonly router = inject(Router);

  protected readonly style = {
    splash: 'splash',
  } as const;

  protected onGetStarted(): void {
    this.router.navigate(['/wheel']);
  }
}
