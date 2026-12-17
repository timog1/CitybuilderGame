import {Attack} from './Attack';
import {AttackContext} from '../Monst/Attacklogic/attackContext.interface';
import {AttackPatterns, from} from '../Grid/AttackShapes/AttackPatterns';
import {PatternFunctions} from '../Grid/AttackShapes/PatternFunctions';

const attackPattern = AttackPatterns.using(PatternFunctions)
  .forAttack()
  .create(3, 5)
  .add(from(0, 0, PatternFunctions.square(5, 3, 'attacked')))
  .build();

const aoePattern = AttackPatterns.using(PatternFunctions)
  .forAoE()
  .create(2, 2)
  .add(from(0, 0, PatternFunctions.square(1, 1, ['origin', 'targetable'])))
  .build();

export class AoEFlame extends Attack {
  constructor() {
    super('Flame', 7, 1, attackPattern, aoePattern);
  }

  override onAttack(_context: AttackContext): void {}
}
