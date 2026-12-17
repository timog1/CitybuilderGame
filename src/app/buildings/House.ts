import house from '../assets/tiles/house.png';
import {Building} from './Building.Abstract';
import {BuildingDefinition} from './Building.interface';
import {BuildingType} from './Buildings-registry';
import {Faction} from '../Factions/Faction.Abstract';
export class House extends Building {
  static readonly infos: BuildingDefinition = {
    type: 'house',
    name: 'House',
    sprite: house,
    price: 10
  };
  onPlace(player: Faction): void {
    // ...
  }

  onRoundEnd(player: Faction): void {
    player.addMoney(3);
  }
  constructor(x:number, y:number) {
    super(x, y);
  }

  readonly type: BuildingType = House.infos.type;
}
