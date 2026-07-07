import { Component, computed, input, output } from '@angular/core';

type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  label = input.required<string>();
  type = input<ButtonType>('button');
  disabled = input(false);

  backgroundColor = input('var(--colour-palette-one)');
  borderColor = input('var(--colour-palette-one)');

  pressed = output<void>();

  protected readonly buttonStyle = computed(() => ({
    '--background-colour': this.backgroundColor(),
    '--border-colour': this.borderColor(),
  }));

  protected handleClick(): void {
    if (!this.disabled()) {
      this.pressed.emit();
    }
  }
}
