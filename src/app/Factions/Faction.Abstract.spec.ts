import {Builder} from './Builder';
import {Faction} from './Faction.Abstract';
import {FACTIONS_REGISTRY} from './Factions-registry';
import {Maze} from '../battle/Monst/maze';
import {House} from '../buildings/House';
import {Building} from '../buildings/Building.Abstract';

describe('Faction', () => {
  it('initializes the player from its faction starting values', () => {
    const player = new Builder();

    expect(player).toBeInstanceOf(Faction);
    expect(player.getMoney()).toBe(10);
    expect(player.mons()).toEqual([]);
  });

  it('uses the builder metadata in the faction registry', () => {
    const builderInfo = Builder.infos;
    const builderOption = FACTIONS_REGISTRY.find(faction => faction.id === builderInfo.id);

    expect(builderOption).toMatchObject(builderInfo);
    expect(builderOption?.create().getMoney()).toBe(builderInfo.startMoney);
  });

  it('manages player money and creates faction-owned monsters', () => {
    const player = new Builder();

    player.addMoney(5);
    player.substractMoney(3);
    player.addMon('maze');

    expect(player.getMoney()).toBe(12);
    expect(player.mons()).toHaveLength(1);
    expect(player.mons()[0]).toBeInstanceOf(Maze);
    expect(player.makeMon('maze')).toBeInstanceOf(Maze);
  });

  it('removes a building from the player when the building is destroyed', () => {
    const player = new Builder();
    const destroyedBuilding = new House(0, 0);
    const remainingBuilding = new House(1, 0);
    expect(destroyedBuilding).toBeInstanceOf(Building);
    player.addBuilding(destroyedBuilding);
    player.addBuilding(remainingBuilding);

    destroyedBuilding.destroy(player);

    expect(player.buildings()).toEqual([remainingBuilding]);
  });
});