import { Injectable, signal } from '@angular/core';

import { WheelSegment } from '../components/wheel/wheel';

@Injectable({ providedIn: 'root' })
export class WheelResultStore {
  readonly result = signal<WheelSegment | null>(null);
}
