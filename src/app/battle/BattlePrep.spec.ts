import {TestBed} from '@angular/core/testing';
import {ViewContainerRef} from '@angular/core';
import {Enemy} from './all/enemy/enemy';
import {Player} from './all/player/player';
import {MonGrid} from './Grid/Grid';
import {Maze} from './Monst/maze';
import {stupidAi} from './all/enemy/enemyAi';
import {battle} from './battle';
import {DialogService} from '../dialog.service';

describe('battle preparation', () => {
  it('places player and enemy monsters in opposite horizontal halves', async () => {
    const battleInstance = Object.create(battle.prototype) as battle;
    const grid = new MonGrid(4, 6);
    Object.defineProperty(battleInstance, 'grid', {value: grid});
    const playerMon = new Maze();
    const enemyMon = new Maze();

    const preparation = battleInstance.battlePrep(
      new Player([playerMon], grid, {} as DialogService, {} as ViewContainerRef),
      new Enemy([enemyMon], new stupidAi(), grid),
    );

    expect(grid.isClickable({row: 0, column: 0})).toBe(true);
    expect(grid.isClickable({row: 0, column: 2})).toBe(false);
    grid.clickCell({row: 0, column: 1});
    await preparation;

    expect(grid.cells().flatMap(row => row.slice(0, 2))).toContain(playerMon);
    expect(grid.cells().flatMap(row => row.slice(2))).toContain(enemyMon);
    expect(grid.cells().flatMap(row => row.slice(2))).not.toContain(playerMon);
    expect(grid.cells().flatMap(row => row.slice(0, 2))).not.toContain(enemyMon);
  });

  it('renders the battle before starting monster placement', async () => {
    const fixture = TestBed.createComponent(battle);
    fixture.detectChanges();
    const battleInstance = fixture.componentInstance;
    let battleWasVisibleDuringPreparation = false;
    battleInstance.battlePrep = async () => {
      battleWasVisibleDuringPreparation = !(fixture.nativeElement.querySelector('.new-site') as HTMLElement).hidden;
    };

    const fight = battleInstance.fight(new Enemy([], new stupidAi(), battleInstance.grid));
    await fixture.whenStable();
    await fight;

    expect(battleWasVisibleDuringPreparation).toBe(true);
  });
});