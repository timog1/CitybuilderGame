import {Component, inject} from '@angular/core';
import grassImage from '../assets/tiles/grass.png';
import { BuildingService } from '../building.service';
import {GameService} from '../game.service';
import {BUILDING_REGISTRY, BuildingType} from '../buildings/Buildings-registry';
import {BuildingClass} from '../buildings/Building.interface';
import {MONS_REGISTRY, MonsType} from '../battle/Monst/Monst-registry';
import {MonClass} from '../battle/Monst/Monsst.Abstract';


@Component({
  selector: 'app-shop',
  templateUrl: './shop.html',
  standalone: true,
  styleUrl: './shop.css'
})
export class Shop {

  grass = grassImage;

  build = inject(BuildingService);
  game = inject(GameService)
   money = this.game.player.money;
  building: Map<BuildingType, BuildingClass> = BUILDING_REGISTRY;
  mons: Map<MonsType, MonClass> = MONS_REGISTRY

  buy(price: number | undefined){
    if (price === undefined) return false;

    if (this.money() < price) {
      return false
    }
    this.game.player.substractMoney(price)
    return true
  }
  buyBuilding(build: BuildingType) {
    const BuildingClass = BUILDING_REGISTRY.get(build);

    if (!BuildingClass) {
      throw new Error(`Unknown building: ${build}`);
    }
    const price = BuildingClass.infos.price;
    if(this.buy(price)){
      this.build.selectBuilding(build)
    }


  }
  buyMons(name: MonsType){
    const price = this.mons.get(name)?.infos.price;
    if(price == undefined){
      return;
    }
    if(this.buy(price)){
      this.game.player.addMon(name)
    }

  }
}
