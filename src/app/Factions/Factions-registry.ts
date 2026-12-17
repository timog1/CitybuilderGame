import {Builder} from './Builder';
import {Faction} from './Faction.Abstract';

export interface FactionDefinition {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly startMoney: number;
  readonly create: () => Faction;
}

export const FACTIONS_REGISTRY: readonly FactionDefinition[] = [
  {
    ...Builder.infos,
    create: () => new Builder()
  }
];