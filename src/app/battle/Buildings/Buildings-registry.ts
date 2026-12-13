import {Building, BuildingClass, BuildingDefinition} from './Building.interface';
import { House } from './House';
import {Doppel} from './doppel';


export type BuildingType = 'house' | 'doppel';

export const BUILDING_REGISTRY = new Map<BuildingType, BuildingClass>([
  ['house', House],
  ['doppel', Doppel],
]);
