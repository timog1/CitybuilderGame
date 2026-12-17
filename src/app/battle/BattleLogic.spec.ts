import {BattleLogic} from './BattleLogic';
import {MONS_REGISTRY} from './Monst/Monst-registry';
import {Maze} from './Monst/maze';
import {Mon} from './Monst/Monsst.Abstract';
import {Enemy} from './all/enemy/enemy';
import {stupidAi} from './all/enemy/enemyAi';
import {Player} from './all/player/player';
import {battleQueue} from './battleQueue';
import {MonGrid} from './Grid/Grid';
import {DialogService} from '../dialog.service';
import {ViewContainerRef} from '@angular/core';
import {Attack} from './Attacks/Attack';
import {AttackContext} from './Monst/Attacklogic/attackContext.interface';

describe('battle setup', () => {
  it('registers monster constructors that can be instantiated', () => {
    const MazeClass = MONS_REGISTRY.get('maze');

    expect(MazeClass).toBe(Maze);
    if (MazeClass === undefined) {
      throw new Error('Maze is missing from the monster registry');
    }
    expect(new MazeClass()).toBeInstanceOf(Mon);
  });

  it('reports living monsters from the player and enemy', () => {
    const grid = new MonGrid(4, 6);
    const playerMon = new Maze();
    const enemyMon = new Maze();
    const player = new Player([playerMon], grid, {} as DialogService, {} as ViewContainerRef);
    const enemy = new Enemy([enemyMon], new stupidAi(), grid);

    expect(player.hasLivingMons()).toBe(true);
    expect(enemy.hasLivingMons()).toBe(true);

    playerMon.getDamage(100);
    enemyMon.getDamage(100);
    expect(player.hasLivingMons()).toBe(false);
    expect(enemy.hasLivingMons()).toBe(false);
  });

  it('uses the queue to select the next monster and resolves its move', () => {
    const attacker = new Maze();
    attacker.speed = 5;
    const target = new Maze();
    expect(attacker.attack).toEqual({attack: 20});
    expect(attacker.health).toEqual({health: 100});
    const grid = new MonGrid(4, 6);
    grid.placeMon(attacker, {row: 0, column: 0});
    grid.placeMon(target, {row: 0, column: 2});
    const player = new Player([attacker], grid, {} as DialogService, {} as ViewContainerRef);
    const enemy = new Enemy([target], new stupidAi(), grid);
    const battle = new BattleLogic(
      player,
      enemy,
      grid,
    );

    const turn = battle.nextMonster();
    expect(turn?.mon).toBe(attacker);

    const playerMove = attacker.attacks[0];
    const playedMove = {
      attacker,
      move: playerMove,
      targetPosition: {row: 0, column: 2},
      attack: attacker.createAttackContext(playerMove),
    };
    expect(playedMove).toMatchObject({attacker, move: playerMove, targetPosition: {row: 0, column: 2}});

    battle.resolveMove(playedMove);
    expect(target.health.health).toBe(90);

    const enemyMove = enemy.getAttack(target);
    expect(enemyMove).toMatchObject({attacker: target, move: target.attacks[0], targetPosition: {row: 0, column: 0}});

    battle.resolveMove(enemyMove);
    expect(attacker.health.health).toBe(90);
  });

  it('uses Flame range for selection and its single-square AoE for damage', () => {
    const attacker = new Maze();
    const firstTarget = new Maze();
    const secondTarget = new Maze();
    const grid = new MonGrid(8, 3);
    grid.placeMon(attacker, {row: 1, column: 1});
    grid.placeMon(firstTarget, {row: 1, column: 4});
    grid.placeMon(secondTarget, {row: 2, column: 5});
    const player = new Player([attacker], grid, {} as DialogService, {} as ViewContainerRef);
    const enemy = new Enemy([firstTarget, secondTarget], new stupidAi(), grid);
    const battle = new BattleLogic(player, enemy, grid);
    const flame = attacker.attacks[0];
    if (flame === undefined) {
      throw new Error('Maze is missing its Flame attack');
    }

    battle.resolveMove({
      attacker,
      move: flame,
      targetPosition: {row: 1, column: 4},
      attack: attacker.createAttackContext(flame),
    });

    expect(firstTarget.health.health).toBe(90);
    expect(secondTarget.health.health).toBe(100);
  });

  it('calls the attack class onAttack hook when creating an attack context', () => {
    const attacker = new Maze();
    const templateAttack = attacker.attacks[0];
    if (templateAttack === undefined) {
      throw new Error('Maze is missing its Flame attack');
    }

    class HookAttack extends Attack {
      constructor() {
        super('Hook', 10, 1, templateAttack.attackPattern, templateAttack.aoePattern);
      }

      override onAttack(context: AttackContext): void {
        context.damage = 7;
      }
    }

    const attack = new HookAttack();
    const context = attacker.createAttackContext(attack);

    expect(context.damage).toBe(7);
  });

  it('returns undefined when the turn queue is empty', () => {
    expect(new battleQueue().queueGet()).toBeUndefined();
  });
});

describe('team placement squares', () => {
  it('lets the player choose from available squares on its side', async () => {
    const grid = new MonGrid(4, 2);
    grid.placeMon(new Maze(), {row: 0, column: 0});
    const player = new Player([new Maze()], grid, {} as DialogService, {} as ViewContainerRef);

    const selection = player.getSquare();

    expect(grid.isClickable({row: 0, column: 0})).toBe(false);
    expect(grid.isClickable({row: 1, column: 1})).toBe(true);
    expect(grid.isClickable({row: 0, column: 2})).toBe(false);
    grid.clickCell({row: 1, column: 1});

    await expect(selection).resolves.toEqual({row: 1, column: 1});
  });

  it('chooses a random square from the enemy side available squares', () => {
    const grid = new MonGrid(4, 2);
    grid.placeMon(new Maze(), {row: 0, column: 2});
    const enemy = new Enemy([new Maze()], new stupidAi(), grid);
    const availableSquares = grid.getAvailableSquares('enemy');

    expect(availableSquares).toEqual([
      {row: 0, column: 3},
      {row: 1, column: 2},
      {row: 1, column: 3},
    ]);
    const selectedSquare = enemy.getSquare();
    expect(availableSquares.some(square =>
      square.row === selectedSquare.row && square.column === selectedSquare.column
    )).toBe(true);
  });
});