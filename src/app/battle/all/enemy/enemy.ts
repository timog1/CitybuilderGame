import {Mon} from '../../Monst/Monsst.Abstract';
import {EnemyAi} from './Ai.interface';
import {PlayedMove} from '../PlayedMove.interface';
import {GridPosition, MonGrid} from '../../Grid/Grid';
import {getRandomAttackTarget} from '../../Monst/Attacklogic/AttackTargeting';

export class Enemy{
  mons: Mon[];
  enemyAi: EnemyAi;

  constructor(team: Mon[], enemyAi: EnemyAi, private readonly grid: MonGrid) {
    this.mons = team
    this.enemyAi = enemyAi
  }

  hasLivingMons(): boolean {
    return this.mons.some(mon => mon.health.health > 0);
  }

  getSquare(): GridPosition {
    const availableSquares = this.grid.getAvailableSquares('enemy');
    if (availableSquares.length === 0) {
      throw new RangeError('There are no empty squares in the selected area');
    }
    return availableSquares[Math.floor(Math.random() * availableSquares.length)];
  }

  placeMons(): void {
    this.grid.assertTeamFits('enemy', this.mons.length);
    for (const mon of this.mons) {
      this.grid.placeMon(mon, this.getSquare());
    }
  }

  getAttack(attackerMon: Mon): PlayedMove {
    const move = this.enemyAi.getAttack(attackerMon);
    const attackerPosition = this.grid.getPosition(attackerMon);
    if (attackerPosition === undefined) {
      throw new RangeError('The attacking monster is not on the grid');
    }
    const targetPosition = getRandomAttackTarget(this.grid, attackerPosition, 'enemy', move);
    return {
      attacker: attackerMon,
      move,
      targetPosition,
      attack: attackerMon.createAttackContext(move),
    };
  }

}
