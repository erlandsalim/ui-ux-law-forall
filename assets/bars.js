// Horizontal bar chart, shared by the simple demos.
// rows: [{ label, value, color, text, dots: [numbers] }]
// opts: { max, step, fmt, axis }
window.renderBars = function (box, rows, opts) {
  const W = Math.max(300, Math.round(box.clientWidth || 640)), L = W < 500 ? 104 : 160, R = 64, row = 52, T = 8;
  const H = T + row * rows.length + 40, fmt = opts.fmt || (v => v);
  const max = opts.max, step = opts.step;
  const x = v => L + Math.min(v, max) / max * (W - L - R);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.axis}">`;
  for (let v = 0; v <= max + 1e-9; v += step) s += `<line class="ax" x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${T + row * rows.length}"/><text x="${x(v)}" y="${T + row * rows.length + 18}" text-anchor="middle">${fmt(v)}</text>`;
  s += `<text x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">${opts.axis}</text>`;
  rows.forEach((r, i) => {
    const cy = T + row * i + row / 2;
    s += `<text x="${L - 10}" y="${cy + 4}" text-anchor="end" style="fill:var(--ink)">${r.label}</text>`;
    s += `<rect x="${L}" y="${cy - 14}" width="${Math.max(2, x(r.value) - L)}" height="28" rx="4" fill="${r.color}" opacity=".85"><title>${r.text}</title></rect>`;
    (r.dots || []).forEach(d => { s += `<circle r="5" cx="${x(d)}" cy="${cy}" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>`; });
    s += `<text x="${Math.max(x(r.value), ...(r.dots || []).map(x)) + 10}" y="${cy + 4}" style="fill:var(--ink)">${r.text}</text>`;
  });
  box.innerHTML = s + '</svg>';
};
