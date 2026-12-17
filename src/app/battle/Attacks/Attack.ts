import type {AttackContext} from '../Monst/Attacklogic/attackContext.interface';
import type {Mon} from '../Monst/Monsst.Abstract';
import {AoEPattern, AttackPattern} from '../Grid/AttackShapes/AttackPattern';

export abstract class Attack {
  protected constructor(
    readonly name: string,
    readonly damage: number,
    readonly priority: number,
    readonly attackPattern: AttackPattern,
    readonly aoePattern: AoEPattern,
  ) {}

  abstract onAttack(context: AttackContext): void;

  onHit(_enemyMon: Mon, _attackingMon: Mon): void {}
}
