import {afterNextRender, Component, effect, inject, Injector, ViewChild, ViewContainerRef} from '@angular/core';
import {GameService} from '../game.service';
import {OverlaysService} from '../overlays.service';
import {mons} from './Grid/mons';
import {Mon} from './Monst/Monsst.Abstract';
import {Maze} from './Monst/maze';
import {DialogService} from '../dialog.service';
import {BattleLogic} from './BattleLogic';
import {Player} from './all/player/player';
import {Enemy} from './all/enemy/enemy';
import {stupidAi} from './all/enemy/enemyAi';
import {PlayedMove} from './all/PlayedMove.interface';
import {MonGrid} from './Grid/Grid';

@Component({
  selector: 'app-battle',
  standalone: true,
  templateUrl: './battle.html',
  imports: [
    mons
  ],
  styleUrl: './battle.css'
})
export class battle {
  private readonly injector = inject(Injector);

  @ViewChild('dialogContainer', {
    read: ViewContainerRef,
    static: false
  })
  dialogContainer!: ViewContainerRef;
  readonly grid = new MonGrid(4, 6);
  attacksRounds = [10, 20]
  readonly attackteam: Mon[] = [new Maze()]

  fight_won = 0
  dialogService = inject(DialogService)
  overlayService = inject(OverlaysService);
  gameService = inject(GameService);

  async onNextRoundFight(round: number) {
    if (this.attacksRounds.includes(round)) {
      let enemy = new Enemy(this.attackteam, new stupidAi(), this.grid)
      if (await this.fight(enemy)) {
        this.overlayService.closeFight()
      } else {

      }
    }
  }

  constructor() {
    effect(() => {

      this.onNextRoundFight(this.gameService.currentRound());
    });
  }



  async fight(enemy: Enemy): Promise<boolean> {

    const battleRendered = new Promise<void>(resolve => {
      afterNextRender(() => resolve(), {injector: this.injector});
    });
    this.overlayService.openFight();
    await battleRendered;

    const player = new Player(this.gameService.player.mons(), this.grid, this.dialogService, this.dialogContainer);
    await this.battlePrep(player, enemy);
    const battleLogic = new BattleLogic(player, enemy, this.grid);

    while (player.hasLivingMons() && enemy.hasLivingMons()) {
      const actor = battleLogic.nextMonster();
      if (actor === undefined) {
        break;
      }

      let playedMove: PlayedMove | undefined;
      if (actor.type === 'enemy') {
        playedMove = enemy.getAttack(actor.mon);
      } else {
        playedMove = await player.getAttack(actor.mon);
      }

      if (playedMove !== undefined) {
        battleLogic.resolveMove(playedMove);
      }
      battleLogic.finishTurn(actor);
    }

    return !enemy.hasLivingMons();
  }

  async battlePrep(player: Player, enemy: Enemy): Promise<void> {
    this.grid.preparePlacement(player.mons.length, enemy.mons.length);
    await Promise.all([player.placeMons(), enemy.placeMons()]);
  }
}
