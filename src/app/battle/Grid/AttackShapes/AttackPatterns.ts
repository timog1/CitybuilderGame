import {AttackPattern} from './AttackPattern';
import {AttackPatternBuilder} from './AttackPatternBuilder';
import {PatternFunctionSet} from './PatternFunctions';

export class AttackPatterns {
  private constructor() {}

  static using(functions: PatternFunctionSet): AttackPatternBuilder<AttackPattern> {
    return new AttackPatternBuilder<AttackPattern>(functions);
  }
}

export {from} from './from';