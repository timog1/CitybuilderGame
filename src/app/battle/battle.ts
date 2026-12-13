import {Component, effect, inject, ViewChild, ViewContainerRef} from '@angular/core';
import {GameService} from '../game.service';
import {OverlaysService} from '../overlays.service';
import {mons} from './mons/mons';
import {Mon} from './Monst/Monsst.Abstract';
import {Maze} from './Monst/maze';
import {DialogService} from '../dialog.service';
import { BattleMenu } from './BattleMenu';
import {Attack} from './Monst/Attacks/Attack';
import {BattleLogic} from './BattleLogic';
import {player} from './all/player/player';
import {Enemy} from './all/enemy/enemy';
import {stupidAi} from './all/enemy/enemyAi';
import {PlayedMove} from './all/PlayedMove.interface';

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
  @ViewChild('dialogContainer', {
    read: ViewContainerRef,
    static: false
  })
  dialogContainer!: ViewContainerRef;
  attacksRounds = [10, 20]
  readonly attackteam: Mon[] = [new Maze()]

  fight_won = 0
  dialogService = inject(DialogService)
  overlayService = inject(OverlaysService);
  gameService = inject(GameService);

  playerMons: Mon[] = this.gameService.mons();
    async onNextRoundFight(round: number) {
      if (this.attacksRounds.includes(round)) {
        let enemy = new Enemy(this.attackteam, new stupidAi())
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

    this.overlayService.openFight();

    const battleLogic = new BattleLogic(new player(this.playerMons), enemy);

    while (battleLogic.hasLivingMons('player') && battleLogic.hasLivingMons('enemy')) {
      const actor = battleLogic.nextMonster();
      if (actor === undefined) {
        break;
      }

      const targetSide = actor.type === 'player' ? 'enemy' : 'player';
      const target = battleLogic.getLivingMons(targetSide)[0];
      if (target === undefined) {
        break;
      }

      let playedMove: PlayedMove | undefined;
      if (actor.type === 'enemy') {
        playedMove = battleLogic.getEnemyMove(actor.mon, target);
      } else {
        const action: Attack | null = await this.dialogService.open(
          this.dialogContainer,
          BattleMenu,
          {"inputButtons": actor.mon.attacks}
        );
        if (action !== null) {
          playedMove = battleLogic.getPlayerMove(actor.mon, target, action);
        }
      }

      if (playedMove !== undefined) {
        battleLogic.resolveMove(playedMove);
      }
      battleLogic.finishTurn(actor);
    }

    return !battleLogic.hasLivingMons('enemy');
  }
}
