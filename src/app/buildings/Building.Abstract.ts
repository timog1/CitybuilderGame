import type {Faction} from '../Factions/Faction.Abstract';
import type {BuildingType} from './Buildings-registry';

export abstract class Building {
  abstract readonly type: BuildingType;
  readonly x: number;
  readonly y: number;

  protected constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  abstract onPlace(player: Faction): void;
  abstract onRoundEnd(player: Faction): void;

  destroy(player: Faction): void {
    player.destroyBuilding(this);
  }
}