import { Injectable, signal } from '@angular/core';
import {Builder} from './Factions/Builder';
import {Faction} from './Factions/Faction.Abstract';



@Injectable({
  providedIn: 'root'
})
export class GameService {
  currentRound = signal(0);
  player: Faction = new Builder();

  selectFaction(faction: Faction): void {
    this.player = faction;
  }

  nextRound(){
    this.currentRound.update(round => round + 1)
  }
}
