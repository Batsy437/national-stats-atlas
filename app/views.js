// Views for Atlas of Nations.
import { COUNTRIES, CONTINENTS, DATA_YEAR, SOURCES, density, fmtPop, fmtGdp, fmtMoney, fmtNum, rankOf, sortedBy, byCode } from './data.js';
import { barChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const link = (c) => `<a href="#/country/${c.code}">${esc(c.name)} ${esc(c.zh)}</a>`;
const favs = () => { try { return JSON.parse(localStorage.getItem('atlas-favs') || '[]'); } catch { return []; } };
const cmp = () => { try { return JSON.parse(localStorage.getItem('atlas-compare') || '[]'); } catch { return []; } };

export function homeView() {
  const totalPop = COUNTRIES.reduce((s, c) => s + c.pop, 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  const totalArea = COUNTRIES.reduce((s, c) => s + c.area, 0);
  const avgLife = (COUNTRIES.reduce((s, c) => s + c.life, 0) / COUNTRIES.length).toFixed(1);
  const byPop = sortedBy('pop').slice(0, 10);
  const byGdp = sortedBy('gdp').slice(0, 10);
  const byLife = sortedBy('life').slice(0, 5);
  const regions = CONTINENTS.slice(1).map((r) => {
    const cs = COUNTRIES.filter((c) => c.continent === r);
    return { label: r, value: cs.reduce((s, c) => s + c.pop, 0) };
  }).sort((a, b) => b.value - a.value);
  const starred = favs().map(byCode).filter(Boolean);
  return `
  <p class="kicker">World statistics · ${DATA_YEAR} snapshot</p>
  <h1>Atlas of Nations</h1>
  <p class="lede">How big is the world, really? ${COUNTRIES.length} countries, their people, economies, land and lifespans — in one place, working fully offline. Pick a country to see its full profile, or compare up to three side by side.</p>
  <div class="grid g4">
    <div class="card stat"><div class="label">Countries covered</div><div class="value">${COUNTRIES.length}</div><div class="sub">across 6 continents</div></div>
    <div class="card stat"><div class="label">People in these countries</div><div class="value">${fmtPop(totalPop)}</div><div class="sub">about ${(totalPop / 81).toFixed(0)}% of the world's ~8.1 bn</div></div>
    <div class="card stat"><div class="label">Combined GDP (nominal)</div><div class="value">${fmtGdp(totalGdp)}</div><div class="sub">${DATA_YEAR}, US dollars</div></div>
    <div class="card stat"><div class="label">Average life expectancy</div><div class="value">${avgLife} yrs</div><div class="sub">across the ${COUNTRIES.length} countries</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>Largest populations · ${DATA_YEAR}</h3>${barChart(byPop.map((c) => ({ label: c.name, value: c.pop })), (v) => fmtPop(v))}<p class="muted">India passed China as the world's most populous country in 2023.</p></div>
    <div class="card"><h3>Largest economies · ${DATA_YEAR}</h3>${barChart(byGdp.map((c) => ({ label: c.name, value: c.gdp })), (v) => fmtGdp(v), 'gold')}<p class="muted">Nominal GDP in US dollars. The United States is about 1.6× China.</p></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>People by continent</h3>${barChart(regions, (v) => fmtPop(v), 'blue')}<p class="muted">Asia holds more than half the people in this set.</p></div>
    <div class="card"><h3>Longest lives</h3>${barChart(byLife.map((c) => ({ label: c.name, value: c.life })), (v) => v.toFixed(1) + ' yrs')}<p class="muted">Japan leads at 84.1 years; Nigeria is lowest here at 54.6.</p></div>
  </div>
  ${starred.length ? `<h2>Your starred countries</h2><div class="grid g3">${starred.map((c) => countryCard(c)).join('')}</div>` : ''}
  <div class="note" style="margin-top:20px">All figures are approximate ${DATA_YEAR} estimates from public sources (UN, World Bank, IMF). See the <a href="#/about">About page</a> for the full source list — this site never fetches live data.</div>`;
}

export function countryCard(c) {
  return `<div class="card"><h3>${link(c)}</h3><p class="muted">${esc(c.capital)} · ${esc(c.continent)}</p>
  <p>Population <b>${fmtPop(c.pop)}</b> · GDP <b>${fmtGdp(c.gdp)}</b><br>GDP per person <b>${fmtMoney(c.gdpPc)}</b> · Life <b>${c.life} yrs</b></p>
  <p><a class="btn ghost" href="#/country/${c.code}">Full profile →</a></p></div>`;
}

function tableRows(list, sortKey, sortDir, showStar = true) {
  return list.map((c, i) => `<tr>
    ${showStar ? `<td><button class="star ${favs().includes(c.code) ? 'on' : ''}" data-star="${c.code}" title="Star this country">★</button></td>` : ''}
    <td>${i + 1}</td><td>${link(c)}</td><td>${esc(c.continent)}</td>
    <td>${fmtPop(c.pop)}</td><td>${fmtNum(c.area)}</td><td>${fmtGdp(c.gdp)}</td>
    <td>${fmtMoney(c.gdpPc)}</td><td>${c.life}</td><td>${c.age}</td><td>${fmtNum(density(c))}</td>
    <td><button class="btn ghost" data-compare="${c.code}">${cmp().includes(c.code) ? '✓ Compared' : '+ Compare'}</button></td>
  </tr>`).join('');
}

export function countriesView(state) {
  const q = (state.q || '').toLowerCase();
  let list = COUNTRIES.filter((c) => (!state.continent || state.continent === 'All' || c.continent === state.continent) &&
    (!q || c.name.toLowerCase().includes(q) || c.zh.includes(q) || c.capital.toLowerCase().includes(q)));
  const key = state.sort || 'pop';
  const val = (c) => (key === 'density' ? density(c) : c[key]);
  list = [...list].sort((a, b) => (state.dir === 'asc' ? val(a) - val(b) : val(b) - val(a)));
  const heads = [['pop', 'Population'], ['area', 'Area km²'], ['gdp', 'GDP'], ['gdpPc', 'GDP pp'], ['life', 'Life yrs'], ['age', 'Median age'], ['density', 'Density']];
  return `
  <p class="kicker">All countries</p><h1>Countries · ${COUNTRIES.length}</h1>
  <p class="lede">Search, filter by continent, and sort by any column. Star a country to pin it on the Overview; add up to three to the Compare page.</p>
  <div class="toolbar">
    <input type="search" id="q" placeholder="Search a country, capital or Chinese name…" value="${esc(state.q || '')}">
    <select id="continent">${CONTINENTS.map((r) => `<option ${state.continent === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
    <span class="muted">${list.length} of ${COUNTRIES.length} shown</span>
  </div>
  <div class="toolbar">${CONTINENTS.map((r) => `<button class="chip ${state.continent === r ? 'on' : ''}" data-continent="${r}">${r}</button>`).join('')}</div>
  <div style="overflow-x:auto"><table class="compact"><thead><tr><th>★</th><th>#</th><th>Country 国家</th><th>Continent</th>
  ${heads.map(([k, label]) => `<th><button data-sort="${k}">${label} ${state.sort === k ? (state.dir === 'asc' ? '▲' : '▼') : ''}</button></th>`).join('')}
  <th>Compare</th></tr></thead><tbody>${list.length ? tableRows(list, key, state.dir) : `<tr><td colspan="12" class="empty">No country matches “${esc(state.q || '')}”. Try another spelling.</td></tr>`}</tbody></table></div>
  <p class="muted">Density = population ÷ area. Figures are ${DATA_YEAR} approximations; see <a href="#/about">About</a>.</p>`;
}

export function rankingsView(state) {
  const metric = state.metric || 'pop';
  const METRICS = { pop: ['Largest populations', (v) => fmtPop(v)], gdp: ['Largest economies', (v) => fmtGdp(v)], gdpPc: ['Richest per person', (v) => fmtMoney(v)], life: ['Longest life expectancy', (v) => v.toFixed(1) + ' yrs'], age: ['Oldest populations', (v) => v.toFixed(1) + ' yrs'], area: ['Largest by area', (v) => fmtNum(v) + ' km²'], urban: ['Most urban', (v) => v + '%'] };
  const [title, fmt] = METRICS[metric];
  const top = sortedBy(metric).slice(0, 10);
  const color = metric === 'gdp' ? 'gold' : metric === 'life' ? 'blue' : '';
  return `
  <p class="kicker">Rankings</p><h1>${title}</h1>
  <p class="lede">Who leads, who trails? Pick a measure — the top 10 update at once, with every country's rank.</p>
  <div class="toolbar">${Object.entries(METRICS).map(([k, [t]]) => `<button class="chip ${metric === k ? 'on' : ''}" data-metric="${k}">${t}</button>`).join('')}</div>
  <div class="grid g2">
    <div class="card"><h3>Top 10 — ${title.toLowerCase()}</h3>${barChart(top.map((c) => ({ label: `${rankOf(sortedBy(metric), c.code)}. ${c.name}`, value: c[metric] })), fmt, color)}</div>
    <div class="card"><h3>Full ranking</h3><table><thead><tr><th>#</th><th>Country</th><th>${title}</th></tr></thead><tbody>
    ${sortedBy(metric).map((c, i) => `<tr><td>${i + 1}</td><td>${link(c)}</td><td>${fmt(c[metric])}</td></tr>`).join('')}
    </tbody></table></div>
  </div>`;
}

export function countryView(code) {
  const c = byCode(code);
  if (!c) return `<h1>Country not found</h1><p class="lede">There is no ${esc(code)} in this atlas. <a href="#/countries">Browse all countries →</a></p>`;
  const d = density(c);
  const rows = [
    ['Population', fmtPop(c.pop), `Rank #${rankOf(sortedBy('pop'), c.code)} of ${COUNTRIES.length} — ${(c.pop / COUNTRIES.reduce((s, x) => s + x.pop, 0) * 100).toFixed(1)}% of the countries in this atlas`],
    ['Area', fmtNum(c.area) + ' km²', `Rank #${rankOf(sortedBy('area'), c.code)} — about ${(c.area / 148940000 * 100).toFixed(1)}% of the world's land`],
    ['GDP (nominal)', fmtGdp(c.gdp), `Rank #${rankOf(sortedBy('gdp'), c.code)} of ${COUNTRIES.length}`],
    ['GDP per person', fmtMoney(c.gdpPc), `Rank #${rankOf(sortedBy('gdpPc'), c.code)} of ${COUNTRIES.length}`],
    ['Life expectancy', c.life + ' years', `Rank #${rankOf(sortedBy('life'), c.code)} — world average is about 71 years`],
    ['Median age', c.age + ' years', `Rank #${rankOf(sortedBy('age'), c.code)} — ${c.age >= 40 ? 'an ageing' : c.age <= 25 ? 'a very young' : 'a mid-aged'} population`],
    ['Urban population', c.urban + '%', `${100 - c.urban}% live in rural areas`],
    ['Population density', fmtNum(d) + ' / km²', c.area < 400000 ? 'A compact, densely settled country.' : 'Plenty of room per person.'],
  ];
  const peers = sortedBy('gdpPc').filter((x) => x.code !== c.code).slice(0, 3);
  return `
  <p class="kicker">${esc(c.continent)} · ${DATA_YEAR}</p>
  <div class="country-head"><span class="flag">${c.code}</span><div><h1 style="margin:0">${esc(c.name)} · ${esc(c.zh)}</h1><p class="muted" style="margin:4px 0">Capital ${esc(c.capital)} · <span class="rank-badge">Population rank <b>#${rankOf(sortedBy('pop'), c.code)}</b> · GDP rank <b>#${rankOf(sortedBy('gdp'), c.code)}</b></span></p></div>
  <button class="btn ghost" data-star="${c.code}">${favs().includes(c.code) ? '★ Starred' : '☆ Star this country'}</button>
  <button class="btn" data-compare="${c.code}">${cmp().includes(c.code) ? '✓ In comparison' : '+ Add to compare'}</button></div>
  <div class="grid g4" style="margin-top:18px">
    <div class="card stat"><div class="label">Population</div><div class="value">${fmtPop(c.pop)}</div><div class="sub">${fmtNum(c.pop * 1e6)} people</div></div>
    <div class="card stat"><div class="label">GDP (nominal)</div><div class="value">${fmtGdp(c.gdp)}</div><div class="sub">${fmtMoney(c.gdpPc)} per person</div></div>
    <div class="card stat"><div class="label">Life expectancy</div><div class="value">${c.life} yrs</div><div class="sub">median age ${c.age}</div></div>
    <div class="card stat"><div class="label">Area</div><div class="value">${(c.area / 1e6).toFixed(2)}m km²</div><div class="sub">${fmtNum(d)} people / km²</div></div>
  </div>
  <h2>Key figures · ${DATA_YEAR}</h2>
  <div class="card"><table><thead><tr><th>Measure</th><th>Value</th><th>What it means</th></tr></thead><tbody>
  ${rows.map(([k, v, note]) => `<tr><td>${k}</td><td>${v}</td><td style="text-align:left">${note}</td></tr>`).join('')}
  </tbody></table></div>
  <h2>How ${esc(c.name)} compares</h2>
  <div class="grid g2">
    <div class="card"><h3>GDP per person vs. the richest here</h3>${barChart([{ label: c.name, value: c.gdpPc }, ...peers.map((x) => ({ label: x.name, value: x.gdpPc }))], (v) => fmtMoney(v), 'gold')}</div>
    <div class="card"><h3>Population vs. the biggest here</h3>${barChart([{ label: c.name, value: c.pop }, ...sortedBy('pop').slice(0, 3).filter((x) => x.code !== c.code).map((x) => ({ label: x.name, value: x.pop }))], (v) => fmtPop(v))}</div>
  </div>
  <p style="margin-top:16px"><a href="#/countries">← All countries</a> · <a href="#/compare">Compare ${esc(c.name)} with others →</a></p>`;
}

export function compareView() {
  const list = cmp().map(byCode).filter(Boolean);
  const metrics = [['Population', 'pop', (v) => fmtPop(v)], ['Area', 'area', (v) => fmtNum(v) + ' km²'], ['GDP', 'gdp', (v) => fmtGdp(v)], ['GDP / person', 'gdpPc', (v) => fmtMoney(v)], ['Life expectancy', 'life', (v) => v + ' yrs'], ['Median age', 'age', (v) => v + ' yrs'], ['Urban share', 'urban', (v) => v + '%'], ['Density', null, null]];
  return `
  <p class="kicker">Side by side</p><h1>Compare countries</h1>
  <p class="lede">Add up to three countries from the Countries page (or any country profile) and see them head to head. Your picks are saved in this browser.</p>
  ${list.length === 0 ? `<div class="card empty">Nothing to compare yet. Go to <a href="#/countries">Countries</a> and press “+ Compare” on up to three countries.</div>` : `
  <div class="toolbar">${list.map((c) => `<span class="pill">${esc(c.name)}</span> <button class="btn ghost" data-uncompare="${c.code}">Remove</button>`).join(' ')} <button class="btn danger" data-clear-compare>Clear all</button></div>
  <div class="card" style="overflow-x:auto"><table><thead><tr><th>Measure</th>${list.map((c) => `<th>${link(c)}</th>`).join('')}</tr></thead><tbody>
  ${metrics.map(([label, key]) => `<tr><td>${label}</td>${list.map((c) => {
    const v = key ? c[key] : density(c);
    const best = key ? Math.max(...list.map((x) => x[key])) : Math.max(...list.map((x) => density(x)));
    const fmt = key === 'pop' ? fmtPop : key === 'area' ? (n) => fmtNum(n) + ' km²' : key === 'gdp' ? fmtGdp : key === 'gdpPc' ? fmtMoney : key === 'life' || key === 'age' ? (n) => n + ' yrs' : key === 'urban' ? (n) => n + '%' : (n) => fmtNum(n) + ' /km²';
    return `<td class="compare-cell">${v === best ? '<b>' + fmt(v) + ' ★</b>' : fmt(v)}</td>`;
  }).join('')}</tr>`).join('')}
  <tr><td>Capital</td>${list.map((c) => `<td>${esc(c.capital)}</td>`).join('')}</tr>
  <tr><td>Continent</td>${list.map((c) => `<td>${esc(c.continent)}</td>`).join('')}</tr>
  </tbody></table></div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>Population</h3>${barChart(list.map((c) => ({ label: c.name, value: c.pop })), (v) => fmtPop(v))}</div>
    <div class="card"><h3>GDP per person</h3>${barChart(list.map((c) => ({ label: c.name, value: c.gdpPc })), (v) => fmtMoney(v), 'gold')}</div>
  </div>`}
  <p class="muted">★ marks the highest value in each row. A higher GDP per person or longer life is not automatically “better” — it is one measure among many.</p>`;
}

export function aboutView() {
  return `
  <p class="kicker">About</p><h1>About this atlas</h1>
  <p class="lede">Atlas of Nations is an original statistics site built for make.fun's “Make the best national statistics site” bounty. It covers ${COUNTRIES.length} countries with a ${DATA_YEAR} snapshot, and it runs entirely offline: open <code>app/index.html</code> in any browser and everything works with no network request.</p>
  <h2>What it can do</h2>
  <div class="grid g2">
    <div class="card"><h3>Explore</h3><p>Overview totals, top-10 population and GDP charts, people by continent and longest lives — all on the home page.</p></div>
    <div class="card"><h3>Search &amp; sort</h3><p>Find any country by name, capital or Chinese name, filter by continent, and sort the full table by population, GDP, life expectancy and more.</p></div>
    <div class="card"><h3>Compare</h3><p>Pick up to three countries and compare every measure side by side, with the leader in each row marked.</p></div>
    <div class="card"><h3>Remember</h3><p>Star countries to pin them on the Overview. Stars and comparison picks are saved in your browser only.</p></div>
  </div>
  <h2>Sources &amp; honesty</h2>
  <p>${esc(SOURCES)}</p>
  <div class="note">Figures are rounded approximations of public 2024 estimates, not live data and not official statistics. Populations move every day; GDP is nominal, not PPP, so it says nothing about what money buys locally. Treat this atlas as a starting point for curiosity, and check the UN, World Bank or IMF for the authoritative numbers.</div>
  <h2>How it was built</h2>
  <p class="muted">Static HTML, CSS and JavaScript under <code>app/</code> — no build step, no libraries, no external requests. Charts are plain CSS bars drawn from the same data file the tables read. The entry program <code>main.ts</code> (Node 22) copies <code>app/</code> and <code>screenshots/</code> and writes <code>dossier.json</code> with the kit's vendored <code>vendor/makefun-frontend.ts</code>, unchanged.</p>`;
}
