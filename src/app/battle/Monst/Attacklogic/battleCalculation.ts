import {Attack} from '../../Attacks/Attack';
import {Mon} from '../Monsst.Abstract';
import {DefendContext} from './defendContext.interface';

export function calculateAttackDamage(attacker: Mon, move: Attack): number {
  return move.damage;
}

export function calculateDefendDamage(context: DefendContext): number {
  return Math.max(0, context.damage);
}
