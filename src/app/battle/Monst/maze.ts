import mazeMon from './../../assets/mons/maze.png';
import {Mon, MonDefinition} from './Monsst.Abstract';
import {Flame} from './Attacks/Flame';

export class Maze extends Mon {
  static readonly infos: MonDefinition = {
    type: 'maze',
    sprite: mazeMon,
    price: 10,
    name: 'Maze'
  };

  readonly type = "maze";

  constructor() {
    super(20, 100, mazeMon, 15, 10, [Flame]);
  }
}


