import { Component, computed, output, signal } from '@angular/core';

export interface WheelSegment {
  image: string;
  colour: string;
  label: string;
}

const WHEEL_SEGMENTS: WheelSegment[] = [
  { image: 'jackpot.png', colour: 'var(--colour-special)', label: 'Jackpot' },
  { image: '0.png', colour: 'var(--colour-palette-one)', label: '0 points' },
  { image: '20.png', colour: 'var(--colour-palette-two)', label: '20 points' },
  { image: '30.png', colour: 'var(--colour-palette-three)', label: '30 points' },
  { image: '40.png', colour: 'var(--colour-palette-four)', label: '40 points' },
  { image: '50.png', colour: 'var(--colour-palette-one)', label: '50 points' },
  { image: '100.png', colour: 'var(--colour-palette-two)', label: '100 points' },
  { image: '200.png', colour: 'var(--colour-palette-three)', label: '200 points' },
];

const SEGMENT_COUNT = WHEEL_SEGMENTS.length;
const SPIN_DURATION_MS = 14400;
const SPIN_ROTATIONS = 5;
const POINTER_ANGLE = 90;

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
  readonly spinFinished = output<WheelSegment>();

  protected readonly style = {
    wrapper: 'wheel-wrapper',
    wheel: 'wheel',
    pointer: 'wheel-pointer',
    segment: 'wheel-segment',
    segmentImage: 'wheel-segment-image',
  } as const;

  protected readonly segments = WHEEL_SEGMENTS.map(({ image, label }, index) => {
    const centerAngle = index * (360 / SEGMENT_COUNT);

    return {
      image: `assets/wheel/${image}`,
      label,
      wrapperStyle: { transform: `rotate(${centerAngle}deg)` },
      imageStyle: { transform: 'translateX(-50%) rotate(-90deg)' },
    };
  });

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
  }

  protected onWheelTransitionEnd(event: TransitionEvent): void {
    if (event.propertyName !== 'transform' || event.target !== event.currentTarget) {
      return;
    }

    this.spinning.set(false);
    this.spinFinished.emit(this.winningSegment());
  }

  private winningSegment(): WheelSegment {
    const segmentAngle = 360 / SEGMENT_COUNT;
    const wheelFaceAngle = (((POINTER_ANGLE - this.rotation()) % 360) + 360) % 360;
    const index = Math.round(wheelFaceAngle / segmentAngle) % SEGMENT_COUNT;

    return WHEEL_SEGMENTS[index];
  }

  private segmentGradient(): string {
    const segmentAngle = 360 / SEGMENT_COUNT;
    const stops = WHEEL_SEGMENTS.map(({ colour }, index) => {
      const start = index * segmentAngle;
      const end = start + segmentAngle;
      return `${colour} ${start}deg ${end}deg`;
    });

    return `conic-gradient(from ${-segmentAngle / 2}deg, ${stops.join(', ')})`;
  }
}
