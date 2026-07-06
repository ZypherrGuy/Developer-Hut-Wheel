import { Component } from '@angular/core';

@Component({
  selector: 'app-welcome-header',
  imports: [],
  templateUrl: './welcome-header.html',
  styleUrl: './welcome-header.css',
})
export class WelcomeHeader {
  protected readonly style = {
    header: 'welcome-header',
    logo: 'welcome-header-logo',
    subtitle: 'welcome-header-subtitle',
  } as const;
}
