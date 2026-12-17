import {ViewContainerRef} from '@angular/core';
import {DialogService} from '../dialog.service';
import {MonGrid} from './Grid/Grid';
import {Maze} from './Monst/maze';
import {Player} from './all/player/player';

describe('player attack selection', () => {
  it('opens the attack menu, then waits for a living enemy cell', async () => {
    const grid = new MonGrid(4, 6);
    const attacker = new Maze();
    const target = new Maze();
    const defeatedEnemy = new Maze();
    defeatedEnemy.getDamage(1000);
    grid.placeMon(attacker, {row: 0, column: 0});
    grid.placeMon(target, {row: 0, column: 2});
    grid.placeMon(defeatedEnemy, {row: 1, column: 3});
    const attack = attacker.attacks[0];
    let menuOpened = false;
    const dialogService = {
      open: async (_container: ViewContainerRef, _component: unknown, inputs: Record<string, unknown>) => {
        menuOpened = inputs['inputButtons'] === attacker.attacks;
        return attack;
      },
    } as unknown as DialogService;
    const player = new Player([attacker], grid, dialogService, {} as ViewContainerRef);

    const movePromise = player.getAttack(attacker);
    await Promise.resolve();

    expect(menuOpened).toBe(true);
    expect(grid.isClickable({row: 0, column: 2})).toBe(true);
    expect(grid.isClickable({row: 1, column: 3})).toBe(false);
    expect(grid.markerAt({row: 0, column: 0})).toEqual(['attacked', 'origin']);
    expect(grid.markerAt({row: 0, column: 2})).toEqual(['attacked']);
    grid.clickCell({row: 0, column: 2});

    await expect(movePromise).resolves.toMatchObject({attacker, move: attack, targetPosition: {row: 0, column: 2}});
    expect(grid.markers()).toEqual({});
  });

  it('does not request a target when the attack menu is cancelled', async () => {
    const grid = new MonGrid(4, 6);
    const attacker = new Maze();
    const dialogService = {
      open: async () => null,
    } as unknown as DialogService;
    const player = new Player([attacker], grid, dialogService, {} as ViewContainerRef);

    await expect(player.getAttack(attacker)).resolves.toBeUndefined();
    expect(grid.clickableAreas()).toEqual([]);
  });
});