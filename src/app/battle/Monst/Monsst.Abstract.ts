import {AttackContext} from './Attacklogic/attackContext.interface';
import {Attack} from '../Attacks/Attack';
import {Item} from '../items/item';
import {DefendContext} from './Attacklogic/defendContext.interface';
import {calculateAttackDamage, calculateDefendDamage} from './Attacklogic/battleCalculation';
import {AttackModel} from './Attacklogic/attackModel.interface';
import {HealthModel} from './Attacklogic/healthModel.interface';

export interface MonDefinition {
  readonly type: string;
  readonly sprite: string;
  readonly price: number;
  readonly name: string;
}

export interface MonClass {
  readonly infos: MonDefinition;
  new (): Mon;
}

export abstract class Mon {

  private readonly attackStat: number;
  private currentHealth: number;
  sprite: string;
  speed: number;
  defence: number;

  attacks: Attack[];
  items: Item[] = [];

  abstract readonly type: string;

  constructor(
    attack: number,
    health: number,
    sprite: string,
    speed: number,
    defence: number,
    attacks: Attack[]
  ) {
    this.attackStat = attack;
    this.currentHealth = health;
    this.sprite = sprite;
    this.speed = speed;
    this.defence = defence;
    this.attacks = attacks;
  }

  get attack(): AttackModel {
    return {attack: this.attackStat};
  }

  get health(): HealthModel {
    return {health: this.currentHealth};
  }

  getDamage(amount: number): number {
    const damage = Math.max(0, amount);
    this.currentHealth = Math.max(0, this.currentHealth - damage);
    return damage;
  }
  dealtDamage(amount: number): void {

  }

  createAttackContext(move: Attack): AttackContext {
    const context = new AttackContext(this, move, calculateAttackDamage(this, move));
    context.onAttack();

    for (const item of this.items) {
      item.onAttack?.(context);
    }

    return context;
  }

  defend(attack: AttackContext): DefendContext {
    const defendContext = new DefendContext(attack.attacker, this, attack);

    for (const item of this.items) {
      item.onDefend?.(defendContext);
    }

    this.getDamage(calculateDefendDamage(defendContext));
    return defendContext;
  }
}

