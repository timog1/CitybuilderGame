import {AttackCell, PatternValue, targetCells} from '../AttackPattern';
import {PatternShape} from '../from';
import {createGrid, validateDimension} from './createGrid';

export function cross<Cell extends AttackCell | targetCells>(
  width: number,
  height: number,
  fill: PatternValue<Cell>,
): PatternShape<PatternValue<Cell>> {
  validateDimension(width, 'width');
  validateDimension(height, 'height');
  const pattern = createGrid<PatternValue<Cell>>(height, width, null);
  const middleRow = Math.floor(height / 2);
  const middleColumn = Math.floor(width / 2);

  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      if (row === middleRow || column === middleColumn) {
        pattern[row][column] = fill;
      }
    }
  }

  return pattern;
}