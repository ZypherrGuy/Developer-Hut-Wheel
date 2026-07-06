import { Component } from '@angular/core';

@Component({
  selector: 'app-shell',
  imports: [],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  protected readonly style = {
    shell: 'shell',
    content: 'shell__content',
  } as const;
}
