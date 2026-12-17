import {AttackCell, PatternValue, targetCells} from '../AttackPattern';
import {PatternShape} from '../from';
import {createGrid, validateDimension} from './createGrid';

export function line<Cell extends AttackCell | targetCells>(
  length: number,
  fill: PatternValue<Cell>,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
): PatternShape<PatternValue<Cell>> {
  validateDimension(length, 'length');
  const pattern = orientation === 'horizontal'
    ? createGrid(1, length, fill)
    : createGrid(length, 1, fill);
  return pattern;
}