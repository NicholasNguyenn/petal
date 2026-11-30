import assert from 'node:assert/strict';
import { landing, stemTiming, pieceTiming } from './assembly.js';
assert.equal(landing(-1, 0, 1).visible, false);
assert.deepEqual(landing(1, 0, 1), { visible: true, lift: 0, turn: 0 });
assert.deepEqual(landing(1000, 2, .9), { visible: true, lift: 0, turn: 0 });
assert.ok(landing(.6, 0, 1).lift < landing(.3, 0, 1).lift);
assert.deepEqual(landing(.4, 0, 1), landing(.59, 0, 1), 'hold the aligned joint before pressing');
assert.equal(landing(.4, 0, 1).turn, 0, 'finish key rotation before contact');
assert.ok(landing(.7, 0, 1).lift < 0, 'tiny contact compression');
assert.ok(landing(.8, 0, 1).lift > 0, 'small release after the click');
assert.equal(landing(.94, 0, 1).lift, 0, 'settle exactly without a floating tail');
for (let i = 0; i < 36; i++) {
  const start = stemTiming(i, 36);
  assert.equal(start, stemTiming(i, 36));
  assert.ok(start >= .35 && start < 5.05);
  for (let j = 0; j < 12; j++) {
    const s = pieceTiming(start, j, 12);
    assert.ok(s >= start && s <= start + 1.6);
    for (let t = 0; t < 9; t += .013) {
      const p = landing(t, s, .92);
      assert.ok(Number.isFinite(p.lift) && p.lift >= -0.0161 && p.lift <= 1);
    }
    assert.deepEqual(landing(9, s, 1.05), { visible: true, lift: 0, turn: 0 });
  }
}
assert.equal(pieceTiming(1, 0, 1), 1);
assert.ok(stemTiming(2, 36) < stemTiming(1, 36), 'stems do not march left to right');
console.log('Assembly timing: deterministic, bounded and exactly seated.');
