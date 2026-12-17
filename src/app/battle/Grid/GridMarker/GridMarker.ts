import {Component, input} from '@angular/core';

@Component({
  selector: 'app-attack-marker',
  standalone: true,
  templateUrl: './GridMarker.html',
  styleUrl: './GridMarker.css',
})
export class AttackMarker {
  readonly marker = input.required<readonly string[]>();
}