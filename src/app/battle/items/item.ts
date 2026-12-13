import {AttackContext} from '../Monst/Attacklogic/attackContext.interface';
import {DefendContext} from '../Monst/Attacklogic/defendContext.interface';



export abstract class Item {
  abstract id: string;
  abstract name: string;

  onAttack?(context: AttackContext): void;
  onDefend?(context: DefendContext): void;
  //onDamageReceived?(context: DamageContext): void;
  //onDamageDealt?(context: DamageContext): void;

}
