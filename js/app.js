/* app.js – Router und Seiten */
(function (g) {
  'use strict';
  const EL = g.EL, $ = EL.$, $$ = EL.$$, el = EL.el, inline = EL.inline, esc = EL.esc;
  const app = $('#app');
  const R = {};

  /* ---------- Daten-Helfer ---------- */
  const lessonById = id => EL.lessons.find(l => l.id === id);
  const visible = () => EL.lessons.filter(l => !l.hidden);
  const modLessons = m => visible().filter(l => l.module === m);
  const done = id => !!EL.state.lessons[id];
  const nextLesson = () => visible().find(l => !done(l.id));
  const modTitle = id => (EL.modules.find(m => m.id === id) || { t: id }).t;
  const LV = ['', 'Grundlagen', 'Fortgeschritten', 'Prüfung'];

  function cell(c) {
    c = String(c);
    if (c.startsWith('@svg:')) { const f = EL.illu[c.slice(5)]; return f ? f() : ''; }
    if (c.startsWith('@sw:')) { const col = c.slice(4, 11); return '<span style="display:inline-block;width:14px;height:14px;border:1px solid var(--line2);border-radius:3px;vertical-align:-2px;margin-right:6px;background:' + col + '"></span>' + inline(c.slice(12)); }
    return inline(c);
  }
  EL.cell = cell;
  const tableHTML = (head, rows) => '<div class="tbl"><table><thead><tr>' + head.map(h => '<th>' + inline(h) + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(r => '<tr>' + r.map(c => '<td>' + cell(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

  /* ---------- Lektions-Blöcke ---------- */
  const box = (cls, title, text) => '<aside class="box ' + cls + '"><b>' + esc(title) + '</b><p>' + inline(text) + '</p></aside>';
  function block(b) {
    switch (b.t) {
      case 'h': return '<h3>' + inline(b.text) + '</h3>';
      case 'p': return '<p>' + inline(b.text) + '</p>';
      case 'list': return '<ul>' + b.items.map(i => '<li>' + inline(i) + '</li>').join('') + '</ul>';
      case 'ol': return '<ol>' + b.items.map(i => '<li>' + inline(i) + '</li>').join('') + '</ol>';
      case 'merke': return box('', b.title || 'Merke', b.text);
      case 'warn': return box('warn', b.title || 'Achtung', b.text);
      case 'danger': return box('danger', b.title || 'Lebensgefahr', b.text);
      case 'tipp': return box('tipp', b.title || 'Tipp', b.text);
      case 'analogie': return box('analogie', b.title || 'Vergleich', b.text);
      case 'formel': return '<div class="formelbox"><div class="tex-display">' + EL.tex(b.tex) + '</div>' + (b.vars ? '<ul class="legend">' + b.vars.map(v => '<li>' + EL.tex(v[0]) + ' – ' + inline(v[1]) + '</li>').join('') + '</ul>' : '') + (b.note ? '<p class="small">' + inline(b.note) + '</p>' : '') + '</div>';
      case 'bsp': return '<div class="bsp"><h4>' + inline(b.title || 'Beispiel') + '</h4><p>' + inline(b.task) + '</p>' + (b.steps ? '<ol>' + b.steps.map(s => '<li>' + inline(s) + '</li>').join('') + '</ol>' : '') + (b.result ? '<p class="res">' + inline(b.result) + '</p>' : '') + '</div>';
      case 'table': return tableHTML(b.head, b.rows) + (b.cap ? '<p class="small">' + inline(b.cap) + '</p>' : '');
      case 'illu': { const f = EL.illu[b.id]; return '<figure class="illu">' + (f ? f() : '<p>Grafik fehlt: ' + esc(b.id) + '</p>') + (b.cap ? '<figcaption>' + inline(b.cap) + '</figcaption>' : '') + '</figure>'; }
      case 'widget': return '<div class="widget" data-w="' + esc(b.id) + '"></div>';
      case 'calc': return '<div class="calcslot" data-f="' + esc(b.id) + '"></div>';
      case 'html': return b.html;
      default: return '';
    }
  }
  function activate(root) {
    $$('.widget[data-w]', root).forEach(w => { const f = EL.widgets[w.dataset.w]; if (f) f(w); else w.textContent = 'Simulation fehlt: ' + w.dataset.w; });
    $$('.calcslot[data-f]', root).forEach(s => {
      const f = EL.formulas.find(x => x.id === s.dataset.f); if (!f) return;
      s.innerHTML = '<div class="formelbox"><div class="tex-display">' + EL.tex(f.tex) + '</div><p class="small"><b>Rechner:</b> alle Felder ausfüllen, eines leer lassen.</p></div>';
      s.firstChild.append(EL.calcWidget(f));
    });
  }

  /* ---------- Start ---------- */
  R[''] = function () {
    const n = nextLesson(), total = visible().length, nd = visible().filter(l => done(l.id)).length;
    const st = EL.quizStats();
    app.innerHTML = '<div class="hero"><div><h1>Elektro verstehen</h1><p class="byline">von Fabian</p><p>Du fängst bei null an: erst was Strom, Spannung und Widerstand überhaupt sind, dann die Formeln. Alles erklärt, gezeichnet und zum Ausprobieren.</p>' +
      '<div class="row"><a class="btn" href="#/' + (n ? 'lektion/' + n.id : 'lernpfad') + '">' + (nd ? 'Weiterlernen' : 'Mit Lektion 1 starten') + '</a><a class="btn sec" href="#/formeln">Formel nachschlagen</a></div><p class="small" style="margin-top:14px">Mit KI erstellt und ohne Gewähr. Bei Zahlen und Sicherheitsfragen gelten dein Tabellenbuch, die aktuelle Norm und deine Ausbilderin oder dein Ausbilder. <a href="#/rechtliches">Mehr dazu</a></p></div><div class="startpath"><b>Dein Einstieg</b><ol>' + ['elektrizitaet', 'spannung', 'stromstaerke', 'widerstand'].map(id => lessonById(id)).filter(Boolean).map(l => '<li><a href="#/lektion/' + l.id + '">' + inline(l.title) + '</a></li>').join('') + '</ol><p class="small">Danach folgen die Zeichen und Einheiten, das Ohmsche Gesetz und die Formeln.</p></div></div>' +
      '<div class="stats"><div class="stat"><b>' + nd + ' / ' + total + '</b><span>Lektionen gelesen</span></div><div class="stat"><b>' + (st.seen ? Math.round(100 * st.ok / st.seen) + ' %' : '–') + '</b><span>Quiz richtig beantwortet</span></div><div class="stat"><b>' + st.due + '</b><span>Fragen zur Wiederholung fällig</span></div><div class="stat"><b>' + EL.formulas.length + '</b><span>Formeln mit Rechner</span></div></div>' +
      '<div class="tiles"><a class="tile" href="#/lernpfad"><b>Lernpfad</b><span>Schritt für Schritt von den Grundlagen bis zur Schutztechnik</span></a><a class="tile" href="#/formeln"><b>Formelsammlung</b><span>Jede Formel mit Rechner und Umstellung</span></a><a class="tile" href="#/tabellen"><b>Tabellen</b><span>Einheiten, Farbcode, IP-Schutzarten, Normen …</span></a><a class="tile" href="#/quiz"><b>Multiple-Choice</b><span>Üben mit Erklärung oder Prüfungsmodus</span></a><a class="tile" href="#/werkzeuge"><b>Werkzeuge</b><span>Farbcode, Spannungsfall, Kompensation, Reihen/Parallel</span></a><a class="tile" href="#/sicherheit"><b>Sicherheit</b><span>5 Sicherheitsregeln, Stromunfall, Erste Hilfe</span></a></div>' +
      '<h2>Eine Frage zum Aufwärmen</h2><div id="warm"></div>';
    activate(app);
    /* Aufwärmfrage: nur leichte Fragen aus bereits gelesenen Lektionen, sonst aus den ersten Grundlagen */
    const ids = visible().filter(l => done(l.id)).map(l => l.id), start = visible().slice(0, 4).map(l => l.id);
    let qs = EL.quiz.filter(q => q.lv === 1 && ids.includes(q.lesson));
    if (!qs.length) qs = EL.quiz.filter(q => q.lv === 1 && start.includes(q.lesson));
    if (qs.length) EL.quizRun($('#warm'), [qs[Math.floor(Math.random() * qs.length)]], { instant: true, single: true });
  };

  /* ---------- Lernpfad ---------- */
  R.lernpfad = function () {
    const nx = nextLesson();
    let h = '<h1>Lernpfad</h1><p>Geh die Lektionen der Reihe nach durch. Jede Lektion hat Erklärung, Beispiel und Selbsttest. Der gelbe Punkt zeigt, wo du weitermachen kannst.</p>';
    EL.modules.forEach(m => {
      const ls = modLessons(m.id); if (!ls.length) return;
      const nd = ls.filter(l => done(l.id)).length;
      h += '<section class="mod"><h2>' + esc(m.t) + '</h2><p class="sub">' + esc(m.d) + ' <span class="small">(' + nd + ' von ' + ls.length + ')</span></p><ul class="line">' +
        ls.map((l, i) => '<li class="' + (done(l.id) ? 'done' : '') + (nx && nx.id === l.id ? ' next' : '') + '"><a href="#/lektion/' + l.id + '"><span class="no">' + (i + 1) + '</span><span class="ti">' + inline(l.title) + '</span><span class="mi">' + (l.minutes || 10) + ' Min.</span></a></li>').join('') + '</ul></section>';
    });
    app.innerHTML = h;
  };

  /* ---------- Lektion ---------- */
  R.lektion = function (p) {
    const l = lessonById(p[0]);
    if (!l) return (app.innerHTML = '<h1>Lektion nicht gefunden</h1><p><a href="#/lernpfad">Zum Lernpfad</a></p>');
    EL.state.last = l.id; EL.save();
    const list = visible(), i = list.indexOf(l), prev = list[i - 1], next = list[i + 1];
    let h = '<div class="crumbs"><a href="#/lernpfad">Lernpfad</a> › ' + esc(modTitle(l.module)) + '</div><h1>' + inline(l.title) + '</h1>';
    if (l.goals && l.goals.length) h += '<div class="goals"><b>Das kannst du danach</b><ul>' + l.goals.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul></div>';
    h += l.blocks.map(block).join('');
    const qs = EL.quiz.filter(q => q.lesson === l.id);
    if (qs.length) h += '<h2>Selbsttest</h2><div id="selftest"></div>';
    const fs = EL.formulas.filter(f => f.lesson === l.id);
    if (fs.length) h += '<h3>Formeln zu dieser Lektion</h3><ul>' + fs.map(f => '<li><a href="#/formeln?id=' + f.id + '">' + esc(f.title) + '</a></li>').join('') + '</ul>';
    h += '<div class="row" style="margin-top:22px"><button class="btn' + (done(l.id) ? ' sec' : '') + '" id="doneBtn">' + (done(l.id) ? 'Als „nicht gelesen“ markieren' : 'Lektion abschließen') + '</button></div>';
    h += '<div class="lessonnav">' + (prev ? '<a class="btn sec" href="#/lektion/' + prev.id + '">‹ ' + esc(prev.title.replace(/\$/g, '')) + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/lektion/' + next.id + '">' + esc(next.title.replace(/\$/g, '')) + ' ›</a>' : '') + '</div>';
    app.innerHTML = h; activate(app);
    $('#doneBtn').onclick = () => { if (done(l.id)) delete EL.state.lessons[l.id]; else EL.state.lessons[l.id] = Date.now(); EL.save(); R.lektion(p); window.scrollTo(0, document.body.scrollHeight); };
    if (qs.length) EL.quizRun($('#selftest'), qs, { instant: true, title: 'Selbsttest' });
  };

  /* ---------- Formeln ---------- */
  R.formeln = function (p, q) {
    const st = { ch: q.get('kap') || '', lv: 0, s: '' };
    const openId = q.get('id');
    app.innerHTML = '<h1>Formelsammlung</h1><p>Klicke eine Formel an, dann erscheint der Rechner: <b>alle Felder ausfüllen, eines leer lassen</b> – die Seite stellt um und rechnet. Mit den Vorsätzen (k, m, µ …) musst du nicht selbst umrechnen.</p>' +
      '<div class="searchbox"><input type="search" id="fs" placeholder="Formel suchen, z. B. Leistung, Schlupf, cos" aria-label="Formel suchen"></div><div class="chips" id="fch"></div><div class="chips" id="flv"></div><div id="flist"></div>';
    const chips = $('#fch'), lvs = $('#flv'), list = $('#flist');
    function chip(parent, label, on, fn) { const b = el('button', { class: 'chip' + (on ? ' on' : ''), type: 'button', text: label, onclick: fn }); parent.append(b); }
    function draw() {
      chips.innerHTML = ''; lvs.innerHTML = '';
      chip(chips, 'Alle Kapitel', !st.ch, () => { st.ch = ''; draw(); });
      EL.chapters.forEach(c => chip(chips, c.t, st.ch === c.id, () => { st.ch = c.id; draw(); }));
      ['Alle Stufen'].concat(LV.slice(1)).forEach((t, i) => chip(lvs, t, st.lv === i, () => { st.lv = i; draw(); }));
      const k = EL.norm(st.s);
      const fl = EL.formulas.filter(f => (!st.ch || f.ch === st.ch) && (!st.lv || f.lv === st.lv) && (!k || EL.norm(f.title + ' ' + f.note + ' ' + f.vars.map(v => v.name).join(' ')).includes(k)));
      list.innerHTML = '';
      if (!fl.length) list.append(el('p', { text: 'Keine Formel gefunden. Versuche einen anderen Suchbegriff.' }));
      let lastCh = null;
      fl.forEach(f => {
        if (f.ch !== lastCh) { lastCh = f.ch; list.append(el('h2', { text: (EL.chapters.find(c => c.id === f.ch) || {}).t })); }
        const d = el('details', { class: 'fcard', id: 'f-' + f.id });
        d.append(el('summary', { html: '<span class="ft">' + esc(f.title) + '<span class="badge l' + f.lv + '">' + LV[f.lv] + '</span></span>' + EL.tex(f.tex) }));
        let built = false;
        d.addEventListener('toggle', () => {
          if (!d.open || built) return; built = true;
          const fb = el('div', { class: 'fb' });
          fb.innerHTML = '<ul class="legend" style="list-style:none;padding:0;margin:10px 0">' + f.vars.map(v => '<li>' + EL.tex(v.tex) + ' – ' + esc(v.name) + (v.unit ? ' in ' + esc(v.unit) : '') + '</li>').join('') + '</ul>' + (f.note ? '<p class="small">' + inline(f.note) + '</p>' : '');
          fb.append(EL.calcWidget(f));
          if (f.lesson && lessonById(f.lesson)) fb.append(el('p', { html: 'Verstehen: <a href="#/lektion/' + f.lesson + '">' + inline(lessonById(f.lesson).title) + '</a>' }));
          d.append(fb);
        });
        if (openId === f.id) { d.open = true; setTimeout(() => d.scrollIntoView({ block: 'start' }), 50); }
        list.append(d);
      });
    }
    $('#fs').addEventListener('input', e => { st.s = e.target.value; draw(); });
    draw();
  };

  /* ---------- Tabellen ---------- */
  R.tabellen = function (p, q) {
    const st = { g: '', s: '' }, openId = q.get('id');
    app.innerHTML = '<h1>Tabellen</h1><p>Zum Nachschlagen wie im Tabellenbuch. Werte sind Richtwerte; im Zweifel zählt das Tabellenbuch deiner Schule und die aktuelle Norm.</p><div class="searchbox"><input type="search" id="ts" placeholder="Tabelle suchen, z. B. IP, Farbcode, Netzform" aria-label="Tabelle suchen"></div><div class="chips" id="tch"></div><div id="tlist"></div>';
    function draw() {
      const ch = $('#tch'); ch.innerHTML = '';
      [''].concat(EL.tableGroups).forEach(gname => ch.append(el('button', { class: 'chip' + (st.g === gname ? ' on' : ''), type: 'button', text: gname || 'Alle', onclick: () => { st.g = gname; draw(); } })));
      const k = EL.norm(st.s);
      const ts = EL.tables.filter(t => (!st.g || t.group === st.g) && (!k || EL.norm(t.title + ' ' + t.intro + ' ' + t.rows.map(r => r.join(' ')).join(' ')).includes(k)));
      const L = $('#tlist'); L.innerHTML = '';
      if (!ts.length) L.append(el('p', { text: 'Keine Tabelle gefunden.' }));
      ts.forEach(t => {
        const d = el('details', { class: 'fcard', id: 't-' + t.id });
        if (ts.length <= 3 || openId === t.id) d.open = true;
        d.append(el('summary', { html: '<span class="ft">' + inline(t.title) + '<span class="badge">' + esc(t.group) + '</span></span>' }));
        d.append(el('div', { class: 'fb', html: (t.intro ? '<p>' + inline(t.intro) + '</p>' : '') + tableHTML(t.head, t.rows) + (t.note ? '<p class="small">' + inline(t.note) + '</p>' : '') }));
        L.append(d);
        if (openId === t.id) setTimeout(() => d.scrollIntoView(), 50);
      });
    }
    $('#ts').addEventListener('input', e => { st.s = e.target.value; draw(); });
    draw();
  };

  /* ---------- Quiz ---------- */
  R.quiz = function (p, q) { EL.quizPage(app, q); };

  /* ---------- Werkzeuge ---------- */
  R.werkzeuge = function () {
    app.innerHTML = '<h1>Werkzeuge</h1><p>Kleine Rechner und Simulationen für den Alltag. Probier sie aus, bis du das Ergebnis vorhersagen kannst.</p>' +
      ['farbcode', 'netzwerk', 'spannungsfall', 'kompensation', 'rclade', 'vorsatz'].map(id => '<div class="widget" data-w="' + id + '"></div>').join('');
    activate(app);
  };

  /* ---------- Sicherheit ---------- */
  R.sicherheit = function () {
    const l = lessonById('sicherheit-kompakt');
    app.innerHTML = '<h1>Sicherheit auf einen Blick</h1>' + (l ? l.blocks.map(block).join('') : '') +
      '<h2>Ausführlich</h2><ul><li><a href="#/lektion/gefahr">Gefahren des elektrischen Stroms</a></li><li><a href="#/lektion/sicherheitsregeln">Die 5 Sicherheitsregeln</a></li><li><a href="#/lektion/schutzkonzept">Schutz gegen elektrischen Schlag</a></li><li><a href="#/lektion/rcd">RCD</a> und <a href="#/lektion/ls">Leitungsschutzschalter</a></li><li><a href="#/lektion/pruefen">Prüfen elektrischer Anlagen</a></li></ul>' +
      '<p class="disc">Lernhilfe, keine Dienstanweisung. Es gilt immer die aktuelle Norm (DIN VDE 0105-100) und die Betriebsanweisung.</p>';
    activate(app);
  };

  /* ---------- Rechtliches ---------- */
  R.rechtliches = function () {
    const L = EL.legal || {}, filled = [L.name, L.anschrift, L.email].some(Boolean);
    const anbieter = filled
      ? '<p>' + [L.name && esc(L.name), L.anschrift && esc(L.anschrift), L.email && 'E-Mail: ' + esc(L.email)].filter(Boolean).join('<br>') + '</p>'
      : box('warn', 'Betreiberangaben fehlen', 'Hier sollten Name, Anschrift und E-Mail-Adresse der Person stehen, die diese Seite betreibt. Wer die Seite öffentlich ins Netz stellt, trägt sie in der Datei `data/legal.js` ein.');
    app.innerHTML = '<h1>Rechtliches und Haftung</h1>' +
      box('warn', 'Mit KI erstellt', 'Alle Inhalte dieser Seite (Texte, Aufgaben, Formeln, Grafiken und Programmcode) wurden mit Hilfe künstlicher Intelligenz erstellt (Claude von Anthropic). KI macht Fehler, auch bei Zahlen, Normen und Sicherheitsaussagen. Die Inhalte sind weder von einer Berufsschule, Kammer oder Prüfungsstelle noch von einem Normungsinstitut geprüft oder freigegeben.') +
      '<h2>Nur zum Lernen</h2><p>Die Seite ist eine Lernhilfe. Sie ersetzt keine Ausbildung, keine Unterweisung, kein Tabellenbuch, keine Norm (zum Beispiel DIN VDE 0100 und DIN VDE 0105-100) und keine Elektrofachkraft.</p>' +
      '<p>Arbeiten an elektrischen Anlagen dürfen nur dafür ausgebildete und beauftragte Personen ausführen, nach den fünf Sicherheitsregeln und den Vorgaben des Betriebs. Verlasse dich bei Zahlen und Sicherheitsfragen nie allein auf diese Seite. Prüfe im Tabellenbuch, in der aktuellen Norm oder frage deine Ausbilderin oder deinen Ausbilder.</p>' +
      '<h2>Haftungsausschluss</h2><p>Die Nutzung erfolgt auf eigene Verantwortung. Für Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird keine Gewähr übernommen. Die Haftung für Schäden, die durch die Nutzung der Inhalte entstehen, ist ausgeschlossen, soweit das Gesetz das zulässt.</p>' +
      '<p>Unberührt bleibt die Haftung für Vorsatz und grobe Fahrlässigkeit, für die Verletzung von Leben, Körper und Gesundheit und in allen weiteren Fällen, in denen das Gesetz zwingend eine Haftung vorschreibt.</p>' +
      '<h2>Urheberrecht und Marken</h2><p>Texte, Aufgaben und Grafiken wurden neu formuliert und gezeichnet. Inhalte aus Tabellenbüchern, Normen oder Prüfungsaufgaben wurden bewusst nicht übernommen. Namen wie Westermann, Europa, DIN, VDE oder IHK gehören ihren jeweiligen Inhabern. Die Seite steht in keiner Verbindung zu ihnen.</p>' +
      '<p>Hast du einen Fehler gefunden oder eine Rechtsverletzung entdeckt, melde dich bitte beim Anbieter (siehe unten).</p>' +
      '<h2>Datenschutz</h2><p>Diese Seite setzt keine Cookies, nutzt keine Tracking- oder Analysedienste und lädt keine Schriften, Skripte oder Bilder von fremden Servern.</p>' +
      '<p>Dein Lernfortschritt und die Einstellung Hell oder Dunkel werden nur in deinem Browser gespeichert (<code>localStorage</code>) und nicht übertragen. Der Betreiber hat darauf keinen Zugriff. Ein Offline-Speicher (Service Worker) legt die Seitendateien ebenfalls nur lokal in deinem Browser ab.</p>' +
      '<p>Beim Aufruf der Seite verarbeitet der Hosting-Anbieter technisch notwendige Verbindungsdaten, zum Beispiel deine IP-Adresse und den Zeitpunkt des Abrufs. Wird die Seite über GitHub Pages bereitgestellt, ist das GitHub (GitHub, Inc., USA). Näheres steht in der Datenschutzerklärung von GitHub.</p>' +
      '<h2>Anbieter</h2>' + anbieter +
      '<p class="small">Stand: ' + esc(L.stand || '') + '. Diese Hinweise sind keine Rechtsberatung.</p>';
  };

  /* ---------- Glossar ---------- */
  R.glossar = function () {
    app.innerHTML = '<h1>Glossar</h1><div class="searchbox"><input type="search" id="gs" placeholder="Begriff suchen" aria-label="Begriff suchen"></div><dl class="gl" id="gl"></dl>';
    const sorted = EL.glossary.slice().sort((a, b) => a[0].localeCompare(b[0], 'de'));
    function draw(k) { k = EL.norm(k || ''); $('#gl').innerHTML = sorted.filter(e => !k || EL.norm(e[0] + ' ' + e[1]).includes(k)).map(e => '<dt>' + inline(e[0]) + '</dt><dd>' + inline(e[1]) + '</dd>').join('') || '<p>Nichts gefunden.</p>'; }
    $('#gs').addEventListener('input', e => draw(e.target.value)); draw();
  };

  /* ---------- Fortschritt ---------- */
  R.fortschritt = function () {
    const st = EL.quizStats();
    let h = '<h1>Mein Fortschritt</h1><div class="stats"><div class="stat"><b>' + visible().filter(l => done(l.id)).length + ' / ' + visible().length + '</b><span>Lektionen</span></div><div class="stat"><b>' + st.seen + '</b><span>Fragen beantwortet</span></div><div class="stat"><b>' + (st.seen ? Math.round(100 * st.ok / st.seen) + ' %' : '–') + '</b><span>davon richtig</span></div><div class="stat"><b>' + st.due + '</b><span>Wiederholung fällig</span></div></div><h2>Nach Thema</h2><table><thead><tr><th>Thema</th><th>Lektionen</th><th>Fragen richtig</th></tr></thead><tbody>';
    EL.modules.forEach(m => {
      const ls = modLessons(m.id); if (!ls.length) return; const t = st.topic[m.id] || { seen: 0, ok: 0 };
      h += '<tr><td>' + esc(m.t) + '</td><td>' + ls.filter(l => done(l.id)).length + ' / ' + ls.length + '</td><td>' + (t.seen ? Math.round(100 * t.ok / t.seen) + ' % (' + t.ok + ' von ' + t.seen + ')' : '–') + '</td></tr>';
    });
    h += '</tbody></table><h2>Daten sichern</h2><p>Dein Fortschritt liegt nur in diesem Browser. Sichere ihn als Datei, wenn du das Gerät wechselst oder Browserdaten löschst.</p><div class="row"><button class="btn" id="exp">Fortschritt exportieren</button><label class="btn sec" style="cursor:pointer">Fortschritt importieren<input type="file" id="imp" accept="application/json" hidden></label><button class="btn sec" id="rst">Alles zurücksetzen</button></div><h2>Darstellung</h2><div class="row"><button class="btn sec" id="thm">Hell / Dunkel umschalten</button></div>';
    app.innerHTML = h;
    $('#exp').onclick = () => { const a = el('a', { href: URL.createObjectURL(new Blob([EL.exportJSON()], { type: 'application/json' })), download: 'elektro-fortschritt.json' }); document.body.append(a); a.click(); a.remove(); };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { EL.importJSON(t); EL.toast('Fortschritt geladen.'); R.fortschritt(); } catch (err) { EL.toast('Fehler: ' + err.message); } }); };
    $('#rst').onclick = () => { if (confirm('Wirklich alles zurücksetzen (Lektionen und Quiz-Ergebnisse)?')) { EL.state = { lessons: {}, quiz: {}, theme: EL.state.theme, last: null }; EL.save(); R.fortschritt(); } };
    $('#thm').onclick = toggleTheme;
  };

  /* ---------- Suche ---------- */
  R.suche = function (p, q) {
    const term = (q.get('q') || '').trim(), k = EL.norm(term);
    let h = '<h1>Suche</h1><div class="searchbox"><input type="search" id="gq" value="' + esc(term) + '" aria-label="Suchbegriff"></div>';
    if (!k) { app.innerHTML = h + '<p>Gib einen Begriff ein, z. B. „Sternpunkt“, „RCD“ oder „Wirkungsgrad“.</p>'; return bind(); }
    const words = k.split(/\s+/).filter(Boolean), has = t => { const n = EL.norm(t); return words.every(w => n.includes(w)); };
    const ltxt = l => [l.title].concat(l.goals || [], l.blocks.map(b => [b.text, b.title, b.task, b.note, b.result, (b.items || []).join(' '), (b.steps || []).join(' '), (b.rows || []).map(r => r.join(' ')).join(' ')].filter(Boolean).join(' '))).join(' ');
    const snip = (t, w) => { t = t.replace(/[$*`]/g, ''); const i = EL.norm(t).indexOf(w); return i < 0 ? '' : '… ' + esc(t.slice(Math.max(0, i - 50), i + 90)) + ' …'; };
    const ls = EL.lessons.filter(l => !l.hidden && has(ltxt(l))), fs = EL.formulas.filter(f => has(f.title + ' ' + f.note + ' ' + f.vars.map(v => v.name).join(' '))),
      ts = EL.tables.filter(t => has(t.title + ' ' + t.intro + ' ' + t.rows.map(r => r.join(' ')).join(' '))), gs = EL.glossary.filter(e => has(e[0] + ' ' + e[1]));
    h += '<p>' + (ls.length + fs.length + ts.length + gs.length) + ' Treffer für „' + esc(term) + '“.</p>';
    if (ls.length) h += '<h2>Lektionen</h2><ul>' + ls.slice(0, 15).map(l => '<li><a href="#/lektion/' + l.id + '">' + inline(l.title) + '</a><br><small>' + snip(ltxt(l), words[0]) + '</small></li>').join('') + '</ul>';
    if (fs.length) h += '<h2>Formeln</h2><ul>' + fs.slice(0, 15).map(f => '<li><a href="#/formeln?id=' + f.id + '">' + esc(f.title) + '</a> ' + EL.tex(f.tex) + '</li>').join('') + '</ul>';
    if (ts.length) h += '<h2>Tabellen</h2><ul>' + ts.slice(0, 15).map(t => '<li><a href="#/tabellen?id=' + t.id + '">' + inline(t.title) + '</a></li>').join('') + '</ul>';
    if (gs.length) h += '<h2>Glossar</h2><dl class="gl">' + gs.slice(0, 12).map(e => '<dt>' + inline(e[0]) + '</dt><dd>' + inline(e[1]) + '</dd>').join('') + '</dl>';
    app.innerHTML = h; bind();
    function bind() { $('#gq').addEventListener('keydown', e => { if (e.key === 'Enter') location.hash = '#/suche?q=' + encodeURIComponent(e.target.value); }); }
  };

  /* ---------- Theme, Navigation, Start ---------- */
  function applyTheme() {
    const t = EL.state.theme || (g.matchMedia && g.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = t;
  }
  function toggleTheme() { EL.state.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; EL.save(); applyTheme(); }

  const NAV = { '': '', lektion: 'lernpfad' };
  function route() {
    const h = location.hash.replace(/^#\/?/, ''), i = h.indexOf('?');
    const path = i < 0 ? h : h.slice(0, i), qs = new URLSearchParams(i < 0 ? '' : h.slice(i + 1));
    const parts = path.split('/').filter(Boolean), page = parts[0] || '';
    $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.p === (NAV[page] !== undefined ? NAV[page] : page)));
    $('#side').classList.remove('open');
    app.innerHTML = '';
    try { (R[page] || R[''])(parts.slice(1), qs); } catch (e) { console.error(e); app.innerHTML = '<div class="box danger"><b>Fehler beim Anzeigen</b><p>' + esc(e.message) + '</p><p><a href="#/">Zur Startseite</a></p></div>'; }
    document.title = (page ? (page[0].toUpperCase() + page.slice(1)) + ' – ' : '') + 'Elektro verstehen von Fabian';
    if (!(page === 'formeln' && qs.get('id')) && !(page === 'tabellen' && qs.get('id'))) window.scrollTo(0, 0);
  }

  EL.load(); applyTheme();
  $('#menuBtn').onclick = () => $('#side').classList.toggle('open');
  $('#themeBtn').onclick = toggleTheme;
  $('#sform').onsubmit = e => { e.preventDefault(); location.hash = '#/suche?q=' + encodeURIComponent($('#sq').value); };
  g.addEventListener('hashchange', route);
  route();
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
})(window);
