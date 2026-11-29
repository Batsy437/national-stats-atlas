// Charts — pure CSS bars, no libraries, no network.
export function barChart(rows, format, color = '') {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return rows
    .map(
      (r) => `<div class="bar-row"><span class="nm">${r.label}</span>` +
        `<span class="bar-track"><span class="bar-fill ${color}" style="display:block;width:${Math.max(2, (r.value / max) * 100).toFixed(1)}%"></span></span>` +
        `<span class="vl">${format(r.value)}</span></div>`
    )
    .join('');
}
