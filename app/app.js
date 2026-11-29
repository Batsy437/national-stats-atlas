// Atlas of Nations — router + interactions. Hash routes, no network.
import { homeView, countriesView, rankingsView, countryView, compareView, aboutView } from './views.js';

const app = document.getElementById('app');
let state = { q: '', continent: 'All', sort: 'pop', dir: 'desc', metric: 'pop' };

function render() {
  const hash = location.hash || '#/';
  const parts = hash.slice(2).split('/');
  let html = '';
  let nav = 'home';
  if (parts[0] === '' || parts[0] === undefined) { html = homeView(); }
  else if (parts[0] === 'countries') { html = countriesView(state); nav = 'countries'; }
  else if (parts[0] === 'rankings') { html = rankingsView(state); nav = 'rankings'; }
  else if (parts[0] === 'country' && parts[1]) { html = countryView(parts[1].toUpperCase()); nav = 'countries'; }
  else if (parts[0] === 'compare') { html = compareView(); nav = 'compare'; }
  else if (parts[0] === 'about') { html = aboutView(); nav = 'about'; }
  else { html = `<h1>Page not found</h1><p class="lede">That page is not in this atlas. <a href="#/">Back to the Overview →</a></p>`; }
  app.innerHTML = html;
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === nav));
  window.scrollTo(0, 0);
  bind();
}

function getFavs() { try { return JSON.parse(localStorage.getItem('atlas-favs') || '[]'); } catch { return []; } }
function getCmp() { try { return JSON.parse(localStorage.getItem('atlas-compare') || '[]'); } catch { return []; } }

function bind() {
  const q = document.getElementById('q');
  if (q) q.addEventListener('input', () => { state.q = q.value; const pos = q.selectionStart; render(); const nq = document.getElementById('q'); if (nq) { nq.focus(); nq.setSelectionRange(pos, pos); } });
  const cont = document.getElementById('continent');
  if (cont) cont.addEventListener('change', () => { state.continent = cont.value; render(); });
  document.querySelectorAll('[data-continent]').forEach((b) => b.addEventListener('click', () => { state.continent = b.dataset.continent; render(); }));
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    if (state.sort === b.dataset.sort) state.dir = state.dir === 'asc' ? 'desc' : 'asc';
    else { state.sort = b.dataset.sort; state.dir = 'desc'; }
    render();
  }));
  document.querySelectorAll('[data-metric]').forEach((b) => b.addEventListener('click', () => { state.metric = b.dataset.metric; render(); }));
  document.querySelectorAll('[data-star]').forEach((b) => b.addEventListener('click', () => {
    const f = getFavs(); const i = f.indexOf(b.dataset.star);
    if (i >= 0) f.splice(i, 1); else f.push(b.dataset.star);
    localStorage.setItem('atlas-favs', JSON.stringify(f)); render();
  }));
  document.querySelectorAll('[data-compare]').forEach((b) => b.addEventListener('click', () => {
    const c = getCmp(); const code = b.dataset.compare; const i = c.indexOf(code);
    if (i >= 0) c.splice(i, 1);
    else if (c.length < 3) c.push(code);
    else { alert('Compare holds up to 3 countries — remove one first.'); return; }
    localStorage.setItem('atlas-compare', JSON.stringify(c)); render();
  }));
  document.querySelectorAll('[data-uncompare]').forEach((b) => b.addEventListener('click', () => {
    localStorage.setItem('atlas-compare', JSON.stringify(getCmp().filter((x) => x !== b.dataset.uncompare))); render();
  }));
  const clear = document.querySelector('[data-clear-compare]');
  if (clear) clear.addEventListener('click', () => { localStorage.removeItem('atlas-compare'); render(); });
}

window.addEventListener('hashchange', render);
render();
