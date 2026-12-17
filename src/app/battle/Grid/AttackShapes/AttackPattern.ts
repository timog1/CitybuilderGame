export type PatternValue<Cell extends string> = Cell | readonly Cell[];

export type AttackPattern =
  readonly (readonly PatternValue<targetCells>[])[];

export type AoEPattern =
  readonly (readonly PatternValue<AttackCell>[])[];

export type AttackCell =
  | 'empty'
  | 'origin'
  | 'customTargetEffect'
  | 'customTargetEffect2'
  | 'targetable';

export type targetCells =
  | 'empty'
  | 'attacked'
  | 'origin'
  | 'custom2'
  | 'custom';

export function patternCellLabels<Cell extends string>(cell: PatternValue<Cell>): readonly Cell[] {
  return typeof cell === 'string' ? [cell] : cell;
}

export type CellForPattern<Pattern extends AttackPattern | AoEPattern> =
  Pattern extends AttackPattern ? PatternValue<targetCells> : PatternValue<AttackCell>;

