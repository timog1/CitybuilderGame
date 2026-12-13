import {Mon} from '../../Monst/Monsst.Abstract';
import {PlayedMove} from '../PlayedMove.interface';

export interface EnemyAi {
  getMove(attacker: Mon, target: Mon): PlayedMove;
}
