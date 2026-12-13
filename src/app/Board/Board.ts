import { Component, inject } from '@angular/core';
import { BuildingService } from '../building.service';
import grassImage from '../assets/tiles/grass.png'
import {ConstantsService} from '../constants.service';
import {BUILDING_REGISTRY, BuildingType} from '../battle/Buildings/Buildings-registry';
import {Building} from '../battle/Buildings/Building.interface';

@Component({
  selector: 'app-board',
  standalone: true,
  templateUrl: './Board.html',
  styleUrl: './Board.css'
})
export class Board {

  game = inject(BuildingService);
  tilesize_x = 32;
  tilesize_y = 32;
  constService = inject(ConstantsService)


  rows = Array.from({ length: 25 }, (_, i) => i);
  cols = Array.from({ length: 40 }, (_, i) => i);

  place(x: number, y: number) {
    this.game.placeBuilding(x, y);
  }

  getBuilding(x: number, y: number):Building | undefined {
    return this.game.placedBuildings().find(
      b => b.x === x && b.y === y
    );
  }

  getBuildingImage(type: BuildingType | 'grass'): string | undefined {
    if(type == 'grass'){
      return grassImage
    }
    return BUILDING_REGISTRY.get(type)?.infos.sprite
  }
}
