import { Component, inject } from '@angular/core';
import { BuildingService } from '../building.service';
import grassImage from '../assets/tiles/grass.png'
import {ConstantsService} from '../constants.service';
import {BUILDING_REGISTRY, BuildingType} from '../buildings/Buildings-registry';
import {Building} from '../buildings/Building.Abstract';
import {GameService} from '../game.service';

@Component({
  selector: 'app-board',
  standalone: true,
  templateUrl: './Board.html',
  styleUrl: './Board.css'
})
export class Board {

  game = inject(BuildingService);
  gameService = inject(GameService);
  tilesize_x = 32;
  tilesize_y = 32;
  constService = inject(ConstantsService)


  rows = Array.from({ length: 25 }, (_, i) => i);
  cols = Array.from({ length: 40 }, (_, i) => i);

  place(x: number, y: number) {
    this.game.placeBuilding(x, y);
  }

  getBuilding(x: number, y: number):Building | undefined {
    return this.gameService.player.buildings().find(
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
