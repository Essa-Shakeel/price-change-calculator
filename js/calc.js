// Pure math for Price Increase Calculator. No DOM: unit-tested in Node.
// Inputs are plain numbers; percent inputs (10 = 10%) are divided by 100 at the top of each function.

const pctToFrac = (x) => (Number(x) || 0) / 100;
const nonNeg = (x) => Math.max(0, Number(x) || 0);
export const PRICE_STEPS = [-20, -15, -10, -5, 0, 5, 10, 15, 20];

/**
 * Volume change (fraction) that leaves profit unchanged after a price change.
 * Profit is cm x units before, (cm + dP) x units x (1 + dv) after, so dv = -dP / (cm + dP).
 * cm = contribution margin as a fraction of today's price, dP = price change as a fraction.
 * Infinity when cm + dP <= 0: no volume can make up for a margin the price change wipes out.
 */
export function breakEvenVolume(cm, dP) {
  const d = cm + dP;
  return d > 0 ? (-dP / d) + 0 : Infinity; // + 0 turns -0 into 0
}

/**
 * Full analysis of one price change.
 * @param price        current price per unit
 * @param varCost      variable cost per unit
 * @param units        units sold in the current period
 * @param priceChange  percent, e.g. 10 or -10
 * @param volumeChange percent of volume expected after the change, e.g. -4
 */
export function analyzePrice({ price = 0, varCost = 0, units = 0, priceChange = 0, volumeChange = 0 } = {}) {
  const p = nonNeg(price);
  const vc = nonNeg(varCost);
  const q = nonNeg(units);
  const dP = pctToFrac(priceChange);
  const dV = pctToFrac(volumeChange);
  const cm = p > 0 ? (p - vc) / p : 0;
  const newPrice = nonNeg(p * (1 + dP));
  const beforeProfit = (p - vc) * q;
  const unitsAfter = q * nonNeg(1 + dV);
  const afterProfit = (newPrice - vc) * unitsAfter;
  const be = breakEvenVolume(cm, dP);

  return {
    cm,
    newPrice,
    newCm: newPrice - vc,
    beforeProfit,
    afterProfit,
    profitChange: afterProfit - beforeProfit,
    unitsAfter,
    breakEven: be,
    breakEvenUnits: be === Infinity ? Infinity : q * (1 + be),
    warning: cm + dP <= 0 ? 'The price change wipes out the margin on every unit. No volume break-even exists.' : null,
    // one row per step in PRICE_STEPS: price change, the new price and the break-even volume change
    table: PRICE_STEPS.map((s) => {
      const d = s / 100;
      return { change: d, price: p * (1 + d), breakEven: breakEvenVolume(cm, d) };
    }),
    // profit at the new price for volume changes from -30% to +30%, for the chart
    curve: [-30, -20, -10, 0, 10, 20, 30].map((v) => ({
      volumeChange: v / 100,
      profit: (newPrice - vc) * q * nonNeg(1 + v / 100),
    })),
  };
}
