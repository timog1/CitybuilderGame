import { Injectable, signal } from '@angular/core';
import {Mon} from './battle/Monst/Monsst.Abstract';
import {MONS_REGISTRY, MonsType} from './battle/Monst/Monst-registry';
import {BUILDING_REGISTRY} from './battle/Buildings/Buildings-registry';



@Injectable({
  providedIn: 'root'
})
export class GameService {
  currentRound = signal(0);
  nextRound(){
    this.currentRound.update(round => round + 1)
  }

  maxMons = 6;
  mons = signal<Mon[]>([])

  money = signal<number>(0)
   getMoney(){
    return this.money();
  }
  addMoney(add: number){
    this.money.update(money => money + add);
  }
  substractMoney(subtract: number){
    this.money.update(money => money - subtract);
  }
  makeMon(Mon:MonsType){
    const mon = MONS_REGISTRY.get(Mon);
    if(mon === undefined){
      return
    }
    const newMon = new mon()
    return newMon
  }
  addMon(Mon: MonsType){
    const newMon = this.makeMon(Mon)
    if(newMon === undefined){
      return
    }
    this.mons.update(mons => {

      mons.push(newMon);
      return mons;
    });
  }
}
