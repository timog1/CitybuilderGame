import {DefendContext} from './Monst/Attacklogic/defendContext.interface';
import {Mon} from './Monst/Monsst.Abstract';
import {Attack} from './Monst/Attacks/Attack';
import {Enemy} from './all/enemy/enemy';
import {PlayedMove} from './all/PlayedMove.interface';
import {player} from './all/player/player';
import {AllMons, battleQueue} from './battleQueue';

export class BattleLogic {
  private readonly queue = new battleQueue();

  constructor(private readonly player: player, private readonly enemy: Enemy) {
    const allMons: AllMons[] = [
      ...player.mons.map(mon => ({type: 'player' as const, mon})),
      ...enemy.mons.map(mon => ({type: 'enemy' as const, mon})),
    ];
    this.queue.putMonsInQueue(allMons);
  }

  nextMonster(): AllMons | undefined {
    let next = this.queue.queueGet();
    while (next !== undefined && next.mon.health.health <= 0) {
      next = this.queue.queueGet();
    }
    return next;
  }

  getLivingMons(side: AllMons['type']): Mon[] {
    const team = side === 'player' ? this.player.mons : this.enemy.mons;
    return team.filter(mon => mon.health.health > 0);
  }

  hasLivingMons(side: AllMons['type']): boolean {
    return this.getLivingMons(side).length > 0;
  }

  getPlayerMove(attacker: Mon, target: Mon, move: Attack): PlayedMove {
    return this.player.getMove(attacker, target, move);
  }

  getEnemyMove(attacker: Mon, target: Mon): PlayedMove {
    return this.enemy.getMove(attacker, target);
  }

  resolveMove(move: PlayedMove): DefendContext {
    const result = move.target.defend(move.attack);
    move.move.onHit(move.target, move.attacker);
    return result;
  }

  finishTurn(monster: AllMons): void {
    if (monster.mon.health.health > 0) {
      this.queue.queueAdd(monster, monster.mon.speed);
    }
  }
}