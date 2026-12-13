import { Mon} from '../Monsst.Abstract';


export class Attack {
  name: string;
  damage: number = 10;
  priority: number = 1;
  onHit: (enemyMon: Mon, attackingMon: Mon) => void;
  constructor(name: string, damage: number, priority: number, onHit:(enemyMon: Mon, attackingMon: Mon) => void ) {
    this.name = name;
    this.damage = damage;
    this.priority = priority;
    this.onHit = onHit

  }


}
