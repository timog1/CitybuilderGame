import {Component, Inject, inject, input} from '@angular/core';
import houseImage from './assets/tiles/house.png';

import {ConstantsService} from '../../constants.service';
import {Building, BuildingClass, BuildingDefinition} from './Building.interface';
import {BuildingType} from './Buildings-registry';
import house from '../../assets/tiles/doppel.png'
export class Doppel implements Building {
  static readonly infos: BuildingDefinition = {
    type: 'doppel',
    name: 'House',
    sprite: house,
    price: 10
  };




  x = 0;
  y = 0;

  onPlace(): void {
    // ...
  }

  onRoundEnd(): void {
    // ...
  }
  destroy(){

  }

  constructor(x:number, y:number) {
    this.x = x;
    this.y = y;
  }

  readonly type: BuildingType = Doppel.infos.type;
}
