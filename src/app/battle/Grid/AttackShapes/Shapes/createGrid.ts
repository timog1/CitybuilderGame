export function validateDimension(value: number, name: string, allowZero = false): void {
  if (!Number.isInteger(value) || value < (allowZero ? 0 : 1)) {
    throw new RangeError(`${name} must be a ${allowZero ? 'non-negative' : 'positive'} integer`);
  }
}

export function createGrid<Cell>(
  height: number,
  width: number,
  value: Cell | null,
): Array<Array<Cell | null>> {
  return Array.from({length: height}, () => Array<Cell | null>(width).fill(value));
}