import { Component, output, input } from '@angular/core';
import {Attack} from './Monst/Attacks/Attack';


@Component({
  selector: 'app-options',
  standalone: true,
  template: `
    @for (inputButton of inputButtons(); track $index) {
      <button (click)="result.emit(inputButton)">
       {{inputButton.name}}
      </button>
    }
  `
})
export class BattleMenu {
  inputButtons = input<Attack[]>();

  result = output<Attack | null>();
}
