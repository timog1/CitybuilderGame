import {AttackContext} from '../Monst/Attacklogic/attackContext.interface';
import {Attack} from '../Monst/Attacks/Attack';
import {Mon} from '../Monst/Monsst.Abstract';

export interface PlayedMove {
  attacker: Mon;
  move: Attack;
  target: Mon;
  attack: AttackContext;
}