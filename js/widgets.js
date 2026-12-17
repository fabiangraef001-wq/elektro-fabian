/* widgets.js – Interaktive Simulationen und Rechner */
(function (g) {
  'use strict';
  const EL = g.EL, W = EL.widgets, el = EL.el, n = EL.num, eng = EL.eng, esc = EL.esc;
  const PI = Math.PI;

  /* ---------- Bausteine ---------- */
  function shell(root, title) { root.innerHTML = '<div class="wtitle"><span>' + esc(title) + '</span></div><div class="wbody"></div>'; return root.querySelector('.wbody'); }
  function slider(parent, o, cb) {
    const id = 's' + Math.random().toString(36).slice(2, 9);
    const wrap = el('div', { class: 'ctl' }), lab = el('label', { for: id, text: o.label }), out = el('output', { for: id });
    const inp = el('input', { type: 'range', id, min: o.log ? 0 : o.min, max: o.log ? 1000 : o.max, step: o.log ? 1 : (o.step || 1) });
    const toVal = p => o.log ? o.min * Math.pow(o.max / o.min, p / 1000) : +p;
    const toPos = v => o.log ? Math.round(1000 * Math.log(v / o.min) / Math.log(o.max / o.min)) : v;
    const get = () => { const v = toVal(+inp.value); return o.round ? +v.toPrecision(o.round) : v; };
    const upd = () => { out.innerHTML = (o.fmt ? o.fmt(get()) : n(get())) + (o.unit ? ' ' + o.unit : ''); };
    inp.value = toPos(o.value); upd();
    inp.addEventListener('input', () => { upd(); if (cb) cb(get()); });
    wrap.append(lab, out, inp); parent.append(wrap);
    return { get, set(v) { inp.value = toPos(v); upd(); }, input: inp };
  }
  function select(parent, label, opts, val, cb) {
    const id = 'x' + Math.random().toString(36).slice(2, 9);
    const wrap = el('div', { class: 'ctl' }), sel = el('select', { id });
    opts.forEach(o => sel.append(el('option', { value: o[0], text: o[1] })));
    sel.value = val; sel.addEventListener('change', () => cb && cb(sel.value));
    wrap.append(el('label', { for: id, text: label }), el('span'), sel); parent.append(wrap); sel.style.gridColumn = '1/-1';
    return sel;
  }
  const kv = (l, v) => '<div class="kv"><span>' + l + '</span><b>' + v + '</b></div>';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const logAxis = (v, a, b, p0, p1) => p0 + (Math.log10(v) - Math.log10(a)) / (Math.log10(b) - Math.log10(a)) * (p1 - p0);

  /* ---------- Ohmsches Gesetz ---------- */
  W.ohm = function (root) {
    const b = shell(root, 'Ohmsches Gesetz zum Anfassen');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div><svg class="wsvg" viewBox="0 0 300 190" role="img" aria-label="Stromkreis mit Batterie und Widerstand"><path class="ln thick" d="M60 30 H240 V70 M240 130 V160 H60 V104 M60 86 V30"/><path class="ln thick" d="M48 86 H72 M54 104 H66"/>' +
      '<rect class="ln" id="oh-r" x="222" y="70" width="36" height="60" rx="4" style="fill:var(--warn-bg)"/><path class="ln ln-b flow" id="oh-f" d="M60 30 H240 V160 H60" style="--dur:1s"/>' +
      '<text class="tb" x="38" y="98" text-anchor="end">U</text><text class="tb" x="270" y="104">R</text><text class="ts" x="150" y="20" text-anchor="middle">Strom fließt von + nach −</text></svg><div class="wout"></div></div></div>';
    const ctrl = b.querySelector('.ctrl'), out = b.querySelector('.wout');
    function upd() {
      const U = su.get(), R = sr.get(), I = U / R, P = U * I;
      out.innerHTML = kv('Stromstärke I', eng(I, 'A')) + kv('Leistung P', eng(P, 'W')) + '<div class="kv" style="grid-column:1/-1"><span>Rechnung</span><b>' + EL.tex('I = \\frac{U}{R} = \\frac{' + n(U).replace(/<[^>]+>/g, '') + '\\,\\text{V}}{' + n(R).replace(/<[^>]+>/g, '') + '\\,\\Omega} = ' + n(I).replace(/<[^>]+>/g, '').replace(',', '{,}') + '\\,\\text{A}') + '</b></div>';
      b.querySelector('#oh-f').style.setProperty('--dur', clamp(0.15 / Math.max(I, 1e-3), 0.12, 3).toFixed(2) + 's');
      b.querySelector('#oh-r').style.fill = 'rgba(224,70,40,' + clamp(P / 25, 0.08, 0.95).toFixed(2) + ')';
    }
    const su = slider(ctrl, { label: 'Spannung U', min: 1, max: 48, step: 0.5, value: 12, unit: 'V' }, upd);
    const sr = slider(ctrl, { label: 'Widerstand R', min: 10, max: 1000, log: 1, value: 100, round: 3, unit: 'Ω' }, upd);
    ctrl.append(el('p', { class: 'small', html: 'Zieh an den Reglern: <b>mehr Spannung = mehr Strom</b>, <b>mehr Widerstand = weniger Strom</b>. Je schneller die Striche laufen, desto größer der Strom. Die Farbe des Widerstands zeigt die Leistung (Wärme).' }));
    upd();
  };

  /* ---------- Reihen- und Parallelschaltung ---------- */
  W.netzwerk = function (root) {
    const b = shell(root, 'Reihen- und Parallelschaltung berechnen');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'); let mode = 'r';
    const sel = select(ctrl, 'Schaltung', [['r', 'Reihenschaltung'], ['p', 'Parallelschaltung']], 'r', v => { mode = v; upd(); });
    const su = slider(ctrl, { label: 'Spannung U', min: 1, max: 48, step: 0.5, value: 24, unit: 'V' }, () => upd());
    const R = [100, 220, 470].map((v, i) => slider(ctrl, { label: 'Widerstand R' + (i + 1), min: 10, max: 10000, log: 1, value: v, round: 3, unit: 'Ω' }, () => upd()));
    function upd() {
      const U = su.get(), r = R.map(s => s.get()); let Rg, I, rows;
      if (mode === 'r') { Rg = r.reduce((a, c) => a + c, 0); I = U / Rg; rows = r.map(x => ({ R: x, U: I * x, I })); }
      else { Rg = 1 / r.reduce((a, c) => a + 1 / c, 0); rows = r.map(x => ({ R: x, U, I: U / x })); I = rows.reduce((a, c) => a + c.I, 0); }
      const mx = k => Math.max.apply(null, rows.map(o => o[k]));
      let h = '<div class="wout">' + kv('R gesamt', eng(Rg, 'Ω')) + kv('Gesamtstrom', eng(I, 'A')) + kv('Gesamtleistung', eng(U * I, 'W')) + '</div><table><thead><tr><th></th><th>R</th><th>Spannung</th><th>Strom</th></tr></thead><tbody>';
      rows.forEach((o, i) => { h += '<tr><td>R' + (i + 1) + '</td><td>' + eng(o.R, 'Ω') + '</td><td>' + eng(o.U, 'V') + '<div class="progress"><i style="width:' + (100 * o.U / mx('U')).toFixed(0) + '%"></i></div></td><td>' + eng(o.I, 'A') + '<div class="progress"><i style="width:' + (100 * o.I / mx('I')).toFixed(0) + '%"></i></div></td></tr>'; });
      h += '</tbody></table><p class="small">' + (mode === 'r' ? 'Reihe: überall derselbe Strom. Die Spannung teilt sich im Verhältnis der Widerstände auf. Der größte Widerstand bekommt die größte Teilspannung.' : 'Parallel: überall dieselbe Spannung. Der Strom teilt sich auf. Durch den kleinsten Widerstand fließt der größte Strom.') + '</p>';
      res.innerHTML = h;
    }
    void sel; upd();
  };

  /* ---------- Wechselstrom: Sinus, Phasenverschiebung, Leistung ---------- */
  W.wechsel = function (root) {
    const b = shell(root, 'Wechselstrom: Spannung, Strom und Leistung');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div><svg class="wsvg" viewBox="0 0 560 230" role="img" aria-label="Sinuskurven von Spannung, Strom und Leistung"></svg><p class="small">Blau: Spannung u. Braun: Strom i. Grau: Augenblicksleistung p = u · i. Wo p unter der Linie liegt, fließt Energie zur Quelle zurück (Blindleistung).</p>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'), svg = b.querySelector('svg'); let kind = 'i';
    const su = slider(ctrl, { label: 'Spannung U (Effektivwert)', min: 12, max: 400, value: 230, unit: 'V' }, () => upd());
    const sf = slider(ctrl, { label: 'Frequenz f', min: 10, max: 100, value: 50, unit: 'Hz' }, () => upd());
    const si = slider(ctrl, { label: 'Strom I (Effektivwert)', min: 1, max: 32, step: 0.5, value: 10, unit: 'A' }, () => upd());
    select(ctrl, 'Last', [['o', 'ohmsch (Heizung, Glühlampe)'], ['i', 'induktiv (Motor, Spule)'], ['c', 'kapazitiv (Kondensator)']], 'i', v => { kind = v; upd(); });
    const sp = slider(ctrl, { label: 'Phasenwinkel φ', min: 0, max: 90, value: 40, unit: '°' }, () => upd());
    function upd() {
      const U = su.get(), f = sf.get(), I = si.get(), phiD = kind === 'o' ? 0 : sp.get(), phi = phiD * PI / 180, sg = kind === 'c' ? -1 : 1;
      const S = U * I, P = S * Math.cos(phi), Q = S * Math.sin(phi) * sg;
      res.innerHTML = '<div class="wout">' + kv('Scheitelwert û', eng(Math.SQRT2 * U, 'V')) + kv('Periodendauer T', eng(1 / f, 's')) + kv('Wirkleistung P', eng(P, 'W')) + kv('Blindleistung Q', eng(Q, 'var')) + kv('Scheinleistung S', eng(S, 'VA')) + kv('cos φ', n(Math.cos(phi))) + '</div><p class="small">' +
        (kind === 'o' ? 'Ohmsche Last: Strom und Spannung sind in Phase (φ = 0°).' : kind === 'i' ? 'Induktiv: der Strom kommt <b>später</b> als die Spannung (Spannung eilt vor).' : 'Kapazitiv: der Strom kommt <b>früher</b> als die Spannung (Strom eilt vor).') + '</p>';
      const x0 = 20, Wd = 520, y0 = 115, N = 240; let pu = '', pi = '', pp = '', area = '';
      for (let k = 0; k <= N; k++) {
        const a = 4 * PI * k / N, x = (x0 + Wd * k / N).toFixed(1);
        pu += (k ? ' L' : 'M') + x + ' ' + (y0 - 80 * Math.sin(a)).toFixed(1);
        pi += (k ? ' L' : 'M') + x + ' ' + (y0 - 60 * Math.sin(a - sg * phi)).toFixed(1);
        const p = Math.sin(a) * Math.sin(a - sg * phi) * 1.0; pp += (k ? ' L' : 'M') + x + ' ' + (y0 - 45 * p / 1.0).toFixed(1);
        area += (k ? ' L' : 'M') + x + ' ' + (y0 - 45 * p).toFixed(1);
      }
      svg.innerHTML = '<path class="ln thin" d="M' + x0 + ' ' + y0 + ' H' + (x0 + Wd) + '"/><path d="' + area + ' L' + (x0 + Wd) + ' ' + y0 + ' L' + x0 + ' ' + y0 + ' Z" fill="var(--line2)" opacity=".55"/><path class="ln dash thin" d="' + pp + '"/>' +
        '<path class="ln thick ln-b" d="' + pu + '"/><path class="ln thick c-l1" d="' + pi + '"/><text class="ts" x="' + (x0 + Wd) + '" y="' + (y0 - 6) + '" text-anchor="end">Zeit →</text>' +
        '<text class="ts" x="24" y="222">grau: p(t). Mittelwert von p = Wirkleistung P (Fläche über der Linie minus Fläche darunter)</text>';
    }
    upd();
  };

  /* ---------- Leitungsschutzschalter ---------- */
  W.ls = function (root) {
    const b = shell(root, 'Leitungsschutzschalter: wann löst er aus?');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div><svg class="wsvg" viewBox="0 0 560 300" role="img" aria-label="Auslösekennlinie eines Leitungsschutzschalters"></svg><p class="small">Schematische Darstellung nach den Prüfpunkten der Norm (DIN EN 60898-1). Echte Kennlinien findest du im Datenblatt des Herstellers. Der blaue Bereich zeigt, wo der LS auslösen kann.</p>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'), svg = b.querySelector('svg');
    const MAG = { B: [3, 5], C: [5, 10], D: [10, 20] }; let ch = 'B', In = 16;
    select(ctrl, 'Charakteristik', [['B', 'B (3 bis 5 × In)'], ['C', 'C (5 bis 10 × In)'], ['D', 'D (10 bis 20 × In)']], 'B', v => { ch = v; upd(); });
    select(ctrl, 'Nennstrom In', [6, 10, 13, 16, 20, 25, 32, 40].map(x => [x, x + ' A']), '16', v => { In = +v; upd(); });
    const sm = slider(ctrl, { label: 'Fehlerstrom als Vielfaches von In', min: 0.8, max: 50, log: 1, value: 2, round: 3, fmt: v => '× ' + n(v) }, () => upd());
    function upd() {
      const m = sm.get(), [a, bb] = MAG[ch]; let cls, txt;
      if (m < 1.13) { cls = 'ok'; txt = 'Löst nicht aus. Dauerbetrieb ist möglich (unter dem konventionellen Nichtauslösestrom 1,13 · In).'; }
      else if (m < 1.45) { cls = 'warn'; txt = 'Grauzone: Der LS darf innerhalb einer Stunde auslösen, muss aber nicht. Das Bimetall erwärmt sich langsam.'; }
      else if (m < a) { cls = 'warn'; txt = 'Thermische Auslösung (Bimetall, Überlastschutz): Je größer der Strom, desto schneller. Von knapp einer Stunde bei 1,45 · In bis wenige Sekunden.'; }
      else if (m < bb) { cls = 'warn'; txt = 'Unsicherer Bereich: Der LS kann magnetisch in unter 0,1 s auslösen oder noch thermisch auslösen.'; }
      else { cls = 'bad'; txt = 'Magnetische Schnellauslösung (Kurzschlussschutz): Der LS schaltet in unter 0,1 s ab, meist in wenigen Millisekunden.'; }
      res.innerHTML = '<div class="status ' + cls + '">' + txt + '</div><div class="wout">' + kv('Strom', eng(m * In, 'A')) + kv('sicher magnetisch ab', eng(bb * In, 'A')) + kv('Z_s höchstens (230 V)', eng(230 / (bb * In), 'Ω')) + '</div>';
      const X0 = 50, X1 = 540, Y0 = 20, Y1 = 260, T0 = 0.005, T1 = 10000;
      const px = v => logAxis(v, 1, 50, X0, X1), py = t => logAxis(t, T0, T1, Y1, Y0);
      const poly = [[1.13, 3600], [2.55, 1], [a, 0.1], [a, T0], [50, T0], [50, 0.1], [bb, 0.1], [2.55, 60], [1.45, 3600]];
      let s = '';
      [0.01, 0.1, 1, 10, 100, 1000, 10000].forEach(t => { s += '<path class="ln thin" style="stroke:var(--line)" d="M' + X0 + ' ' + py(t).toFixed(1) + ' H' + X1 + '"/><text class="ts" x="' + (X0 - 6) + '" y="' + (py(t) + 4).toFixed(1) + '" text-anchor="end">' + (t >= 1000 ? (t / 1000) + ' ks' : t >= 1 ? t + ' s' : String(t).replace('.', ',') + ' s') + '</text>'; });
      [1, 2, 3, 5, 10, 20, 50].forEach(v => { s += '<path class="ln thin" style="stroke:var(--line)" d="M' + px(v).toFixed(1) + ' ' + Y0 + ' V' + Y1 + '"/><text class="ts" x="' + px(v).toFixed(1) + '" y="' + (Y1 + 16) + '" text-anchor="middle">' + v + '×</text>'; });
      s += '<path d="M' + poly.map(p => px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join(' L') + ' Z" fill="var(--blue)" fill-opacity=".25" stroke="var(--blue)" stroke-width="2"/>';
      s += '<path class="ln c-red" stroke-width="2.5" d="M' + px(m).toFixed(1) + ' ' + Y0 + ' V' + Y1 + '"/><text class="tb" x="' + (X0 + 8) + '" y="' + (Y0 + 14) + '">Charakteristik ' + ch + '</text><text class="ts" x="' + ((X0 + X1) / 2) + '" y="' + (Y1 + 34) + '" text-anchor="middle">Vielfaches des Nennstroms (Strom / In)</text>';
      s += '<text class="ts" x="14" y="' + ((Y0 + Y1) / 2) + '" transform="rotate(-90 14 ' + ((Y0 + Y1) / 2) + ')" text-anchor="middle">Auslösezeit</text><text class="ts" x="' + (px(1.8)).toFixed(1) + '" y="' + (py(300)).toFixed(1) + '" text-anchor="middle">thermisch</text><text class="ts" x="' + px(Math.max(bb * 1.3, 2)).toFixed(1) + '" y="' + py(0.02).toFixed(1) + '">magnetisch</text>';
      svg.innerHTML = s;
    }
    upd();
  };

  /* ---------- RCD ---------- */
  W.rcd = function (root) {
    const b = shell(root, 'RCD (FI): wann löst er aus?');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div><svg class="wsvg" viewBox="0 0 560 230" id="rcdsvg" role="img" aria-label="RCD mit Summenstromwandler"></svg>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'), svg = b.querySelector('svg');
    let idn = 30, type = 'A', form = 'ac', tripped = false, tested = false;
    select(ctrl, 'Bemessungsdifferenzstrom IΔn', [[10, '10 mA'], [30, '30 mA (Personenschutz)'], [100, '100 mA'], [300, '300 mA (Brandschutz)']], '30', v => { idn = +v; tripped = false; upd(); });
    select(ctrl, 'RCD-Typ', [['AC', 'Typ AC'], ['A', 'Typ A'], ['F', 'Typ F'], ['B', 'Typ B']], 'A', v => { type = v; tripped = false; upd(); });
    select(ctrl, 'Form des Fehlerstroms', [['ac', 'sinusförmig (z. B. Heizgerät)'], ['pdc', 'pulsierender Gleichstrom (z. B. Netzteil mit Diode)'], ['mix', 'Mischfrequenz (Frequenzumrichter, einphasig)'], ['dc', 'glatter Gleichstrom (z. B. PV-Wechselrichter, Ladegerät)']], 'ac', v => { form = v; tripped = false; upd(); });
    const sl = slider(ctrl, { label: 'Laststrom I_L', min: 0.5, max: 16, step: 0.5, value: 8, unit: 'A' }, () => upd());
    const sf = slider(ctrl, { label: 'Fehlerstrom I_F (gegen Erde)', min: 1, max: 600, log: 1, value: 8, round: 3, unit: 'mA' }, () => { tripped = false; upd(); });
    const row = el('div', { class: 'row' }); ctrl.append(row);
    row.append(el('button', { class: 'btn sm', type: 'button', text: 'Prüftaste T', onclick: () => { tested = true; tripped = true; upd(); tested = false; } }), el('button', { class: 'btn sm sec', type: 'button', text: 'Wieder einschalten', onclick: () => { tripped = false; upd(); } }));
    const DET = { AC: ['ac'], A: ['ac', 'pdc'], F: ['ac', 'pdc', 'mix'], B: ['ac', 'pdc', 'mix', 'dc'] };
    function upd() {
      const IL = sl.get(), IF = sf.get(), detect = DET[type].includes(form), eff = detect ? IF : 0;
      let cls, txt;
      if (!tripped && eff >= idn) tripped = true;
      if (tested) { cls = 'ok'; txt = 'Prüftaste gedrückt: Ein Widerstand leitet einen Prüfstrom am Wandler vorbei. Der RCD muss auslösen. Das solltest du regelmäßig testen.'; }
      else if (!detect && IF >= idn) { cls = 'bad'; txt = 'GEFAHR: Dieser RCD-Typ erkennt diese Fehlerstromform nicht. Er löst NICHT aus, obwohl ' + n(IF) + ' mA fließen. Hier ist ein anderer Typ nötig.'; }
      else if (tripped) { cls = 'ok'; txt = 'Ausgelöst. Der RCD hat beide Pole (L und N) abgeschaltet, weil der Differenzstrom ' + n(IF) + ' mA ≥ ' + idn + ' mA war.'; }
      else if (eff >= idn / 2) { cls = 'warn'; txt = 'Grauzone: zwischen 50 % und 100 % von IΔn darf der RCD auslösen, muss aber nicht.'; }
      else { cls = 'ok'; txt = 'Bleibt eingeschaltet. Unter 50 % von IΔn (' + idn / 2 + ' mA) darf er nicht auslösen (kein unnötiges Abschalten).'; }
      const on = !tripped, il = IL, inn = Math.max(0, IL - IF / 1000);
      res.innerHTML = '<div class="status ' + cls + '">' + txt + '</div><div class="wout">' + kv('I_L (hin)', n(il) + ' A') + kv('I_N (zurück)', n(inn) + ' A') + kv('Differenz', n(IF) + ' mA') + '</div><p class="small">Löst bei IΔn innerhalb von 300 ms aus, bei 5 · IΔn innerhalb von 40 ms.</p>';
      const lc = on ? '' : ' style="opacity:.35"';
      svg.innerHTML = '<g' + lc + '><path class="ln thick c-l1" d="M10 70 H110 M146 70 H540"/><path class="ln thick c-n" d="M10 130 H110 M146 130 H540"/></g>' +
        '<text class="tb" x="10" y="60">L</text><text class="tb" x="10" y="120">N</text>' +
        (on ? '<path class="ln thick" d="M110 70 L146 70 M110 130 L146 130"/>' : '<path class="ln thick" d="M110 70 L140 54 M110 130 L140 114"/>') + '<circle class="fill-i" cx="110" cy="70" r="4"/><circle class="fill-i" cx="146" cy="70" r="4"/><circle class="fill-i" cx="110" cy="130" r="4"/><circle class="fill-i" cx="146" cy="130" r="4"/>' +
        '<ellipse class="ln fill-g" cx="300" cy="100" rx="34" ry="58"/><ellipse class="ln fill-s" cx="300" cy="100" rx="19" ry="40"/>' +
        (on ? '<path class="ln thick c-l1" d="M265 70 H335"/><path class="ln thick c-n" d="M265 130 H335"/>' : '') +
        '<text class="ts" x="300" y="32" text-anchor="middle">Summenstromwandler</text><text class="ts" x="200" y="58" text-anchor="middle">I_L →</text><text class="ts" x="200" y="150" text-anchor="middle">← I_N</text>' +
        '<rect class="ln fill-b" x="430" y="60" width="90" height="80" rx="6"/><text class="tb" x="475" y="104" text-anchor="middle">Verbraucher</text>' +
        (IF > 0.5 ? '<path class="ln c-red thick dash ' + (on ? 'flow' : '') + '" d="M475 140 V200"/><text class="tb" x="485" y="180" fill="var(--bad)">I_F ' + n(IF) + ' mA</text>' : '') +
        '<circle cx="520" cy="200" r="12" fill="' + (on ? 'var(--ok)' : 'var(--bad)') + '"/><text class="tb" x="505" y="205" text-anchor="end">' + (on ? 'EIN' : 'AUS') + '</text>' +
        '<text class="ts" x="20" y="200">Differenz = Summe aller Ströme im Wandler = Fehlerstrom nach Erde</text>';
    }
    upd();
  };

  /* ---------- Sternpunktverschiebung ---------- */
  W.sternpunkt = function (root) {
    const b = shell(root, 'Sternpunktverschiebung bei Nullleiterbruch');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'); let withN = false;
    const pre = el('div', { class: 'row' });
    const S = [1000, 1000, 1000].map((v, i) => slider(ctrl, { label: 'Last an L' + (i + 1) + ' (bei 230 V)', min: 40, max: 4000, log: 1, value: v, round: 3, unit: 'W' }, () => upd()));
    const cb = el('label', { html: '<input type="checkbox" id="spn"> Neutralleiter N angeschlossen' }); ctrl.append(cb, pre);
    cb.querySelector('input').addEventListener('change', e => { withN = e.target.checked; upd(); });
    const preset = (t, v) => pre.append(el('button', { class: 'btn sm sec', type: 'button', text: t, onclick: () => { v.forEach((x, i) => S[i].set(x)); upd(); } }));
    preset('gleiche Lasten', [1000, 1000, 1000]); preset('Lampe 60 W gegen Heizer', [60, 2000, 2000]); preset('Extrem', [40, 3000, 3000]);
    function upd() {
      const Pw = S.map(s => s.get()), ang = [90, -30, 210].map(a => a * PI / 180), V = ang.map(a => [230 * Math.cos(a), 230 * Math.sin(a)]);
      const Y = Pw.map(p => p / (230 * 230)); let nx = 0, ny = 0;
      if (!withN) { const sy = Y[0] + Y[1] + Y[2]; nx = (Y[0] * V[0][0] + Y[1] * V[1][0] + Y[2] * V[2][0]) / sy; ny = (Y[0] * V[0][1] + Y[1] * V[1][1] + Y[2] * V[2][1]) / sy; }
      const Ul = V.map(v => Math.hypot(v[0] - nx, v[1] - ny)), shift = Math.hypot(nx, ny), mx = Math.max.apply(null, Ul);
      const cx = 150, cy = 140, k = 105 / 230, col = ['var(--l1)', 'var(--l2)', 'var(--l3)'];
      const X = p => (cx + p[0] * k).toFixed(1), Yy = p => (cy - p[1] * k).toFixed(1);
      let s = '<svg class="wsvg" viewBox="0 0 300 290" role="img" aria-label="Zeigerbild der Strangspannungen"><path class="ln thin dash" d="M' + V.map(v => X(v) + ' ' + Yy(v)).join(' L') + ' Z"/>';
      V.forEach((v, i) => { s += '<path class="ln thick" style="stroke:' + col[i] + '" d="M' + X([nx, ny]) + ' ' + Yy([nx, ny]) + ' L' + X(v) + ' ' + Yy(v) + '"/><text class="tb" x="' + (+X(v) + (i === 0 ? 8 : i === 1 ? 8 : -8)) + '" y="' + (+Yy(v) + (i === 0 ? -8 : 16)) + '" text-anchor="' + (i === 2 ? 'end' : 'start') + '">L' + (i + 1) + ': ' + Math.round(Ul[i]) + ' V</text>'; });
      s += '<circle class="fill-s ln" cx="' + cx + '" cy="' + cy + '" r="5"/><text class="ts" x="' + (cx + 8) + '" y="' + (cy + 4) + '">Erde / N</text><circle class="f-warn ln" cx="' + X([nx, ny]) + '" cy="' + Yy([nx, ny]) + '" r="6"/>';
      s += '<text class="ts" x="150" y="282" text-anchor="middle">gelber Punkt = Sternpunkt der Verbraucher</text></svg>';
      const bad = mx > 253 ? 'bad' : mx > 240 ? 'warn' : 'ok';
      const msg = withN ? 'Mit N: Der Neutralleiter hält den Sternpunkt bei 0 V. Jeder Verbraucher hat 230 V, egal wie unterschiedlich die Lasten sind. Im Neutralleiter fließt der Differenzstrom.'
        : (shift < 2 ? 'Gleiche Lasten: Der Sternpunkt bleibt in der Mitte, alle haben 230 V. Auch ohne N bleibt es unkritisch (nur bei Symmetrie!).' : 'Ohne N verschiebt sich der Sternpunkt um ' + Math.round(shift) + ' V. Der schwächere Verbraucher (kleinere Leistung = größerer Widerstand) bekommt MEHR als 230 V, bis zu ' + Math.round(mx) + ' V. Geräte können zerstört werden, es kann brennen.');
      res.innerHTML = s + '<div class="status ' + bad + '">' + msg + '</div>';
    }
    upd();
  };

  /* ---------- Drehfeld ---------- */
  W.drehfeld = function (root) {
    const b = shell(root, 'Drehfeld im Drehstrommotor');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'); let th = 0, play = !(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches), p = 2;
    res.innerHTML = '<svg class="wsvg" viewBox="0 0 300 300" role="img" aria-label="Drehfeld"></svg><div class="wout"></div>';
    const svg = res.querySelector('svg'), out = res.querySelector('.wout');
    const sp = slider(ctrl, { label: 'Polpaarzahl p', min: 1, max: 6, value: 2 }, v => { p = v; upd(); });
    const ss = slider(ctrl, { label: 'Schlupf s', min: 0, max: 10, step: 0.5, value: 4, unit: '%' }, () => upd());
    const sa = slider(ctrl, { label: 'Zeitpunkt (Winkel ωt)', min: 0, max: 360, value: 0, unit: '°' }, v => { th = v; play = false; btn.textContent = 'Abspielen'; upd(); });
    const btn = el('button', { class: 'btn sm', type: 'button', text: play ? 'Pause' : 'Abspielen', onclick: () => { play = !play; btn.textContent = play ? 'Pause' : 'Abspielen'; if (play) loop(); } }); ctrl.append(btn);
    ctrl.append(el('p', { class: 'small', html: 'Drei Spulen (L1, L2, L3), je um 120° versetzt, bekommen drei um 120° versetzte Ströme. Zusammen erzeugen sie ein <b>Magnetfeld, das sich dreht</b>. Der Läufer (Käfig) wird mitgezogen, bleibt aber etwas zurück – das ist der Schlupf. Gezeigt ist ein Polpaar; bei mehr Polpaaren dreht das Feld entsprechend langsamer.' }));
    function upd() {
      const t = th * PI / 180, ang = [90, -30, 210].map(a => a * PI / 180), cur = [0, 1, 2].map(k => Math.cos(t - k * 2 * PI / 3));
      let bx = 0, by = 0; cur.forEach((c, k) => { bx += c * Math.cos(ang[k]); by += c * Math.sin(ang[k]); });
      const col = ['var(--l1)', 'var(--l2)', 'var(--l3)'], cx = 150, cy = 150, R = 110, s = ss.get() / 100;
      const rot = -(th * (1 - s)) * PI / 180 + PI / 2;
      let h = '<circle class="ln thin" cx="150" cy="150" r="125"/><circle class="ln fill-s" cx="150" cy="150" r="62"/>';
      [0, 1, 2].forEach(k => { const x = cx + R * Math.cos(ang[k]), y = cy - R * Math.sin(ang[k]), r = 10 + 8 * Math.abs(cur[k]);
        h += '<path class="ln thin" d="M150 150 L' + x.toFixed(1) + ' ' + y.toFixed(1) + '"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + col[k] + '" fill-opacity="' + (cur[k] > 0 ? 0.9 : 0.25) + '" stroke="var(--ink)"/><text class="tb" x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle" style="fill:#fff">L' + (k + 1) + '</text>'; });
      h += '<path class="ln ln-b thick" d="M150 150 L' + (cx + 75 * bx / 1.5).toFixed(1) + ' ' + (cy - 75 * by / 1.5).toFixed(1) + '"/><circle class="f-blue" cx="' + (cx + 75 * bx / 1.5).toFixed(1) + '" cy="' + (cy - 75 * by / 1.5).toFixed(1) + '" r="6"/>';
      h += '<circle class="f-warn ln" cx="' + (cx + 48 * Math.cos(rot)).toFixed(1) + '" cy="' + (cy - 48 * Math.sin(rot)).toFixed(1) + '" r="7"/><text class="ts" x="150" y="296" text-anchor="middle">blau: Magnetfeld · gelb: Läufer</text>';
      svg.innerHTML = h;
      const ns = 60 * 50 / p; out.innerHTML = kv('Drehfeld n_s', n(ns) + ' 1/min') + kv('Läufer n', n(ns * (1 - s)) + ' 1/min') + kv('Schlupf', n(ss.get()) + ' %');
    }
    function loop() { if (!play || !root.isConnected) return; th = (th + 1.6) % 360; sa.set(th); upd(); requestAnimationFrame(loop); }
    upd(); if (play) loop();
  };

  /* ---------- Transformator ---------- */
  W.trafo = function (root) {
    const b = shell(root, 'Transformator: Spannung, Strom und Windungen');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res');
    const u1 = slider(ctrl, { label: 'Primärspannung U1', min: 12, max: 400, value: 230, unit: 'V' }, () => upd());
    const n1 = slider(ctrl, { label: 'Windungen primär N1', min: 100, max: 5000, log: 1, value: 1000, round: 3 }, () => upd());
    const n2 = slider(ctrl, { label: 'Windungen sekundär N2', min: 10, max: 5000, log: 1, value: 100, round: 3 }, () => upd());
    const rl = slider(ctrl, { label: 'Lastwiderstand R', min: 1, max: 1000, log: 1, value: 10, round: 3, unit: 'Ω' }, () => upd());
    function upd() {
      const U1 = u1.get(), N1 = n1.get(), N2 = n2.get(), R = rl.get(), U2 = U1 * N2 / N1, I2 = U2 / R, I1 = I2 * N2 / N1;
      res.innerHTML = '<div class="wout">' + kv('Übersetzung N1 : N2', n(N1 / N2) + ' : 1') + kv('Sekundärspannung U2', eng(U2, 'V')) + kv('Sekundärstrom I2', eng(I2, 'A')) + kv('Primärstrom I1', eng(I1, 'A')) + kv('Leistung (ideal)', eng(U2 * I2, 'W')) + '</div><p class="small">' + (N2 < N1 ? 'Herabspannen: weniger Windungen sekundär = kleinere Spannung, dafür größerer Strom.' : N2 > N1 ? 'Hochspannen: mehr Windungen sekundär = größere Spannung, dafür kleinerer Strom.' : 'Gleiche Windungszahl: Trenntrafo, Spannung und Strom bleiben gleich.') + ' Die Leistung bleibt (ideal) gleich: U1 · I1 = U2 · I2.</p>';
    }
    upd();
  };

  /* ---------- Widerstands-Farbcode ---------- */
  W.farbcode = function (root) {
    const b = shell(root, 'Widerstands-Farbcode');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res');
    const COL = [['schwarz', '#111111', 0, 1, null], ['braun', '#7a4a21', 1, 10, 1], ['rot', '#d32f2f', 2, 100, 2], ['orange', '#f57c00', 3, 1e3, null], ['gelb', '#fbc02d', 4, 1e4, null], ['grün', '#2e9d4a', 5, 1e5, 0.5], ['blau', '#1976d2', 6, 1e6, 0.25], ['violett', '#7b1fa2', 7, 1e7, 0.1], ['grau', '#8a8f98', 8, 1e8, 0.05], ['weiß', '#ffffff', 9, 1e9, null], ['gold', '#c9a227', null, 0.1, 5], ['silber', '#c0c0c0', null, 0.01, 10]];
    let rings = 4; const sel = [];
    select(ctrl, 'Ringe', [[4, '4 Ringe'], [5, '5 Ringe']], '4', v => { rings = +v; build(); });
    const holder = el('div'); ctrl.append(holder);
    function build() {
      holder.innerHTML = ''; sel.length = 0;
      const names = rings === 4 ? ['1. Ring (Ziffer)', '2. Ring (Ziffer)', '3. Ring (Multiplikator)', '4. Ring (Toleranz)'] : ['1. Ring (Ziffer)', '2. Ring (Ziffer)', '3. Ring (Ziffer)', '4. Ring (Multiplikator)', '5. Ring (Toleranz)'];
      const def = rings === 4 ? [3, 7, 2, 10] : [3, 7, 0, 2, 1];
      names.forEach((nm, i) => { const s = select(holder, nm, COL.map((c, k) => [k, c[0]]), String(def[i]), upd); sel.push(s); });
      upd();
    }
    function upd() {
      const v = sel.map(s => COL[+s.value]), nd = rings - 2, dig = v.slice(0, nd - 0 === 2 ? 2 : 3), mult = v[rings - 2], tol = v[rings - 1];
      const d = rings === 4 ? v.slice(0, 2) : v.slice(0, 3); let bad = d.some(c => c[2] === null);
      const val = bad ? NaN : d.reduce((a, c) => a * 10 + c[2], 0) * mult[3];
      const tl = tol[4]; void dig; void nd;
      let s = '<svg class="wsvg" viewBox="0 0 320 90" role="img" aria-label="Widerstand mit Farbringen"><path class="ln thick" d="M10 45 H70 M250 45 H310"/><rect class="ln" x="70" y="22" width="180" height="46" rx="14" fill="#e6cfa0"/>';
      const xs = rings === 4 ? [95, 125, 155, 215] : [92, 116, 140, 166, 218];
      v.forEach((c, i) => { s += '<rect x="' + xs[i] + '" y="22" width="12" height="46" fill="' + c[1] + '" stroke="var(--ink)" stroke-width="1"/>'; });
      s += '</svg>';
      res.innerHTML = s + '<div class="wout">' + kv('Widerstand', bad ? 'Farbe an dieser Stelle ungültig' : eng(val, 'Ω')) + kv('Toleranz', tl == null ? 'ungültige Farbe' : '± ' + n(tl) + ' %') + '</div>' + (tl == null || bad ? '<p class="small">Gold und Silber sind nur als Multiplikator oder Toleranz erlaubt, nicht als Ziffer. Schwarz bis weiß als Toleranz gelten nur teilweise.</p>' : '<p class="small">Ziffern lesen, Multiplikator anwenden: ' + d.map(c => c[2]).join('') + ' × ' + n(mult[3]) + ' Ω.</p>');
    }
    build();
  };

  /* ---------- Spannungsfall ---------- */
  W.spannungsfall = function (root) {
    const b = shell(root, 'Spannungsfall und Leitungsquerschnitt');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'); let net = '1', mat = 56;
    select(ctrl, 'Netz', [['1', 'Wechselstrom 230 V'], ['3', 'Drehstrom 400 V']], '1', v => { net = v; upd(); });
    select(ctrl, 'Leiterwerkstoff', [[56, 'Kupfer (κ = 56)'], [36, 'Aluminium (κ = 36)']], '56', v => { mat = +v; upd(); });
    const sl = slider(ctrl, { label: 'einfache Leitungslänge l', min: 1, max: 300, value: 40, unit: 'm' }, () => upd());
    const si = slider(ctrl, { label: 'Strom I', min: 1, max: 100, value: 16, unit: 'A' }, () => upd());
    const sc = slider(ctrl, { label: 'cos φ', min: 0.5, max: 1, step: 0.01, value: 0.95 }, () => upd());
    const AS = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120];
    const sa = select(ctrl, 'Querschnitt A', AS.map(a => [a, n(a).replace(',', ',') + ' mm²']), '2.5', () => upd());
    function upd() {
      const l = sl.get(), I = si.get(), c = sc.get(), A = +sa.value, U = net === '1' ? 230 : 400, f = net === '1' ? 2 : Math.sqrt(3);
      const dU = f * l * I * c / (mat * A), pc = 100 * dU / U, need = f * l * I * c / (mat * 0.03 * U), next = AS.find(a => a >= need);
      res.innerHTML = '<div class="status ' + (pc <= 3 ? 'ok' : pc <= 5 ? 'warn' : 'bad') + '">' + (pc <= 3 ? 'Passt: höchstens ca. 3 % Spannungsfall.' : pc <= 5 ? 'Grenzwertig: über 3 %.' : 'Zu viel Spannungsfall. Größeren Querschnitt wählen.') + '</div><div class="wout">' + kv('Spannungsfall ΔU', eng(dU, 'V')) + kv('in Prozent', n(pc) + ' %') + kv('Querschnitt für 3 %', n(need) + ' mm² mindestens') + kv('nächste Normgröße', next ? next + ' mm²' : 'größer als 120 mm²') + '</div>' +
        '<p class="small">ΔU = ' + (net === '1' ? '2' : '√3') + ' · l · I · cos φ / (κ · A). Zusätzlich muss der Querschnitt die Strombelastbarkeit (Tabellenbuch, Verlegeart) und den Kurzschlussschutz erfüllen.</p>';
    }
    upd();
  };

  /* ---------- Blindleistungskompensation ---------- */
  W.kompensation = function (root) {
    const b = shell(root, 'Blindleistungskompensation');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'); let net = 'd';
    select(ctrl, 'Anlage', [['d', 'Drehstrom 400 V, Kondensatoren im Dreieck'], ['y', 'Drehstrom 400 V, Kondensatoren im Stern'], ['1', 'Wechselstrom 230 V']], 'd', v => { net = v; upd(); });
    const sp = slider(ctrl, { label: 'Wirkleistung P', min: 1, max: 500, value: 30, unit: 'kW' }, () => upd());
    const s1 = slider(ctrl, { label: 'cos φ vorher', min: 0.5, max: 0.95, step: 0.01, value: 0.7 }, () => upd());
    const s2 = slider(ctrl, { label: 'cos φ Ziel', min: 0.9, max: 1, step: 0.01, value: 0.95 }, () => upd());
    function upd() {
      const P = sp.get() * 1000, c1 = s1.get(), c2 = Math.max(s2.get(), c1), t1 = Math.tan(Math.acos(c1)), t2 = Math.tan(Math.acos(c2)), Qc = P * (t1 - t2), w = 2 * PI * 50;
      const U = net === '1' ? 230 : 400, C = net === 'd' ? Qc / (3 * w * U * U) : Qc / (w * U * U), I1 = net === '1' ? P / (U * c1) : P / (Math.sqrt(3) * U * c1), I2 = net === '1' ? P / (U * c2) : P / (Math.sqrt(3) * U * c2);
      res.innerHTML = '<div class="wout">' + kv('Blindleistung vorher', eng(P * t1, 'var')) + kv('Kondensator-Blindleistung Q_C', eng(Qc, 'var')) + kv(net === '1' ? 'Kapazität C' : 'Kapazität je Kondensator', eng(C, 'F')) + kv('Strom vorher', eng(I1, 'A')) + kv('Strom nachher', eng(I2, 'A')) + '</div><p class="small">Q_C = P · (tan φ₁ − tan φ₂). Weniger Blindstrom: Leitungen und Trafos werden entlastet, die Wirkleistung bleibt gleich. ' + (net === 'd' ? 'Im Dreieck braucht jeder Kondensator nur ein Drittel der Kapazität wie im Stern, hält aber die volle Außenleiterspannung aus.' : '') + '</p>';
    }
    upd();
  };

  /* ---------- RC-Glied ---------- */
  W.rclade = function (root) {
    const b = shell(root, 'Kondensator laden: Zeitkonstante');
    b.innerHTML = '<div class="wgrid"><div class="ctrl"></div><div class="res"></div></div><svg class="wsvg" viewBox="0 0 560 240" role="img" aria-label="Ladekurve"></svg>';
    const ctrl = b.querySelector('.ctrl'), res = b.querySelector('.res'), svg = b.querySelector('svg');
    const sr = slider(ctrl, { label: 'Widerstand R', min: 100, max: 1e6, log: 1, value: 10000, round: 2, fmt: v => eng(v, 'Ω').replace(/ /, ' ') }, () => upd());
    const sc = slider(ctrl, { label: 'Kapazität C', min: 1e-9, max: 1e-3, log: 1, value: 1e-4, round: 2, fmt: v => eng(v, 'F') }, () => upd());
    const su = slider(ctrl, { label: 'Spannung U0', min: 1, max: 48, value: 24, unit: 'V' }, () => upd());
    function upd() {
      const R = sr.get(), C = sc.get(), U0 = su.get(), tau = R * C, X0 = 50, X1 = 540, Y0 = 20, Y1 = 190; let uc = '', ic = '';
      for (let k = 0; k <= 120; k++) { const t = 6 * k / 120, x = X0 + (X1 - X0) * k / 120; uc += (k ? ' L' : 'M') + x.toFixed(1) + ' ' + (Y1 - (Y1 - Y0) * (1 - Math.exp(-t))).toFixed(1); ic += (k ? ' L' : 'M') + x.toFixed(1) + ' ' + (Y1 - (Y1 - Y0) * Math.exp(-t)).toFixed(1); }
      let s = '<path class="ln thin" d="M' + X0 + ' ' + Y1 + ' H' + X1 + ' M' + X0 + ' ' + Y0 + ' V' + Y1 + '"/>';
      [1, 2, 3, 4, 5, 6].forEach(k => { const x = X0 + (X1 - X0) * k / 6; s += '<path class="ln thin dash" style="stroke:var(--line2)" d="M' + x + ' ' + Y0 + ' V' + Y1 + '"/><text class="ts" x="' + x + '" y="' + (Y1 + 16) + '" text-anchor="middle">' + k + 'τ</text>'; });
      s += '<path class="ln thick ln-b" d="' + uc + '"/><path class="ln thick c-l1" d="' + ic + '"/><circle class="f-warn ln" cx="' + (X0 + (X1 - X0) / 6) + '" cy="' + (Y1 - (Y1 - Y0) * 0.632).toFixed(1) + '" r="5"/><text class="ts" x="' + (X0 + (X1 - X0) / 6 + 8) + '" y="' + (Y1 - (Y1 - Y0) * 0.632 + 14).toFixed(1) + '">63 % nach 1τ</text>' +
        '<text class="tb" x="' + (X1 - 6) + '" y="' + (Y0 + 14) + '" text-anchor="end" fill="var(--blue)">u_C (Kondensatorspannung)</text><text class="tb" x="' + (X1 - 6) + '" y="' + (Y1 - 8) + '" text-anchor="end" style="fill:var(--l1)">i (Ladestrom)</text><text class="ts" x="' + X0 + '" y="230">Zeit in Vielfachen der Zeitkonstante τ = R · C</text>';
      svg.innerHTML = s;
      res.innerHTML = '<div class="wout">' + kv('Zeitkonstante τ', eng(tau, 's')) + kv('nach 1τ: u_C', n(U0 * 0.632) + ' V') + kv('nach 5τ: u_C', n(U0 * 0.9933) + ' V') + kv('Anfangsstrom U0/R', eng(U0 / R, 'A')) + '</div><p class="small">Nach 5τ gilt der Kondensator als voll geladen (99,3 %). Der Ladestrom ist am Anfang am größten und fällt dann auf null.</p>';
    }
    upd();
  };

  /* ---------- Vorsatz-Umrechner ---------- */
  W.vorsatz = function (root) {
    const b = shell(root, 'Vorsätze umrechnen (k, M, m, µ …)');
    b.innerHTML = '<div class="row"><input type="text" inputmode="decimal" id="vz-in" value="4,7" style="width:9em" aria-label="Zahl"><select id="vz-a" aria-label="von"></select><span>=</span><b id="vz-out" style="font-size:1.2rem;min-width:8em"></b><select id="vz-b" aria-label="nach"></select></div><p class="small">Beispiel: 4,7 k = 4700 (Basiseinheit) = 4,7 · 10³. Die Einheit (Ω, A, V …) ist egal – der Vorsatz zählt.</p>';
    const a = b.querySelector('#vz-a'), t = b.querySelector('#vz-b'), inp = b.querySelector('#vz-in'), out = b.querySelector('#vz-out');
    [['G', 1e9], ['M', 1e6], ['k', 1e3], ['', 1], ['m', 1e-3], ['µ', 1e-6], ['n', 1e-9], ['p', 1e-12]].forEach(p => { a.append(el('option', { value: p[1], text: p[0] || '(Basis)' })); t.append(el('option', { value: p[1], text: p[0] || '(Basis)' })); });
    a.value = '1000'; t.value = '1';
    function upd() { const x = EL.parse(inp.value); out.textContent = isNaN(x) ? '–' : String(+(x * a.value / t.value).toPrecision(8)).replace('.', ','); }
    [inp, a, t].forEach(e => e.addEventListener('input', upd)); upd();
  };
})(typeof window !== 'undefined' ? window : globalThis);
