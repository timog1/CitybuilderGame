import {Component, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Shop } from './shop/shop';
import { Board } from './Board/Board';
import {nextRound} from './nextRound/nextRound'
import {fighter} from './fighter/fighter';
import {battle } from './battle/battle'
import {OverlaysService} from './overlays.service';
import {FactionSelection} from './faction-selection/faction-selection';
import {GameService} from './game.service';
import {Faction} from './Factions/Faction.Abstract';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Shop, Board, nextRound, fighter, battle, FactionSelection],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css'
})
export class App {
  overlayService = inject(OverlaysService)
  private readonly game = inject(GameService);
  readonly gameStarted = signal(false);
  protected readonly title = signal('angularGame');

  startGame(faction: Faction): void {
    this.game.selectFaction(faction);
    this.gameStarted.set(true);
  }
}
