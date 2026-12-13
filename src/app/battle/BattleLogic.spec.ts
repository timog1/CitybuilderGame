import {BattleLogic} from './BattleLogic';
import {MONS_REGISTRY} from './Monst/Monst-registry';
import {Maze} from './Monst/maze';
import {Mon} from './Monst/Monsst.Abstract';
import {Enemy} from './all/enemy/enemy';
import {stupidAi} from './all/enemy/enemyAi';
import {player} from './all/player/player';
import {battleQueue} from './battleQueue';

describe('battle setup', () => {
  it('registers monster constructors that can be instantiated', () => {
    const MazeClass = MONS_REGISTRY.get('maze');

    expect(MazeClass).toBe(Maze);
    if (MazeClass === undefined) {
      throw new Error('Maze is missing from the monster registry');
    }
    expect(new MazeClass()).toBeInstanceOf(Mon);
  });

  it('uses the queue to select the next monster and resolves its move', () => {
    const attacker = new Maze();
    attacker.speed = 5;
    const target = new Maze();
    expect(attacker.attack).toEqual({attack: 20});
    expect(attacker.health).toEqual({health: 100});
    const battle = new BattleLogic(
      new player([attacker]),
      new Enemy([target], new stupidAi()),
    );

    const turn = battle.nextMonster();
    expect(turn?.mon).toBe(attacker);

    const playedMove = battle.getPlayerMove(attacker, target, attacker.attacks[0]);
    expect(playedMove).toMatchObject({attacker, move: attacker.attacks[0], target});

    battle.resolveMove(playedMove);
    expect(target.health.health).toBe(90);

    const enemyMove = battle.getEnemyMove(target, attacker);
    expect(enemyMove).toMatchObject({attacker: target, move: target.attacks[0], target: attacker});

    battle.resolveMove(enemyMove);
    expect(attacker.health.health).toBe(90);
  });

  it('returns undefined when the turn queue is empty', () => {
    expect(new battleQueue().queueGet()).toBeUndefined();
  });
});