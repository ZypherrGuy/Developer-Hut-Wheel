import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Shell } from './shared/components/shell/shell';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Shell],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
