import {Mon} from '../../Monst/Monsst.Abstract';
import {Attack} from '../../Monst/Attacks/Attack';
import {PlayedMove} from '../PlayedMove.interface';

export class player{
  mons: Mon[];

  constructor(team: Mon[]) {
    this.mons = team
  }

  getMove(attacker: Mon, target: Mon, move: Attack): PlayedMove {
    return {
      attacker,
      move,
      target,
      attack: attacker.createAttackContext(move),
    };
  }

}
