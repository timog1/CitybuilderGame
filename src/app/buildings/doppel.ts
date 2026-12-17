import house from '../assets/tiles/doppel.png';
import {Building} from './Building.Abstract';
import {BuildingDefinition} from './Building.interface';
import {BuildingType} from './Buildings-registry';
import {Faction} from '../Factions/Faction.Abstract';
export class Doppel extends Building {
  static readonly infos: BuildingDefinition = {
    type: 'doppel',
    name: 'House',
    sprite: house,
    price: 10
  };
  onPlace(player: Faction): void {

  }

  onRoundEnd(player: Faction): void {

  }
  constructor(x:number, y:number) {
    super(x, y);
  }

  readonly type: BuildingType = Doppel.infos.type;
}
