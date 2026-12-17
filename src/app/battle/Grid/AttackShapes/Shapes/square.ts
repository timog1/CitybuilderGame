import {AttackCell, PatternValue, targetCells} from '../AttackPattern';
import {PatternShape} from '../from';
import {createGrid, validateDimension} from './createGrid';

export function square<Cell extends AttackCell | targetCells>(
  width: number,
  height: number,
  fill: PatternValue<Cell>,
): PatternShape<PatternValue<Cell>> {
  validateDimension(width, 'width');
  validateDimension(height, 'height');
  return createGrid(height, width, fill);
}