import {MonGrid} from '../../Grid/Grid';
import {Flame} from '../../Attacks/Flame';
import {Maze} from '../maze';
import {getAreaOfEffectPositions, getAttackMarkers, getAttackTargets, isValidAttackTarget} from './AttackTargeting';

describe('attack targeting', () => {
  it('uses the pattern and excludes allies, defeated monsters and out-of-pattern targets', () => {
    const grid = new MonGrid(4, 6);
    const attacker = new Maze();
    const livingEnemy = new Maze();
    const defeatedEnemy = new Maze();
    defeatedEnemy.getDamage(1000);
    grid.placeMon(attacker, {row: 0, column: 0});
    grid.placeMon(livingEnemy, {row: 0, column: 2});
    grid.placeMon(defeatedEnemy, {row: 1, column: 2});
    grid.placeMon(new Maze(), {row: 0, column: 1});
    grid.placeMon(new Maze(), {row: 2, column: 2});

    const attack = new Flame();

    expect(getAttackTargets(grid, {row: 0, column: 0}, 'player', attack)).toEqual([{row: 0, column: 2}]);
    expect(isValidAttackTarget(grid, {row: 0, column: 2}, {row: 0, column: 0}, 'player', attack)).toBe(true);
  });

  it('keeps target-pattern markers when mapping them to grid positions', () => {
    const grid = new MonGrid(4, 6);
    const attack = new Flame();

    expect(getAttackMarkers(grid, {row: 1, column: 1}, 'player', attack)).toContainEqual({
      position: {row: 1, column: 1},
      labels: ['attacked', 'origin'],
    });
    expect(getAttackMarkers(grid, {row: 1, column: 1}, 'player', attack)).toContainEqual({
      position: {row: 1, column: 2},
      labels: ['attacked'],
    });
  });

  it('gives Flame a wide target pattern and a single source square AoE', () => {
    const grid = new MonGrid(6, 4);
    const attack = new Flame();
    const sourcePosition = {row: 1, column: 2};

    expect(attack.attackPattern).toHaveLength(3);
    expect(attack.attackPattern[0]).toHaveLength(5);
    expect(attack.aoePattern).toEqual([[['origin', 'targetable']]]);
    expect(getAreaOfEffectPositions(grid, sourcePosition, 'player', attack)).toEqual([sourcePosition]);
  });
});