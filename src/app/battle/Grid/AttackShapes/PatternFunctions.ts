import {AttackCell, PatternValue, targetCells} from './AttackPattern';
import {PatternShape} from './from';
import {circle} from './Shapes/circle';
import {cross} from './Shapes/cross';
import {line} from './Shapes/line';
import {square} from './Shapes/square';

export interface PatternFunctionSet {
  square<Cell extends AttackCell | targetCells>(
    width: number,
    height: number,
    fill: PatternValue<Cell>,
  ): PatternShape<PatternValue<Cell>>;
  cross<Cell extends AttackCell | targetCells>(
    width: number,
    height: number,
    fill: PatternValue<Cell>,
  ): PatternShape<PatternValue<Cell>>;
  circle<Cell extends AttackCell | targetCells>(radius: number, fill: PatternValue<Cell>): PatternShape<PatternValue<Cell>>;
  line<Cell extends AttackCell | targetCells>(
    length: number,
    fill: PatternValue<Cell>,
    orientation?: 'horizontal' | 'vertical',
  ): PatternShape<PatternValue<Cell>>;
}

export const PatternFunctions: PatternFunctionSet = {
  square,
  cross,
  circle,
  line,
};