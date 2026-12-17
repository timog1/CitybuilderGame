import {Maze} from '../Monst/maze';
import {MonGrid} from './Grid';

describe('MonGrid', () => {
  it('creates a 4-by-6 grid and places monsters in cells', () => {
    const grid = new MonGrid(4, 6);
    const placedMon = new Maze();

    const firstMon = new Maze();
    grid.placeMon(firstMon, {row: 0, column: 0});
    grid.placeMon(placedMon, {row: 5, column: 3});

    expect(grid.cells()).toHaveLength(6);
    expect(grid.cells().every(row => row.length === 4)).toBe(true);
    expect(grid.cells()[0][0]).toBe(firstMon);
    expect(grid.cells()[5][3]).toBe(placedMon);
  });

  it('waits for a click within the selected area and returns its position', async () => {
    const grid = new MonGrid(4, 6);
    const selectedCell = {row: 2, column: 3};
    const selection = grid.waitForClick({rowStart: 1, rowEnd: 2, columnStart: 2, columnEnd: 3});

    expect(grid.isClickable(selectedCell)).toBe(true);
    expect(grid.isClickable({row: 0, column: 0})).toBe(false);
    grid.clickCell({row: 0, column: 0});
    grid.clickCell(selectedCell);

    await expect(selection).resolves.toEqual(selectedCell);
    expect(grid.isClickable(selectedCell)).toBe(false);
  });

  it('only returns empty squares from the requested area', async () => {
    const grid = new MonGrid(4, 6);
    grid.placeMon(new Maze(), {row: 2, column: 2});
    const selection = grid.getSquare({rowStart: 2, rowEnd: 2, columnStart: 1, columnEnd: 2});

    expect(grid.isClickable({row: 2, column: 1})).toBe(true);
    expect(grid.isClickable({row: 2, column: 2})).toBe(false);
    grid.clickCell({row: 2, column: 2});
    grid.clickCell({row: 2, column: 1});

    await expect(selection).resolves.toEqual({row: 2, column: 1});
  });

});