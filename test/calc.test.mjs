import { test } from 'node:test';
import assert from 'node:assert/strict';
import { breakEvenVolume, analyzePrice } from '../js/calc.js';

const near = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);

test('CM 40%, price up 10%: profit holds until volume falls 20%', () => {
  // -0.10 / (0.40 + 0.10) = -0.20
  near(breakEvenVolume(0.4, 0.1), -0.2, 1e-9);
  near(analyzePrice({ price: 100, varCost: 60, units: 500, priceChange: 10 }).breakEven, -0.2, 1e-9);
});

test('CM 40%, price down 10%: volume must rise 33.33% to keep profit', () => {
  // 0.10 / (0.40 - 0.10) = 0.3333
  near(breakEvenVolume(0.4, -0.1), 1 / 3, 1e-9);
});

test('a cut that wipes out the margin has no break-even and a warning', () => {
  // CM 40% less a 50% cut leaves -10%: each unit loses money
  const r = analyzePrice({ price: 100, varCost: 60, units: 1000, priceChange: -50 });
  assert.equal(r.breakEven, Infinity);
  assert.equal(r.breakEvenUnits, Infinity);
  assert.ok(r.warning);
  near(r.beforeProfit, 40000, 0.01);
  near(r.afterProfit, -10000, 0.01);
  assert.equal(breakEvenVolume(0.4, -0.4), Infinity);
});

test('bakery loaf $8.50 to $9.35 with variable cost $3.40 and 1,840 sold, volume down 4%', () => {
  const r = analyzePrice({ price: 8.5, varCost: 3.4, units: 1840, priceChange: 10, volumeChange: -4 });
  near(r.newPrice, 9.35, 1e-9);
  near(r.newCm, 5.95, 1e-9);
  near(r.beforeProfit, 9384, 0.01);
  near(r.unitsAfter, 1766.4, 1e-6);
  near(r.afterProfit, 10510.08, 0.01);
  // 1840 x (1 - 1/7) = 1577.14 units keeps today's profit
  near(r.breakEvenUnits, 1840 * 6 / 7, 0.01);
});

test('price table: a 20% cut needs +100% volume, a 20% rise tolerates -33.33%, no change is 0', () => {
  const t = analyzePrice({ price: 100, varCost: 60, units: 100 }).table;
  assert.equal(t.length, 9);
  near(t[0].breakEven, 1, 1e-9);
  near(t[4].breakEven, 0, 1e-9);
  near(t[8].breakEven, -1 / 3, 1e-9);
});

test('no units gives zero profit and no NaN', () => {
  const r = analyzePrice({ price: 8.5, varCost: 3.4, units: 0, priceChange: 10 });
  assert.equal(r.beforeProfit, 0);
  assert.equal(r.afterProfit, 0);
  assert.equal(r.breakEvenUnits, 0);
});
