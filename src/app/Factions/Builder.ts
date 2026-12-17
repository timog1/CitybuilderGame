import {Faction} from './Faction.Abstract';
import {Mon} from '../battle/Monst/Monsst.Abstract';

export class Builder extends Faction {
  static readonly infos = {
    id: 'builder',
    name: 'Baumeister',
    description: 'Beginne dein Spiel mit 10 Gold.',
    startMoney: 10
  } as const;

  constructor() {
    super(Builder.infos.startMoney, [], []);
  }

  monBuff(mon: Mon): void {
  }
}
