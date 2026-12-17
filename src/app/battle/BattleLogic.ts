import {DefendContext} from './Monst/Attacklogic/defendContext.interface';
import {Enemy} from './all/enemy/enemy';
import {PlayedMove} from './all/PlayedMove.interface';
import {Player} from './all/player/player';
import {AllMons, battleQueue} from './battleQueue';
import {MonGrid} from './Grid/Grid';
import {getAreaOfEffectPositions, isValidAttackTarget} from './Monst/Attacklogic/AttackTargeting';

export class BattleLogic {
  private readonly queue = new battleQueue();

  constructor(private readonly player: Player, private readonly enemy: Enemy, private readonly grid: MonGrid) {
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

  resolveMove(move: PlayedMove): DefendContext[] {
    const target = this.grid.getMon(move.targetPosition);
    const attackerPosition = this.grid.getPosition(move.attacker);
    const attackerSide = attackerPosition === undefined ? undefined : this.grid.sideAt(attackerPosition);
    if (target === null || target.health.health <= 0 || attackerPosition === undefined || attackerSide === undefined ||
      !isValidAttackTarget(this.grid, move.targetPosition, attackerPosition, attackerSide, move.move)) {
      throw new RangeError('The selected target is no longer valid for this attack');
    }

    const affectedPositions = getAreaOfEffectPositions(this.grid, move.targetPosition, attackerSide, move.move);
    const results: DefendContext[] = [];

    for (const position of affectedPositions) {
      const areaTarget = this.grid.getMon(position);
      if (areaTarget !== null && areaTarget.health.health > 0 && this.grid.sideAt(position) !== attackerSide) {
        results.push(areaTarget.defend(move.attack));
        move.move.onHit(areaTarget, move.attacker);
      }
    }

    return results;
  }

  finishTurn(monster: AllMons): void {
    if (monster.mon.health.health > 0) {
      this.queue.queueAdd(monster, monster.mon.speed);
    }
  }
}