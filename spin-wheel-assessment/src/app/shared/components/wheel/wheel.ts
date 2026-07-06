import { Component, computed, output, signal } from '@angular/core';

const SEGMENT_COUNT = 8;
const SPIN_DURATION_MS = 14400;
const SPIN_ROTATIONS = 5;
const JACKPOT_INDEX = 0;
const POINTER_ANGLE = 90;

const SEGMENT_COLOURS = [
  'var(--colour-palette-one)',
  'var(--colour-palette-two)',
  'var(--colour-palette-three)',
  'var(--colour-palette-four)',
];

@Component({
  selector: 'app-wheel',
  imports: [],
  templateUrl: './wheel.html',
  styleUrl: './wheel.css',
})
export class Wheel {
  private readonly rotation = signal(0);
  private readonly spinSound = new Audio('assets/sounds/spinwheel.wav');

  readonly spinning = signal(false);
  readonly spinFinished = output<void>();

  protected readonly style = {
    wrapper: 'wheel-wrapper',
    wheel: 'wheel',
    pointer: 'wheel-pointer',
    jackpot: 'wheel-jackpot',
  } as const;

  protected readonly wheelStyle = computed(() => ({
    transform: `rotate(${this.rotation()}deg)`,
    transition: `transform ${SPIN_DURATION_MS}ms ease-out`,
    background: this.segmentGradient(),
  }));

  spin(): void {
    this.beginSpin((current) => current + SPIN_ROTATIONS * 360 + Math.floor(Math.random() * 360));
  }

  spinToJackpot(): void {
    this.beginSpin((current) => {
      const deltaToPointer = (((POINTER_ANGLE - current) % 360) + 360) % 360;
      return current + SPIN_ROTATIONS * 360 + deltaToPointer;
    });
  }

  private beginSpin(nextRotation: (current: number) => number): void {
    if (this.spinning()) {
      return;
    }

    this.spinning.set(true);
    this.spinSound.currentTime = 0;
    this.spinSound.play();

    this.rotation.update(nextRotation);

    setTimeout(() => {
      this.spinning.set(false);
      this.spinFinished.emit();
    }, SPIN_DURATION_MS);
  }

  private segmentGradient(): string {
    const segmentAngle = 360 / SEGMENT_COUNT;
    const stops: string[] = [];

    for (let index = 0; index < SEGMENT_COUNT; index++) {
      const colour =
        index === JACKPOT_INDEX
          ? 'var(--colour-special)'
          : SEGMENT_COLOURS[index % SEGMENT_COLOURS.length];
      const start = index * segmentAngle;
      const end = start + segmentAngle;
      stops.push(`${colour} ${start}deg ${end}deg`);
    }

    return `conic-gradient(from ${-segmentAngle / 2}deg, ${stops.join(', ')})`;
  }
}
