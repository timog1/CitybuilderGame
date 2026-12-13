

import {Maze} from './maze';
import {MonClass} from './Monsst.Abstract';


export type MonsType = 'maze';

export const MONS_REGISTRY = new Map<MonsType, MonClass>([
  ['maze', Maze],
]);
