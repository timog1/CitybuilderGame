import {signal, WritableSignal} from '@angular/core';
import type {Building} from '../buildings/Building.Abstract';
import {Mon} from '../battle/Monst/Monsst.Abstract';
import {MONS_REGISTRY, MonsType} from '../battle/Monst/Monst-registry';

export abstract class Faction {
  readonly money: WritableSignal<number>;
  readonly mons: WritableSignal<Mon[]>;
  readonly buildings: WritableSignal<Building[]>;
  readonly maxMons = 6;

  protected constructor(
    readonly startMoney: number,
    startBuildings: Building[],
    readonly startMons: Mon[],
  ) {
    this.money = signal(startMoney);
    this.mons = signal([...startMons]);
    this.buildings = signal([...startBuildings]);
  }

  getMoney(): number {
    return this.money();
  }

  addMoney(add: number): void {
    this.money.update(money => money + add);
  }

  destroyBuilding(building: Building): void {
    this.buildings.update(buildings => buildings.filter(current => current !== building));
  }

  addBuilding(building: Building): void {
    this.buildings.update(buildings => [...buildings, building]);
  }

  substractMoney(subtract: number): void {
    this.money.update(money => money - subtract);
  }

  makeMon(type: MonsType): Mon | undefined {
    const MonClass = MONS_REGISTRY.get(type);
    return MonClass === undefined ? undefined : new MonClass();
  }

  addMon(type: MonsType): void {
    const mon = this.makeMon(type);
    if (mon === undefined) {
      return;
    }
    this.mons.update(mons => [...mons, mon]);
  }

  abstract monBuff(mon: Mon): void;
}
