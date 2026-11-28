# Deal Lantern

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sage-tapir-62-5584/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sage-tapir-62-5584/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Lantern is a Black Friday deal finder: 18 real Black Friday and Cyber Monday deals from Amazon, Best Buy, Target and Walmart, each with its product, store, link to the product at that store, sale price, usual price, discount and the time its price was checked. Search and filters by category, store and discount all work, and every deal carries an honest verdict — Real deal, Solid deal, Modest saving or Small saving — worked out from its two prices.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is plain static files under `app/` (no build step, no network requests at runtime); any static server works with `app/` at its root.

## How the deals were verified

Every deal was checked on the morning of **Nov 28, 2026 (10:09 AM CST)** by reading the store's own product or search page, or a deals roundup that names the store. The "usual" price is the list or comparable price the store itself shows next to the sale price. No product, store, price or link was listed without a store page or deals source showing it at check time. `SOURCES.md` lists where each deal was verified, and each card on the site names its source and check time.

The verdict is computed from the two prices only, so the number on a card always matches the prices beside it:

- **Real deal** — 50% off or more, or $300+ saved
- **Solid deal** — 25–49% off
- **Modest saving** — 10–24% off
- **Small saving** — under 10% off (still listed, flagged honestly)

Prices move fast over Black Friday weekend; the store's page is the final word.

## Layout

- `app/index.html` — page shell and controls
- `app/style.css` — the site's own design
- `app/deals.js` — the 18 checked deals and their sources
- `app/verdict.js` — discount math and the verdict rules
- `app/render.js` — filtering, sorting and card HTML
- `app/main.js` — wiring: search, filters, sort and URL state
- `main.ts` — the make.fun entry program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — renders of the site's own code
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Entered on make.fun

Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty, $250 in USDC.

---

<sub>Entered on [make.fun](https://make.fun/?ref=75k23xv8&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
