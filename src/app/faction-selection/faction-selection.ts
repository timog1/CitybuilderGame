import {Component, output, signal} from '@angular/core';
import {Faction} from '../Factions/Faction.Abstract';
import {FACTIONS_REGISTRY} from '../Factions/Factions-registry';

@Component({
  selector: 'app-faction-selection',
  standalone: true,
  templateUrl: './faction-selection.html',
  styleUrl: './faction-selection.css'
})
export class FactionSelection {
  readonly factionSelected = output<Faction>();
  readonly selectedFaction = signal<string | null>(null);
  readonly factions = FACTIONS_REGISTRY;

  startGame(): void {
    const faction = this.factions.find(option => option.id === this.selectedFaction());
    if (faction) {
      this.factionSelected.emit(faction.create());
    }
  }
}