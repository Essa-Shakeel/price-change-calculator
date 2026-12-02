// UI wiring for Price Increase Calculator.
import { $, money, pct, num, kpis, table, onInput, readForm, ready } from './ui.js';
import { lineChart } from './chart.js';
import { analyzePrice } from './calc.js';

const signed = (f, d = 2) => (f > 0 ? '+' : '') + pct(f, d);

function render() {
  const r = analyzePrice(readForm($('#inputs')));
  const be = r.breakEven;

  kpis($('#kpis'), [
    { label: 'New price per unit', value: money(r.newPrice) },
    { label: 'Break-even volume change', value: be === Infinity ? 'None' : signed(be), tone: be === Infinity ? 'bad' : '' },
    { label: 'Profit now, per period', value: money(r.beforeProfit, 0) },
    { label: 'Profit after the change', value: money(r.afterProfit, 0), tone: r.profitChange >= 0 ? 'good' : 'bad' },
  ]);

  let text;
  if (r.warning) text = r.warning;
  else {
    const direction = r.profitChange >= 0 ? 'up' : 'down';
    text = `At the expected volume, profit goes ${direction} by ${money(Math.abs(r.profitChange), 0)}. `;
    if (be === 0) text += 'Enter a price change to see the break-even volume.';
    else if (be < 0) text += `Profit holds as long as volume falls no more than ${pct(-be, 1)}, to about ${num(r.breakEvenUnits)} units a period.`;
    else text += `Volume must rise ${pct(be, 1)}, to about ${num(r.breakEvenUnits)} units a period, just to keep today's profit.`;
  }
  $('#verdict').textContent = text;

  table($('#table'), ['Price change', 'New price', 'Break-even volume change'],
    r.table.map((x) => [signed(x.change, 0), money(x.price), x.breakEven === Infinity ? 'No break-even' : signed(x.breakEven)]),
    { num: [0, 1, 2] });

  lineChart($('#chart'), {
    labels: r.curve.map((x) => signed(x.volumeChange, 0)),
    series: [{ name: 'Profit', data: r.curve.map((x) => x.profit) }],
    y: (v) => money(v, 0),
  });
}

onInput($('#inputs'), render);
render(); ready();
