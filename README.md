# Atlas of Nations · 国家统计图鉴

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Batsy437/national-stats-atlas/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Batsy437/national-stats-atlas/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Atlas of Nations 国家统计图鉴 — a national statistics site for 28 countries: population, GDP, GDP per person, life expectancy, median age, area, density and urban share, as a 2024 snapshot. Search, sort, rank, compare up to three countries side by side, and open any country's full profile — all working offline. Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly in a desktop browser. No build step, no network requests: every file the site loads lives under `app/`, and stars / comparison picks stay in the browser's localStorage.

## What it does

- **Overview 总览** — totals for the 28 countries, largest populations and economies, people by continent, longest lives.
- **Countries 国家** — searchable, filterable by continent, sortable table (population, area, GDP, GDP per person, life, age, density); star countries to pin them on the Overview.
- **Rankings 排名** — top 10 and the full ranking for any of seven measures.
- **Country profiles** — every figure with its rank, what it means, and comparison charts against the leaders.
- **Compare 对比** — up to three countries head to head, best value in each row marked.
- **About 关于** — sources and the honesty note: figures are rounded 2024 approximations from the UN, World Bank and IMF, not live data.

## Sources

Population & median age: UN World Population Prospects 2024. Area, life expectancy & urban share: World Bank WDI. Nominal GDP: IMF World Economic Outlook, Oct 2024. All figures approximate and rounded; GDP per capita = GDP / population.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `vendor/makefun-frontend.ts` (copied unchanged).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
