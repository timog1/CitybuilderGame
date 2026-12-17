
import { Injectable, inject, signal } from '@angular/core';
import { BuildingClass } from './buildings/Building.interface';
import {BUILDING_REGISTRY, BuildingType} from './buildings/Buildings-registry';
import {GameService} from './game.service';


@Injectable({
  providedIn: 'root'
})
export class BuildingService {
  private readonly game = inject(GameService);

  selectedBuilding = signal<BuildingType | null>(null);

  selectBuilding(type: BuildingType) {
    this.selectedBuilding.set(type);
  }

  placeBuilding(x: number, y: number) {
    const type: BuildingType | null = this.selectedBuilding();

    if (!type) return;

    // Check if tile is already occupied
    const player = this.game.player;
    const occupied = player.buildings().some(
      b => b.x === x && b.y === y
    );

    if (occupied) return;

    // Get class from registry
    const BuildingClass = BUILDING_REGISTRY.get(type);

    if (!BuildingClass) {
      console.error(`Unknown building type: ${type}`);
      return;
    }

    // Create actual instance
    const building = new BuildingClass(x, y);



    // Store instance
    player.addBuilding(building);
    building.onPlace(player);

    this.selectedBuilding.set(null);
  }
}
