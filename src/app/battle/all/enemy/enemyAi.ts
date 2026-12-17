import {Mon} from '../../Monst/Monsst.Abstract';
import {EnemyAi} from './Ai.interface';
import {Attack} from '../../Attacks/Attack';

export class stupidAi implements EnemyAi {
  getAttack(attackerMon: Mon): Attack {
    const attack = attackerMon.attacks[0];
    if (attack === undefined) {
      throw new RangeError('The attacking monster has no attacks');
    }
    return attack;
  }
}
