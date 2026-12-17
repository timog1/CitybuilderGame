import {signal} from '@angular/core';
import {Mon} from '../Monst/Monsst.Abstract';

export interface GridPosition {
  readonly row: number;
  readonly column: number;
}

export interface GridArea {
  readonly rowStart: number;
  readonly rowEnd: number;
  readonly columnStart: number;
  readonly columnEnd: number;
}

export type GridSide = 'player' | 'enemy';

interface ClickWaiter {
  readonly area: GridArea;
  readonly isSelectable: (position: GridPosition) => boolean;
  readonly resolve: (position: GridPosition) => void;
}

export class MonGrid {
  readonly cells = signal<(Mon | null)[][]>([]);
  readonly clickableAreas = signal<GridArea[]>([]);
  readonly markers = signal<Record<string, readonly string[]>>({});
  private readonly clickWaiters: ClickWaiter[] = [];

  constructor(readonly horizontal: number, readonly vertical: number) {
    if (!Number.isInteger(horizontal) || horizontal <= 0 || !Number.isInteger(vertical) || vertical <= 0) {
      throw new RangeError('Grid dimensions must be positive integers');
    }

    this.cells.set(this.createEmptyGrid());
  }

  preparePlacement(playerMonCount: number, enemyMonCount: number): void {
    this.assertTeamFits('player', playerMonCount);
    this.assertTeamFits('enemy', enemyMonCount);
    this.cells.set(this.createEmptyGrid());
  }

  assertTeamFits(side: GridSide, monCount: number): void {
    if (!Number.isInteger(monCount) || monCount < 0 || monCount > this.areaSize(this.getSideArea(side))) {
      throw new RangeError(`The ${side} team does not fit in its grid area`);
    }
  }

  getPosition(mon: Mon): GridPosition | undefined {
    const cells = this.cells();
    for (let row = 0; row < this.vertical; row++) {
      for (let column = 0; column < this.horizontal; column++) {
        if (cells[row][column] === mon) {
          return {row, column};
        }
      }
    }
    return undefined;
  }

  getMon(position: GridPosition): Mon | null {
    this.assertPosition(position);
    return this.cells()[position.row][position.column];
  }

  setMarkers(markers: readonly {position: GridPosition; labels: readonly string[]}[]): void {
    const markersByPosition: Record<string, string[]> = {};
    for (const {position, labels} of markers) {
      const key = `${position.row}:${position.column}`;
      markersByPosition[key] ??= [];
      for (const label of labels) {
        if (!markersByPosition[key].includes(label)) {
          markersByPosition[key].push(label);
        }
      }
    }
    this.markers.set(markersByPosition);
  }

  markerAt(position: GridPosition): readonly string[] | undefined {
    return this.markers()[`${position.row}:${position.column}`];
  }

  clearMarkers(): void {
    this.markers.set({});
  }

  getAvailableSquares(side: GridSide): GridPosition[] {
    const area = this.getSideArea(side);
    const availableSquares: GridPosition[] = [];
    const cells = this.cells();
    for (let row = area.rowStart; row <= area.rowEnd; row++) {
      for (let column = area.columnStart; column <= area.columnEnd; column++) {
        if (cells[row][column] === null) {
          availableSquares.push({row, column});
        }
      }
    }
    return availableSquares;
  }

  placeMon(mon: Mon, position: GridPosition): void {
    this.assertPosition(position);
    this.cells.update(cells => cells.map((row, rowIndex) => rowIndex === position.row
      ? row.map((cell, columnIndex) => columnIndex === position.column ? mon : cell)
      : row));
  }

  waitForClick(area: GridArea = this.fullArea()): Promise<GridPosition> {
    return this.waitForAreaClick(area, () => true);
  }

  getSquare(
    area: GridArea = this.fullArea(),
    isSelectable: (position: GridPosition) => boolean = position => this.cells()[position.row][position.column] === null,
  ): Promise<GridPosition> {
    return this.waitForAreaClick(area, isSelectable);
  }

  getFullArea(): GridArea {
    return this.fullArea();
  }

  sideAt(position: GridPosition): GridSide {
    this.assertPosition(position);
    return position.column < Math.floor(this.horizontal / 2) ? 'player' : 'enemy';
  }

  private waitForAreaClick(area: GridArea, isSelectable: (position: GridPosition) => boolean): Promise<GridPosition> {
    const checkedArea = this.validateArea(area);
    return new Promise(resolve => {
      this.clickWaiters.push({area: checkedArea, isSelectable, resolve});
      this.clickableAreas.set(this.clickWaiters.map(waiter => waiter.area));
    });
  }

  isClickable(position: GridPosition): boolean {
    const activeAreas = this.clickableAreas();
    return this.isWithinGrid(position) && activeAreas.some(area => this.contains(area, position)) &&
      this.clickWaiters.some(waiter =>
        this.contains(waiter.area, position) && waiter.isSelectable(position)
      );
  }

  clickCell(position: GridPosition): void {
    if (!this.isWithinGrid(position)) {
      return;
    }

    const waiterIndex = this.clickWaiters.findIndex(waiter =>
      this.contains(waiter.area, position) && waiter.isSelectable(position)
    );
    if (waiterIndex < 0) {
      return;
    }

    const [waiter] = this.clickWaiters.splice(waiterIndex, 1);
    if (!waiter) {
      return;
    }

    this.clickableAreas.set(this.clickWaiters.map(activeWaiter => activeWaiter.area));
    waiter.resolve({...position});
  }

  private createEmptyGrid(): (Mon | null)[][] {
    return Array.from({length: this.vertical}, () => Array<Mon | null>(this.horizontal).fill(null));
  }


  private fullArea(): GridArea {
    return {
      rowStart: 0,
      rowEnd: this.vertical - 1,
      columnStart: 0,
      columnEnd: this.horizontal - 1,
    };
  }

  getSideArea(side: GridSide): GridArea {
    if (this.horizontal < 2) {
      throw new RangeError('Grid must have at least two columns to split team areas');
    }

    const middleColumn = Math.floor(this.horizontal / 2);
    return {
      rowStart: 0,
      rowEnd: this.vertical - 1,
      columnStart: side === 'player' ? 0 : middleColumn,
      columnEnd: side === 'player' ? middleColumn - 1 : this.horizontal - 1,
    };
  }

  private areaSize(area: GridArea): number {
    return (area.rowEnd - area.rowStart + 1) * (area.columnEnd - area.columnStart + 1);
  }

  private validateArea(area: GridArea): GridArea {
    if (
      !this.isWithinGrid({row: area.rowStart, column: area.columnStart}) ||
      !this.isWithinGrid({row: area.rowEnd, column: area.columnEnd}) ||
      area.rowStart > area.rowEnd || area.columnStart > area.columnEnd
    ) {
      throw new RangeError('Clickable area must be a valid rectangle within the grid');
    }
    return {...area};
  }

  private assertPosition(position: GridPosition): void {
    if (!this.isWithinGrid(position)) {
      throw new RangeError('Grid position is outside the grid');
    }
  }

  private isWithinGrid(position: GridPosition): boolean {
    return Number.isInteger(position.row) && Number.isInteger(position.column) &&
      position.row >= 0 && position.row < this.vertical &&
      position.column >= 0 && position.column < this.horizontal;
  }

  private contains(area: GridArea, position: GridPosition): boolean {
    return position.row >= area.rowStart && position.row <= area.rowEnd &&
      position.column >= area.columnStart && position.column <= area.columnEnd;
  }
}