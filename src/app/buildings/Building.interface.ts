import type {Building} from './Building.Abstract';
import type {BuildingType} from './Buildings-registry';



export interface BuildingDefinition {
  readonly type: BuildingType;
  readonly sprite: string;
  readonly price: number;
  readonly name: string;
}
export interface BuildingClass {
  // Static properties
  readonly infos: BuildingDefinition;
  new (x:number, y:number): Building;

}
