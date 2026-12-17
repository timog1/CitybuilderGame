import {ViewContainerRef} from '@angular/core';
import {DialogService} from '../../../dialog.service';
import {Mon} from '../../Monst/Monsst.Abstract';
import {Attack} from '../../Attacks/Attack';
import {PlayedMove} from '../PlayedMove.interface';
import {Faction} from '../../../Factions/Faction.Abstract';
import {Builder} from '../../../Factions/Builder';
import {GridPosition, MonGrid} from '../../Grid/Grid';
import {BattleMenu} from '../../BattleMenu';
import {getAttackMarkers, getAttackTargets, isValidAttackTarget} from '../../Monst/Attacklogic/AttackTargeting';

export class Player{
  mons: Mon[];
  money: number;
  faction: Faction;
  constructor(
    team: Mon[],
    private readonly grid: MonGrid,
    private readonly dialogService: DialogService,
    private readonly dialogContainer: ViewContainerRef,
  ) {
    this.mons = team
    this.faction = new Builder()
    this.money = this.faction.startMoney

  }

  hasLivingMons(): boolean {
    return this.mons.some(mon => mon.health.health > 0);
  }

  getSquare(): Promise<GridPosition> {
    const availableSquares = this.grid.getAvailableSquares('player');
    if (availableSquares.length === 0) {
      throw new RangeError('There are no empty squares in the selected area');
    }
    const availablePositions = new Set(availableSquares.map(({row, column}) => `${row}:${column}`));
    return this.grid.getSquare(this.grid.getSideArea('player'), position =>
      availablePositions.has(`${position.row}:${position.column}`) && this.grid.getMon(position) === null
    );
  }

  async placeMons(): Promise<void> {
    this.grid.assertTeamFits('player', this.mons.length);
    for (const mon of this.mons) {
      this.grid.placeMon(mon, await this.getSquare());
    }
  }


  getTarget(attacker: Mon, attack: Attack): Promise<GridPosition> {
    const attackerPosition = this.grid.getPosition(attacker);
    if (attackerPosition === undefined) {
      throw new RangeError('The attacking monster is not on the grid');
    }
    this.grid.setMarkers(getAttackMarkers(this.grid, attackerPosition, 'player', attack));
    return this.grid.getSquare(this.grid.getFullArea(), position =>
      isValidAttackTarget(this.grid, position, attackerPosition, 'player', attack)
    ).finally(() => this.grid.clearMarkers());
  }

  async getAttack(attacker: Mon): Promise<PlayedMove | undefined> {
    const move: Attack | null = await this.dialogService.open(
      this.dialogContainer,
      BattleMenu,
      {inputButtons: attacker.attacks},
    );
    if (move === null) {
      return undefined;
    }

    const attackerPosition = this.grid.getPosition(attacker);
    if (attackerPosition === undefined || getAttackTargets(this.grid, attackerPosition, 'player', move).length === 0) {
      return undefined;
    }

    const targetPosition = await this.getTarget(attacker, move);
    return {
      attacker,
      move,
      targetPosition,
      attack: attacker.createAttackContext(move),
    };
  }

}
