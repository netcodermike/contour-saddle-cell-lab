import assert from 'node:assert/strict';
import test from 'node:test';
import { contourCell } from './app.mjs';

test('opposite determinants connect different pairs', () => {
  const positive = contourCell([4, -2, 5, -3], 0);
  const negative = contourCell([2, -5, 3, -4], 0);
  assert.equal(positive.determinant, 14);
  assert.equal(negative.determinant, -14);
  for (const [cell, order] of [[positive, [0, 1, 2, 3]], [negative, [0, 3, 1, 2]]]) {
    assert.deepEqual(cell.segments.flat(), order.map(edge => cell.crossings.get(edge)));
  }
});

test('the critical level yields four branches at one saddle', () => {
  const cell = contourCell([3, -3, 3, -3], 0);
  assert.deepEqual(cell.saddle, { point: [.5, .5], level: 0 });
  assert.equal(cell.segments.length, 4);
  cell.segments.forEach(segment => assert.deepEqual(segment[1], [.5, .5]));
});

test('single segments and exact-boundary cases preserve topology', () => {
  const simple = contourCell([1, 1, -1, -1], 0);
  assert.deepEqual(simple.segments, [[[1, .5], [0, .5]]]);
  const boundary = contourCell([0, 0, 2, -2], 0);
  assert.deepEqual(boundary.exactEdges, [[[0, 0], [1, 0]]]);
  assert.deepEqual(boundary.segments, [[[.5, 0], [.5, 1]]]);
  assert.equal(contourCell([0, 0, 0, 0], 0).levelEverywhere, true);
});

test('large and tiny heights retain finite contour geometry', () => {
  for (const scale of [1e-200, 1e200]) {
    const cell = contourCell([scale, -scale, scale, -scale], 0);
    assert.deepEqual(cell.saddle.point, [.5, .5]);
    assert.equal(cell.segments.length, 4);
    assert.ok(cell.segments.flat(2).every(Number.isFinite));
    assert.deepEqual(contourCell([0, 0, scale, -scale], 0).segments, [[[.5, 0], [.5, 1]]]);
  }
});
