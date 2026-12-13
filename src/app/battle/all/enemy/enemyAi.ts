import {Mon} from '../../Monst/Monsst.Abstract';
import {EnemyAi} from './Ai.interface';
import {PlayedMove} from '../PlayedMove.interface';

export class stupidAi implements EnemyAi {
  getMove(attackerMon: Mon, target: Mon): PlayedMove {
    const move = attackerMon.attacks[0];
    return {
      attacker: attackerMon,
      move,
      target,
      attack: attackerMon.createAttackContext(move),
    };
  }
}
