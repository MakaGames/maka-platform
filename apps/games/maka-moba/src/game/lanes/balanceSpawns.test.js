import assert from 'assert/strict';
import { describe, it } from 'node:test';
import { balanceSpawnsAroundAnchor, calculateLaneAnchor } from './balanceSpawns.js';

const DEFAULT_SPEED = 325;

function toFixed(point) {
  return { x: Number(point.x.toFixed(4)), y: Number(point.y.toFixed(4)) };
}

describe('balanceSpawnsAroundAnchor', () => {
  it('keeps the lane midpoint fixed as the anchor', () => {
    const blueBase = { x: -40, y: -10 };
    const redBase = { x: 60, y: 30 };

    const anchor = calculateLaneAnchor(blueBase, redBase);

    assert.deepEqual(anchor, { x: 10, y: 10 });
  });

  it('pulls the longer path spawn forward so both minions reach center together', () => {
    const anchor = { x: 0, y: 0 };

    // Blue side is short and straight.
    const bluePath = [
      anchor,
      { x: 10, y: 0 },
    ];

    // Red side bends upward, making it a longer run.
    const redPath = [
      anchor,
      { x: 5, y: 0 },
      { x: 5, y: 10 },
    ];

    const result = balanceSpawnsAroundAnchor({
      anchor,
      bluePath,
      redPath,
      minionSpeed: DEFAULT_SPEED,
    });

    assert.equal(result.travelDistance, 10);
    assert.equal(result.travelTime, 10 / DEFAULT_SPEED);
    assert.deepEqual(toFixed(result.spawns.blue), { x: 10, y: 0 });
    assert.deepEqual(toFixed(result.spawns.red), { x: 5, y: 5 });
  });

  it('caps the spawn distance if both sides are equally long', () => {
    const anchor = { x: 0, y: 0 };

    const straightPath = [anchor, { x: 12, y: 0 }];

    const result = balanceSpawnsAroundAnchor({
      anchor,
      bluePath: straightPath,
      redPath: straightPath,
    });

    assert.equal(result.travelDistance, 12);
    assert.deepEqual(toFixed(result.spawns.blue), { x: 12, y: 0 });
    assert.deepEqual(toFixed(result.spawns.red), { x: 12, y: 0 });
  });
});
