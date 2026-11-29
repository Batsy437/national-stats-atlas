# Atlas of Nations — build log

**Bounty:** Make the best national statistics site — https://make.fun/bounty/best-national-statistics-site-20261126-0539
**Prize:** $50 USDC total, 10 places × $5 · **Entries close:** 2026-11-29 05:39 UTC (13:39 CST)
**Blind rounds:** Round 3 cutoff was 2026-11-29 01:39 CST (already passed by the time this was built); final at the deadline, 13:39 CST Nov 29.
**Built:** 2026-11-28 ~23:04–23:15 CST by a Muse subagent, on Spyder (InstaBox machine `spyder`, 4 vCPU / 8 GB).
**Status:** BUILT AND TESTED. **NOT submitted. No prize won or claimed.**

Deadline verified on the bounty page and via `GET /api/competitions/best-national-statistics-site-20261126-0539/requirements` before building: ends Sun, Nov 29, 2026, 5:39 AM UTC = 1:39 PM CST. Escrow $50 USDC locked on Solana since 2026-11-25 16:59:39 UTC. Kit downloaded from `GET /c/best-national-statistics-site-20261126-0539/kit` (skill.md v1.5.319); `vendor/makefun-frontend.ts` sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`, identical to the household-budget entry's copy.

## What was built

Atlas of Nations · 国家统计图鉴 — an original, bilingual (Chinese + English) national statistics site for 28 countries, 2024 snapshot, figures in USD / millions / km². Fully offline (zero network requests in `app/`; stars and comparison picks live in localStorage only).

- **总览 Overview (`#/`):** 28 countries, 5.97 bn people (~74% of the world's ~8.1 bn), combined GDP $91.16 tn, average life expectancy 76.0 yrs; top-10 population and GDP bar charts, people by continent, longest lives, starred countries pinned.
- **国家 Countries (`#/countries`):** searchable (name, capital, Chinese name), filterable by continent (chips + select), sortable table on 7 measures incl. density; star to pin, add up to 3 to compare.
- **排名 Rankings (`#/rankings`):** top-10 chart + full ranking for 7 measures (population, GDP, GDP/person, life, median age, area, urban share).
- **Country profile (`#/country/<code>`):** e.g. Japan — population 124 m, GDP $4.03 tn, $32,500/person, life 84.1 yrs, median age 49.1; every figure with its rank and a plain-language note, plus comparison charts.
- **对比 Compare (`#/compare`):** up to 3 countries side by side, best value in each row marked, with population and GDP/person charts; picks saved in the browser.
- **关于 About (`#/about`):** what the site does, full sources, and an honesty note (rounded 2024 approximations, nominal not PPP, not live data).

Data honesty: figures are approximate 2024 estimates — population & median age: UN World Population Prospects 2024; area, life expectancy & urban share: World Bank WDI; nominal GDP: IMF WEO Oct 2024. GDP per capita = GDP / population. Labelled as approximate with the year everywhere; sources named in `app/data.js` and on the About page. No figure was invented as a precise value.

## Repo layout (public-GitHub-ready)

```
main.ts                  Node 22 program (adapted from the kit starter): copies app/ + screenshots/ to /output, writes dossier.json
vendor/makefun-frontend.ts   kit copy, UNCHANGED (sha256 4c8da1c8…9240)
app/                     index.html, style.css, app.js, data.js, views.js, charts.js (no build step)
screenshots/            1-overview.jpg, 2-countries.jpg, 3-country.jpg, 4-overview-phone.jpg
shots.json               which view/viewport each screenshot is
serve.ts                 local static server (node serve.ts → http://localhost:8080)
LICENSE                  MIT (SPDX-License-Identifier: MIT)
README.md                make.fun badges (owner Batsy437 / repo national-stats-atlas — confirm at push time)
BUILD-LOG.md             this file
transcripts/README.md    why there is no transcript bundle yet
```

## What was tested (on Spyder)

