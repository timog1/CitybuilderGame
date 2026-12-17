import type {Attack} from '../../Attacks/Attack';
import {Mon} from '../Monsst.Abstract';
import {BaseContext} from './context.interface';
import {DefendContext} from './defendContext.interface';

export class AttackContext implements BaseContext {
  constructor(
    public attacker: Mon,
    public attack: Attack,
    public damage: number = attack.damage,
    public accuracy: number = 100,
    public critical: boolean = false

  ) {}
  onAttack(): void {
    this.attack.onAttack(this);
  }
  onDefend(defenceContext: DefendContext): DefendContext{
    return defenceContext;
  }
}
