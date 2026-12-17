export type PatternShape<Cell> = readonly (readonly (Cell | null)[])[];

export interface PatternPlacement<Cell> {
  readonly row: number;
  readonly column: number;
  readonly shape: PatternShape<Cell>;
}

export function from<Cell>(
  row: number,
  column: number,
  shape: PatternShape<Cell>,
): PatternPlacement<Cell> {
  if (!Number.isInteger(row) || !Number.isInteger(column)) {
    throw new RangeError('Placement coordinates must be integers');
  }

  return {row, column, shape};
}