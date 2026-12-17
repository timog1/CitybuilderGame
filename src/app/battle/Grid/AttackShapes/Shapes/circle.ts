import {AttackCell, PatternValue, targetCells} from '../AttackPattern';
import {PatternShape} from '../from';
import {createGrid, validateDimension} from './createGrid';

export function circle<Cell extends AttackCell | targetCells>(
  radius: number,
  fill: PatternValue<Cell>,
): PatternShape<PatternValue<Cell>> {
  validateDimension(radius, 'radius', true);
  const size = radius * 2 + 1;
  const pattern = createGrid<PatternValue<Cell>>(size, size, null);

  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const rowDistance = row - radius;
      const columnDistance = column - radius;
      if (rowDistance * rowDistance + columnDistance * columnDistance <= radius * radius) {
        pattern[row][column] = fill;
      }
    }
  }

  return pattern;
}