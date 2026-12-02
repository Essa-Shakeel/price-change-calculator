# Price Increase Calculator

Raise prices 10%: how many customers can you lose and still make more profit? And what a discount really costs.

**Live demo: [essa-shakeel.github.io/price-change-calculator/](https://essa-shakeel.github.io/price-change-calculator/)**

[![Price Increase Calculator screenshot](assets/preview.png)](https://essa-shakeel.github.io/price-change-calculator/)

[![tests](https://github.com/Essa-Shakeel/price-change-calculator/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/price-change-calculator/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #91 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Business & Freelance.

## Features

- New price and contribution per unit after a price rise or discount
- Break-even volume change: how many sales you can lose, or must gain, to keep today's profit
- Profit now against profit after the change at your expected volume
- Table of price changes from -20% to +20% in 5% steps
- Warning when a discount wipes out the margin on every unit

## How it works

Contribution margin is `(price - variable cost) / price`. Break-even volume change is `-dP / (cm + dP)`, where `dP` is the price change as a fraction. If `cm + dP <= 0`, no volume break-even exists.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/price-change-calculator.git
cd price-change-calculator
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
