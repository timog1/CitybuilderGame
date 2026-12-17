import {Component, input} from '@angular/core';
import {MonGrid} from './Grid';
import {AttackMarker} from './GridMarker/GridMarker';
@Component({
  selector: 'app-mons',
  standalone: true,
  imports: [AttackMarker],
  templateUrl: './mons.html',
  styleUrl: './mons.css'
})
export class mons {
  readonly grid = input.required<MonGrid>();

  onCellClick(row: number, column: number): void {
    this.grid().clickCell({row, column});
  }
}
