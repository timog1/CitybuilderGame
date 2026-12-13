export type AllMons = {
  type: 'enemy' | 'player';
  mon: import('./Monst/Monsst.Abstract').Mon;
}

export interface queueAction {
  time: number;
  action: Action;
}
export type Action = AllMons


export class battleQueue {
  Queue: queueAction[] = [];
  elapsedTime = 0;
  isInOrder = false;
  queueAdd(action: Action, time: number ){
    this.isInOrder = false;
      this.Queue.push({action: action, time: this.elapsedTime + time})
      this.Queue.sort((a,b) => a.time - b.time)

  }
  queueGet(){
    const next = this.Queue.shift();
    if (next === undefined) {
      return undefined;
    }
    this.elapsedTime = next.time;
    return next.action;
  }

  putMonsInQueue(Mons: AllMons[]){
    for (const Mon of Mons){
      this.queueAdd(Mon, Mon.mon.speed)
    }
  }


}
