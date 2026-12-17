/* calc.js – Formel-Rechner: alle Felder ausfüllen außer einem, das wird berechnet. */
(function (g) {
  'use strict';
  const EL = g.EL;

  function plain(x) { return String(+x.toPrecision(5)).replace('.', ','); }
  function bestPrefix(x) {
    const a = Math.abs(x); let p = EL.prefixes[4];
    if (a === 0 || !isFinite(a)) return p;
    for (const q of EL.prefixes) if (a >= q[1] * 0.9995) p = q;
    return p;
  }

  EL.calcWidget = function (f) {
    const wrap = EL.el('div');
    const grid = EL.el('div', { class: 'calc' });
    const out = EL.el('div', { class: 'calcout', 'aria-live': 'polite' });
    const F = {}; let resKey = null;

    f.vars.forEach(v => {
      const inp = EL.el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': v.name + ' in ' + v.unit });
      let sel = null;
      if (!v.noPrefix) {
        sel = EL.el('select', { 'aria-label': 'Vorsatz für ' + v.name });
        EL.prefixes.forEach(p => sel.append(EL.el('option', { value: p[1], text: (p[0] || '–') + (v.unit ? '' : '') })));
        sel.value = '1';
      }
      const cell = EL.el('div', { class: 'row' }, sel, EL.el('span', { class: 'un', text: v.unit }));
      cell.style.gap = '6px';
      grid.append(EL.el('label', { class: 'vn', html: EL.tex(v.tex) + '<br><small>' + EL.esc(v.name) + '</small>' }), inp, cell);
      F[v.k] = { v, inp, sel };
      inp.addEventListener('input', () => { if (resKey === v.k) { resKey = null; inp.classList.remove('res'); } update(); });
      if (sel) sel.addEventListener('change', update);
    });

    function factor(o) { return o.sel ? Number(o.sel.value) : 1; }
    function setOut(msg, cls) { out.className = 'calcout' + (cls ? ' ' + cls : ''); out.innerHTML = msg; }

    function update() {
      const vals = {}; const empty = []; let wrong = null;
      f.vars.forEach(v => {
        const o = F[v.k]; const raw = o.inp.value.trim();
        if (raw === '' || resKey === v.k) empty.push(v);
        else { const x = EL.parse(raw); if (isNaN(x)) wrong = v; else vals[v.k] = x * factor(o); }
      });
      if (resKey) { const r = F[resKey]; if (!empty.includes(r.v)) { resKey = null; r.inp.classList.remove('res'); } }
      if (wrong) return setOut('„' + EL.esc(F[wrong.k].inp.value) + '“ ist keine Zahl. Schreibe z. B. 12,5 oder 0,02.', 'err');
      if (empty.length === 0) return setOut('Alle Felder sind gefüllt. Lösche das Feld, das berechnet werden soll.');
      if (empty.length > 1) return setOut('Fülle alle Felder aus bis auf eines – das wird berechnet.');
      const t = empty[0];
      if (!f.fn[t.k]) {
        if (resKey) { F[resKey].inp.value = ''; F[resKey].inp.classList.remove('res'); resKey = null; }
        return setOut('Diese Größe lässt sich hier nicht berechnen. Lösche eine andere.');
      }
      let r;
      try { r = f.fn[t.k](vals); } catch (e) { r = NaN; }
      const o = F[t.k];
      if (!isFinite(r)) { o.inp.value = ''; return setOut('Mit diesen Werten gibt es kein Ergebnis (Teilen durch null oder Wert außerhalb des Bereichs).', 'err'); }
      let shown = r, pre = null;
      if (o.sel) { pre = bestPrefix(r); shown = r / pre[1]; o.sel.value = String(pre[1]); }
      resKey = t.k; o.inp.value = plain(shown); o.inp.classList.add('res');
      const txt = o.sel ? EL.eng(r, t.unit) : EL.num(r) + ' ' + EL.esc(t.unit);
      setOut('<div class="tex-display">' + EL.tex(f.eq[t.k]) + '</div><div><b>' + EL.tex(t.tex) + ' = ' + txt + '</b></div>');
    }

    const reset = EL.el('button', { class: 'btn sec sm', type: 'button', text: 'Felder leeren', onclick: () => {
      f.vars.forEach(v => { F[v.k].inp.value = ''; F[v.k].inp.classList.remove('res'); if (F[v.k].sel) F[v.k].sel.value = '1'; });
      resKey = null; setOut('Fülle alle Felder aus bis auf eines – das wird berechnet.');
    } });
    setOut('Fülle alle Felder aus bis auf eines – das wird berechnet.');
    wrap.append(grid, out, reset);
    return wrap;
  };
})(typeof window !== 'undefined' ? window : globalThis);
