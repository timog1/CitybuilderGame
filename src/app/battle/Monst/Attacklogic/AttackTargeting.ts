import {Attack} from '../../Attacks/Attack';
import {GridPosition, GridSide, MonGrid} from '../../Grid/Grid';
import {AoEPattern, AttackPattern, AttackCell, patternCellLabels, targetCells} from '../../Grid/AttackShapes/AttackPattern';

export type AttackMarkerType = Exclude<AttackCell | targetCells, 'empty'>;

export interface AttackMarker {
  readonly position: GridPosition;
  readonly labels: readonly AttackMarkerType[];
}

export function getAttackMarkers(
  grid: MonGrid,
  attackerPosition: GridPosition,
  attackerSide: GridSide,
  attack: Attack,
): AttackMarker[] {
  const {attackPattern} = attack;
  const origin = findOrigin(attackPattern);
  if (!isWithinGrid(grid, attackerPosition) || origin === undefined) {
    return [];
  }

  const direction = attackerSide === 'player' ? 1 : -1;
  return attackPattern.flatMap((row, patternRow) => row.flatMap((cell, patternColumn) => {
    const labels = patternCellLabels(cell).filter(label => label !== 'empty') as AttackMarkerType[];
    if (labels.length === 0) {
      return [];
    }

    const position = {
      row: attackerPosition.row + patternRow - origin.row,
      column: attackerPosition.column + (patternColumn - origin.column) * direction,
    };
    return isWithinGrid(grid, position) ? [{position, labels}] : [];
  }));
}

export function getAttackTargets(
  grid: MonGrid,
  attackerPosition: GridPosition,
  attackerSide: GridSide,
  attack: Attack,
): GridPosition[] {
  const {attackPattern} = attack;
  const origin = findOrigin(attackPattern);
  if (!isWithinGrid(grid, attackerPosition) || origin === undefined) {
    return [];
  }

  const direction = attackerSide === 'player' ? 1 : -1;
  const targets: GridPosition[] = [];

  attackPattern.forEach((row, patternRow) => row.forEach((cell, patternColumn) => {
    if (!patternCellLabels(cell).some(label => label !== 'empty' && label !== 'origin')) {
      return;
    }

    const position = {
      row: attackerPosition.row + patternRow - origin.row,
      column: attackerPosition.column + (patternColumn - origin.column) * direction,
    };
    if (!isWithinGrid(grid, position) || grid.sideAt(position) === attackerSide) {
      return;
    }

    const target = grid.getMon(position);
    if (target !== null && target.health.health > 0) {
      targets.push(position);
    }
  }));

  return targets;
}

export function getAreaOfEffectPositions(
  grid: MonGrid,
  sourcePosition: GridPosition,
  attackerSide: GridSide,
  attack: Attack,
): GridPosition[] {
  const {aoePattern} = attack;
  const origin = findOrigin(aoePattern);
  if (!isWithinGrid(grid, sourcePosition) || origin === undefined) {
    return [];
  }

  const direction = attackerSide === 'player' ? 1 : -1;
  return aoePattern.flatMap((row, patternRow) => row.flatMap((cell, patternColumn) => {
    if (!patternCellLabels(cell).some(label => label !== 'empty' && label !== 'origin')) {
      return [];
    }

    const position = {
      row: sourcePosition.row + patternRow - origin.row,
      column: sourcePosition.column + (patternColumn - origin.column) * direction,
    };
    return isWithinGrid(grid, position) ? [position] : [];
  }));
}

export function isValidAttackTarget(
  grid: MonGrid,
  position: GridPosition,
  attackerPosition: GridPosition,
  attackerSide: GridSide,
  attack: Attack,
): boolean {
  return getAttackTargets(grid, attackerPosition, attackerSide, attack)
    .some(target => target.row === position.row && target.column === position.column);
}

export function getRandomAttackTarget(
  grid: MonGrid,
  attackerPosition: GridPosition,
  attackerSide: GridSide,
  attack: Attack,
): GridPosition {
  const targets = getAttackTargets(grid, attackerPosition, attackerSide, attack);
  if (targets.length === 0) {
    throw new RangeError('There are no valid target squares for this attack');
  }
  return targets[Math.floor(Math.random() * targets.length)];
}

function isWithinGrid(grid: MonGrid, position: GridPosition): boolean {
  return Number.isInteger(position.row) && Number.isInteger(position.column) &&
    position.row >= 0 && position.row < grid.vertical &&
    position.column >= 0 && position.column < grid.horizontal;
}

function findOrigin(pattern: AttackPattern | AoEPattern): GridPosition | undefined {
  for (let row = 0; row < pattern.length; row++) {
    for (let column = 0; column < pattern[row].length; column++) {
      if (patternCellLabels(pattern[row][column]).includes('origin')) {
        return {row, column};
      }
    }
  }
  return undefined;
}