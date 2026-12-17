import {describe, expect, it} from 'vitest';
import {AoEPattern, AttackPattern} from './AttackPattern';
import {AttackPatterns, from} from './AttackPatterns';
import {PatternFunctions} from './PatternFunctions';

describe('AttackPatternBuilder', () => {
  it('uses null for cells outside a shape', () => {
    expect(PatternFunctions.cross(3, 3, 'attacked')).toEqual([
      [null, 'attacked', null],
      ['attacked', 'attacked', 'attacked'],
      [null, 'attacked', null],
    ]);
    expect(PatternFunctions.circle(1, 'attacked')).toEqual([
      [null, 'attacked', null],
      ['attacked', 'attacked', 'attacked'],
      [null, 'attacked', null],
    ]);
  });

  it('layers placements in insertion order while null leaves prior cells unchanged', () => {
    const pattern: AttackPattern = AttackPatterns.using(PatternFunctions)
      .forAttack()
      .create(3, 3)
      .add(from(0, 0, PatternFunctions.square(2, 2, 'attacked')))
      .add(from(1, 1, PatternFunctions.cross(3, 3, 'custom')))
      .add(from(1, 1, PatternFunctions.square(1, 1, 'custom')))
      .add(from(0, 0, PatternFunctions.square(1, 1, 'empty')))
      .build();

    expect(pattern).toEqual([
      ['empty', 'attacked', 'empty'],
      [['attacked', 'origin'], 'custom', 'custom'],
      ['empty', 'custom', 'custom'],
    ]);
  });

  it('ignores placements beyond the base bounds and automatically adds an origin', () => {
    const pattern = AttackPatterns.using(PatternFunctions)
      .forAttack()
      .create(4, 3)
      .add(from(-1, -1, PatternFunctions.square(2, 2, 'attacked')))
      .build();

    expect(pattern).toEqual([
      ['attacked', 'empty', 'empty'],
      ['empty', 'empty', 'empty'],
      ['origin', 'empty', 'empty'],
      ['empty', 'empty', 'empty'],
    ]);
  });

  it('uses the last explicitly placed origin and clears earlier origins', () => {
    const pattern = AttackPatterns.using(PatternFunctions)
      .forAttack()
      .create(3, 3)
      .add(from(0, 0, PatternFunctions.square(1, 1, 'origin')))
      .add(from(2, 2, PatternFunctions.square(1, 1, 'origin')))
      .build();

    expect(pattern[0][0]).toBe('empty');
    expect(pattern[2][2]).toBe('origin');
    expect(pattern.flat().filter(cell => cell === 'origin')).toHaveLength(1);
  });

  it('uses the last origin within a shape when several cells declare one', () => {
    const pattern = AttackPatterns.using(PatternFunctions)
      .forAttack()
      .create(3, 3)
      .add(from(0, 0, PatternFunctions.cross(3, 3, 'origin')))
      .build();

    expect(pattern[2][1]).toBe('origin');
    expect(pattern.flat().filter(cell => cell === 'origin')).toHaveLength(1);
  });

  it('returns an AoE pattern from the same placement API', () => {
    const pattern: AoEPattern = AttackPatterns.using(PatternFunctions)
      .forAoE()
      .create(3, 3)
      .add(from(1, 1, PatternFunctions.square(1, 1, 'targetable')))
      .build();

    expect(pattern[1][1]).toBe('targetable');
    expect(pattern[1][0]).toBe('origin');
  });

  it('does not mutate the placed shape and rebuilds the base pattern each time', () => {
    const shape = PatternFunctions.square(1, 1, 'attacked');
    const builder = AttackPatterns.using(PatternFunctions)
      .forAttack()
      .create(2, 2)
      .add(from(0, 0, shape));

    const first = builder.build();
    const second = builder.build();

    expect(first[0][0]).toBe('attacked');
    expect(shape).toEqual([['attacked']]);
    expect(second).toEqual(first);
  });

  it('keeps attack and AoE cell values strictly typed', () => {
    const attackBuilder = AttackPatterns.using(PatternFunctions).forAttack().create(2, 2);
    // @ts-expect-error AoE-only cell values cannot be added to an AttackPattern.
    attackBuilder.add(from(0, 0, PatternFunctions.square(1, 1, 'targetable')));

    const aoeBuilder = AttackPatterns.using(PatternFunctions).forAoE().create(2, 2);
    // @ts-expect-error Attack-only cell values cannot be added to an AoEPattern.
    aoeBuilder.add(from(0, 0, PatternFunctions.square(1, 1, 'attacked')));
  });

  it('requires a base pattern before build', () => {
    const pattern = AttackPatterns.using(PatternFunctions)
      .forAttack();

    expect(() => pattern.build()).toThrow('Create a base pattern before building');
  });
});