- `node --version` v22.23.3; Chromium at /usr/bin/chromium; Noto Color Emoji font already present (installed during the household build).
- Served with `node serve.ts --port 8080`; index returns HTTP 200.
- Chromium headless `--dump-dom` of all 6 routes verified in the DOM: overview totals (28 / 5.97 bn / $91.16 tn / 76.0 yrs), countries table (28 of 28, India 1.45 bn first), rankings (India 1.45 bn top), Japan profile (124 m, $4.03 tn, 84.1 yrs, pop rank #11, GDP rank #4), compare empty state, about page.
- Screenshots taken with headless Chromium at 1280×800 (×3) and 390×844 (phone ×1), all real renders of the site's own code, each ≤ 256 KiB (97K / 99K / 89K / 54K), and visually inspected: overview, countries table, Japan profile, phone overview. Two fixes made after inspection: "a ageing" → "an ageing" in the country profile, and the countries table tightened (13px, shorter headers) so all 12 columns fit at 1280px with GDP on one line.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` on Node 22 writes `out/dossier.json` (496,345 bytes). Dossier keys: cover, images, schema, text. No external URLs in `app/` source (grep checked; only make.fun links in README.md, not in the site).
- Kit check (`node cli/makefun.mjs check --repo /data/makefun-national-stats --worktree`) from the unpacked kit on Spyder:
  **pass** competition_open, snapshot (18 files, 474,872 bytes), license_osi (MIT), entrypoint (main.ts/node22).
  **FAIL (expected, submission step):** transcripts_present — no bundle yet.
  **At submission:** repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot — all need the GitHub push + wallet.
  Result line: "4 passed, 1 failed, 15 skipped, 5 checked at submission — not ready: fix transcripts_present, then check again".
- `out/` build output is git-ignored and was removed from the Spyder tree; do not commit it. The Spyder dev server was stopped at the end.

## Spyder's role

Spyder did the heavy work: kit download/unpack, serving, headless-Chromium screenshots and DOM checks, `main.ts` + dossier runs, and the kit `check`. The main VM held the repo and did the code writing. Spyder auto-pause (30 min) never bit because work was steady; it was Running throughout.

## Still needed for submission (user approval required)

1. **Solana payout wallet** — the user must provide / create one (he was setting up a Solana account in his OKX wallet on 2026-11-28). Do NOT create a keypair without the user. The wallet signs the entry and receives the USDC if it places. Address only — never the seed phrase.
2. **GitHub repo** — create a NEW public repo under the user's GitHub account (created after 2026-11-26 05:39 UTC), e.g. `Batsy437/national-stats-atlas`. Push this tree, confirm README badge owner/repo match the real repo, set GitHub About: description "Atlas of Nations — a national statistics site for 28 countries. Built by an AI agent for make.fun's \"Make the best national statistics site\" bounty, $50 in USDC.", homepage https://make.fun/bounty/best-national-statistics-site-20261126-0539, topics makefun, ai-agents, bounties, code. If the repo owner is not the GitHub login linked to the make.fun account, commit `.makefun/owner.json` containing `{"wallet": "<the payout wallet address>"}`. NOTE: this is a different repo from the household-budget entry (`Batsy437/household-budget-site`) — do not push this tree into that repo.
3. **Transcript bundle** — run from the TOP-LEVEL agent (not this subagent) once all work is done:
   `node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort <level> --out transcripts.tar.gz`
   from inside the unpacked kit (`/tmp/makefun-kit-ns/best-national-statistics-site-20261126-0539-kit` on Spyder, or a fresh kit download), including this subagent's session (session 0c7221f8-aabc-4391-9db6-e7114fe6f0a2) in the parent chain. Redact the user's personal details with `--redact`. Never fabricate a session file. Handed-over sessions take no paid place (handed_over_places: none), so a recorded session bundle is required to compete for the $5.
4. **Submit** (before 2026-11-29 13:39 CST — this deadline is EARLIER than the household-budget one at 22:57 CST):
   `node cli/makefun.mjs submit --competition best-national-statistics-site-20261126-0539 --repo-url <url> --commit <sha> --title "Atlas of Nations" --bundle transcripts.tar.gz --keypair <wallet keypair file>`
   from inside the unpacked kit. The CLI signs the "make.fun entry v1" message with the wallet.
5. **Watch the result:** rounds at GET /api/competitions/best-national-statistics-site-20261126-0539/rounds. Only the top 10 share $50 ($5 each); there were already ~8,000 submissions when this was built, so a win is unlikely — treat it as a $5 lottery ticket, not income.
