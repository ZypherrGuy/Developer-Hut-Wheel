import { Component } from '@angular/core';

import { WelcomeHeader } from '../../shared/components/welcome-header/welcome-header';

@Component({
  selector: 'app-page-one-splash',
  imports: [WelcomeHeader],
  templateUrl: './page-one-splash.html',
  styleUrl: './page-one-splash.css',
})
export class PageOneSplash {}
