import {Mon} from '../../Monst/Monsst.Abstract';
import {EnemyAi} from './Ai.interface';
import {PlayedMove} from '../PlayedMove.interface';

export class Enemy{
  mons: Mon[];
  enemyAi: EnemyAi;

  constructor(team: Mon[], enemyAi: EnemyAi) {
    this.mons = team
    this.enemyAi = enemyAi
  }


  getMove(attackerMon: Mon, target: Mon): PlayedMove{
    return this.enemyAi.getMove(attackerMon, target);
  }

}
