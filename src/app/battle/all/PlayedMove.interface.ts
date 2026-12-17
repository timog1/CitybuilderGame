import {AttackContext} from '../Monst/Attacklogic/attackContext.interface';
import {Attack} from '../Attacks/Attack';
import {Mon} from '../Monst/Monsst.Abstract';
import {GridPosition} from '../Grid/Grid';

export interface PlayedMove {
  attacker: Mon;
  move: Attack;
  targetPosition: GridPosition;
  attack: AttackContext;
}