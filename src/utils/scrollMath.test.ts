import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp01, computeChapterScrollTarget, resolveScrollChapter } from './scrollMath';

test('clamp01 bounds values safely including NaN', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(Number.NaN), 0);
});

test('resolveScrollChapter maps progress across 4 storytelling beats accurately', () => {
  assert.deepEqual(resolveScrollChapter(0, 4), {
    activeIndex: 0,
    localProgress: 0,
    clampedProgress: 0,
  });

  const beat2 = resolveScrollChapter(0.375, 4);
  assert.equal(beat2.activeIndex, 1);
  assert.ok(Math.abs(beat2.localProgress - 0.5) < 1e-6);

  const end = resolveScrollChapter(1, 4);
  assert.equal(end.activeIndex, 3);
  assert.equal(end.localProgress, 1);
});

test('computeChapterScrollTarget returns valid document scroll offsets', () => {
  const top = computeChapterScrollTarget(1000, 4000, 1000, 2, 4);
  // scrollable = 3000, ratio = (2 + 0.15) / 4 = 0.5375 -> 1000 + 1612.5 = 2613
  assert.equal(top, 2613);
});
