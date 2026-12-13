import {Attack} from './Attack';
import {Mon} from '../Monsst.Abstract';

const onHit = (enemyMon: Mon,attackMon: Mon) => { return }

export const Flame: Attack = new Attack("Flame", 10, 1, onHit)
