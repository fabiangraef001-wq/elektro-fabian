/* core.js – Hilfsfunktionen, Formel-Renderer (EL.tex), Zahlenformat, Speicher */
(function (g) {
  'use strict';
  const EL = g.EL = g.EL || {};
  EL.lessons = []; EL.formulas = []; EL.tables = []; EL.quiz = []; EL.glossary = [];
  EL.modules = []; EL.chapters = []; EL.illu = {}; EL.widgets = {};

  /* ---------- Text ---------- */
  EL.esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  EL.norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');

  /* ---------- Formel-Renderer: kleine TeX-Teilmenge -> HTML ---------- */
  const MAC = {
    cdot: '·', times: '×', div: '÷', approx: '≈', le: '≤', ge: '≥', neq: '≠', pm: '±', rightarrow: '→',
    Rightarrow: '⇒', leftrightarrow: '↔', degree: '°', infty: '∞', ldots: '…', Delta: 'Δ', Omega: 'Ω',
    Phi: 'Φ', Sigma: 'Σ', Theta: 'Θ', sum: 'Σ', alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ',
    epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ', vartheta: 'ϑ', lambda: 'λ', mu: 'µ', pi: 'π', rho: 'ρ',
    sigma: 'σ', tau: 'τ', varphi: 'φ', phi: 'φ', omega: 'ω', kappa: 'κ', '%': '%'
  };
  const ITALIC = new Set(['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'varepsilon', 'eta', 'theta', 'vartheta', 'lambda', 'mu', 'pi', 'rho', 'sigma', 'tau', 'varphi', 'phi', 'omega', 'kappa']);
  const REL = new Set(['approx', 'le', 'ge', 'neq', 'rightarrow', 'Rightarrow', 'leftrightarrow']);
  const BIN = new Set(['cdot', 'times', 'div']);
  const FUN = new Set(['sin', 'cos', 'tan', 'arctan', 'arcsin', 'arccos', 'ln', 'lg', 'log', 'exp', 'min', 'max']);

  EL.tex = function (src) {
    const s = String(src); let i = 0;
    const skip = () => { while (s[i] === ' ') i++; };
    function group() { let o = ''; while (i < s.length && s[i] !== '}') o += atom(); return o; }
    function arg() { skip(); if (s[i] === '{') { i++; const r = group(); i++; return r; } return atom(); }
    function atom() {
      const c = s[i];
      if (c === ' ') { i++; return ''; }
      if (c === '\\') {
        let j = i + 1; while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
        let name = s.slice(i + 1, j);
        if (!name) { name = s[i + 1] || ''; j = i + 2; }
        i = j;
        if (name === 'frac') { const a = arg(), b = arg(); return '<span class="frac"><span class="num">' + a + '</span><span class="den">' + b + '</span></span>'; }
        if (name === 'sqrt') { const a = arg(); return '<span class="sqrt"><span>√</span><span class="rc">' + a + '</span></span>'; }
        if (name === 'hat') { const a = arg(); return a + '&#770;'; }
        if (name === 'text') {
          skip(); if (s[i] !== '{') return ''; i++; let d = 1, t = '';
          while (i < s.length) { const ch = s[i]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) { i++; break; } } t += ch; i++; }
          return '<span class="up">' + EL.esc(t) + '</span>';
        }
        if (name === 'quad') return '<span class="sp2"></span><span class="sp2"></span>';
        if (name === 'qquad') return '<span class="sp2"></span><span class="sp2"></span><span class="sp2"></span><span class="sp2"></span>';
        if (name === ',') return '<span class="sp1"></span>';
        if (name === ';' || name === ' ') return '<span class="sp2"></span>';
        if (FUN.has(name)) return '<span class="up">' + name + '</span><span class="sp1"></span>';
        if (REL.has(name)) return '<span class="op">' + MAC[name] + '</span>';
        if (BIN.has(name)) return '<span class="bin">' + MAC[name] + '</span>';
        if (name in MAC) return ITALIC.has(name) ? '<i>' + MAC[name] + '</i>' : MAC[name];
        return '<span class="err">\\' + name + '</span>';
      }
      if (c === '^') { i++; return '<sup>' + arg() + '</sup>'; }
      if (c === '_') { i++; return '<sub>' + arg() + '</sub>'; }
      if (c === '{') { i++; const r = group(); i++; return r; }
      i++;
      if (/[A-Za-z]/.test(c)) return '<i>' + c + '</i>';
      if (c === '=' || c === '+') return '<span class="op">' + c + '</span>';
      if (c === '-') return '<span class="op">−</span>';
      if (c === '<') return '<span class="op">&lt;</span>';
      if (c === '>') return '<span class="op">&gt;</span>';
      if (c === '&') return '&amp;';
      if (c === '*') return '·';
      if (c === "'") return '′';
      return c;
    }
    let out = '';
    while (i < s.length) { if (s[i] === '}') { i++; continue; } out += atom(); }
    return '<span class="tex">' + out + '</span>';
  };

  /* Text mit **fett**, _kursiv_ nicht unterstützt, $Formel$ */
  EL.md = p => EL.esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  EL.inline = t => String(t).split('$').map((p, k) => (k % 2 ? EL.tex(p) : EL.md(p))).join('');

  /* ---------- Zahlen ---------- */
  EL.num = function (x, sig) {
    sig = sig || 4;
    if (!isFinite(x)) return '–';
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e7 || a < 1e-4) {
      const e = Math.floor(Math.log10(a)); const m = x / Math.pow(10, e);
      return String(+m.toPrecision(sig)).replace('.', ',') + '·10<sup>' + e + '</sup>';
    }
    return String(+x.toPrecision(sig)).replace('.', ',');
  };
  const PFX = [['p', 1e-12], ['n', 1e-9], ['µ', 1e-6], ['m', 1e-3], ['', 1], ['k', 1e3], ['M', 1e6], ['G', 1e9]];
  EL.prefixes = PFX;
  EL.eng = function (x, unit) {
    unit = unit || '';
    if (x === 0 || !isFinite(x)) return EL.num(x) + (unit ? ' ' + EL.esc(unit) : '');
    const a = Math.abs(x); let p = PFX[4];
    for (const q of PFX) if (a >= q[1] * 0.9995) p = q;
    return EL.num(x / p[1]) + ' ' + p[0] + EL.esc(unit);
  };
  EL.parse = function (str) {
    const t = String(str).trim().replace(/\s/g, '').replace(',', '.');
    if (t === '') return NaN;
    return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? Number(t) : NaN;
  };

  /* ---------- Quiz-Fragen anlegen: Q(thema, lektion, stufe, frage, antworten[], richtig, erklärung) ---------- */
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  EL.Q = function (topic, lesson, lv, q, a, c, e) { EL.quiz.push({ id: 'q' + hash(q), topic, lesson, lv, q, a, c, e }); };

  /* ---------- Zufall ---------- */
  EL.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Speicher ---------- */
  const KEY = 'elektrolern.v1';
  EL.state = { lessons: {}, quiz: {}, theme: null, last: null };
  EL.load = function () {
    try { const s = JSON.parse(g.localStorage.getItem(KEY)); if (s && typeof s === 'object') Object.assign(EL.state, s); } catch (e) { /* ohne Speicher weiter */ }
  };
  EL.save = function () { try { g.localStorage.setItem(KEY, JSON.stringify(EL.state)); } catch (e) { /* privat */ } };
  EL.exportJSON = () => JSON.stringify({ app: 'elektrolern', version: 1, state: EL.state }, null, 1);
  EL.importJSON = function (txt) {
    const o = JSON.parse(txt);
    if (!o || o.app !== 'elektrolern' || !o.state) throw new Error('Datei passt nicht zu dieser Seite.');
    EL.state = Object.assign({ lessons: {}, quiz: {}, theme: null, last: null }, o.state); EL.save();
  };

  /* ---------- DOM ---------- */
  if (typeof document !== 'undefined') {
    EL.$ = (s, r) => (r || document).querySelector(s);
    EL.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    EL.el = function (tag, props) {
      const e = document.createElement(tag);
      if (props) for (const k in props) {
        if (k === 'html') e.innerHTML = props[k];
        else if (k === 'text') e.textContent = props[k];
        else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), props[k]);
        else if (k === 'class') e.className = props[k];
        else e.setAttribute(k, props[k]);
      }
      for (let i = 2; i < arguments.length; i++) { const c = arguments[i]; if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); }
      return e;
    };
    EL.toast = function (msg) {
      const t = EL.el('div', { class: 'toast', role: 'status', text: msg });
      document.body.append(t); setTimeout(() => t.remove(), 2600);
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
