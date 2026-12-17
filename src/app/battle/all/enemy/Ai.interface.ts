import {Mon} from '../../Monst/Monsst.Abstract';
import {Attack} from '../../Attacks/Attack';

export interface EnemyAi {
  getAttack(attacker: Mon): Attack;
}
