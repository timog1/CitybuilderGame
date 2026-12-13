import {Mon} from '../Monsst.Abstract';
import {BaseContext} from './context.interface';
import {AttackContext} from './attackContext.interface';

export class DefendContext implements BaseContext {
  constructor(
    public attacker: Mon,
    public defender: Mon,
    public attack: AttackContext,
    public damage: number = attack.damage,
  ) {}
}
