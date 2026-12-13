import {Mon} from '../Monst/Monsst.Abstract';

export abstract class fighter{
  mons: Mon[];
  protected constructor(mons:Mon[]) {
    this.mons = mons;
  }
  attack(){}

}
