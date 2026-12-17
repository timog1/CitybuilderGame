import {AoEPattern, AttackCell, AttackPattern, CellForPattern, PatternValue, patternCellLabels, targetCells} from './AttackPattern';
import {PatternPlacement} from './from';
import {PatternFunctionSet} from './PatternFunctions';
import {validateDimension} from './Shapes/createGrid';

type Pattern = AttackPattern | AoEPattern;
type PatternCell = PatternValue<AttackCell | targetCells>;

export class AttackPatternBuilder<CurrentPattern extends Pattern = AttackPattern> {
  private height: number | undefined;
  private width: number | undefined;
  private placements: PatternPlacement<CellForPattern<CurrentPattern>>[] = [];

  constructor(private readonly functions: PatternFunctionSet) {}

  forAttack(): AttackPatternBuilder<AttackPattern> {
    return new AttackPatternBuilder<AttackPattern>(this.functions);
  }

  forAoE(): AttackPatternBuilder<AoEPattern> {
    return new AttackPatternBuilder<AoEPattern>(this.functions);
  }

  create(height: number, width: number): this {
    validateDimension(height, 'height');
    validateDimension(width, 'width');
    this.height = height;
    this.width = width;
    this.placements = [];
    return this;
  }

  add(placement: PatternPlacement<CellForPattern<CurrentPattern>>): this {
    this.placements.push(placement);
    return this;
  }

  build(): CurrentPattern {
    if (this.height === undefined || this.width === undefined) {
      throw new Error('Create a base pattern before building');
    }

    const height = this.height;
    const width = this.width;
    const pattern: Array<Array<PatternCell | null>> = Array.from(
      {length: height},
      () => Array<PatternCell | null>(width).fill(null),
    );

    for (const placement of this.placements) {
      for (let shapeRow = 0; shapeRow < placement.shape.length; shapeRow++) {
        for (let shapeColumn = 0; shapeColumn < placement.shape[shapeRow].length; shapeColumn++) {
          const value = placement.shape[shapeRow][shapeColumn];
          const row = placement.row + shapeRow;
          const column = placement.column + shapeColumn;

          if (value === null || row < 0 || column < 0 || row >= height || column >= width) {
            continue;
          }

          if (patternCellLabels(value).some(label => label === 'origin')) {
            for (let existingRow = 0; existingRow < pattern.length; existingRow++) {
              for (let existingColumn = 0; existingColumn < pattern[existingRow].length; existingColumn++) {
                const existing = pattern[existingRow][existingColumn];
                if (existing !== null && patternCellLabels(existing).some(label => label === 'origin')) {
                  pattern[existingRow][existingColumn] = withoutOrigin(existing);
                }
              }
            }
          }

          pattern[row][column] = value;
        }
      }
    }

    if (!pattern.some(row => row.some(cell => cell !== null &&
      patternCellLabels(cell).some(label => label === 'origin')))) {
      const originRow = Math.floor(height / 2);
      pattern[originRow][0] = withOrigin(pattern[originRow][0] ?? 'empty');
    }

    const result = pattern.map(row => row.map(value => value ?? 'empty'));
    return result as unknown as CurrentPattern;
  }
}

function withoutOrigin(cell: PatternCell): PatternCell {
  const labels = patternCellLabels(cell).filter(label => label !== 'origin');
  if (labels.length === 0) {
    return 'empty';
  }
  if (labels.length === 1) {
    return labels[0];
  }
  return labels;
}

function withOrigin(cell: PatternCell): PatternCell {
  const labels = patternCellLabels(cell).filter(label => label !== 'empty');
  if (!labels.includes('origin')) {
    labels.push('origin');
  }
  if (labels.length === 1) {
    return labels[0];
  }
  return labels;
}