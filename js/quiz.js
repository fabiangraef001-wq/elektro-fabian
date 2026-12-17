/* quiz.js – Multiple-Choice-Motor: Üben (sofort Rückmeldung), Prüfung (Auswertung am Ende), Wiederholen */
(function (g) {
  'use strict';
  const EL = g.EL, $ = EL.$, el = EL.el, inline = EL.inline, esc = EL.esc;
  const DAYS = [0, 1, 2, 4, 8, 16];
  const topicTitle = id => (EL.modules.find(m => m.id === id) || { t: id }).t;

  function rec(q, ok) {
    const s = EL.state.quiz[q.id] || (EL.state.quiz[q.id] = { b: 0, s: 0, o: 0, d: 0, w: 0 });
    s.s++;
    if (ok) { s.o++; s.b = Math.min(5, s.b + 1); s.w = 0; s.d = Date.now() + DAYS[s.b] * 864e5; }
    else { s.b = 1; s.w = 1; s.d = Date.now(); }
    EL.save();
  }

  EL.quizStats = function () {
    let seen = 0, ok = 0, due = 0; const topic = {}, now = Date.now();
    EL.quiz.forEach(q => {
      const s = EL.state.quiz[q.id]; if (!s) return;
      seen += s.s; ok += s.o; if (s.d <= now) due++;
      const t = topic[q.topic] || (topic[q.topic] = { seen: 0, ok: 0 }); t.seen += s.s; t.ok += s.o;
    });
    return { seen, ok, due, topic };
  };

  /* ---------- Fragen abspielen ---------- */
  EL.quizRun = function (root, qs, opts) {
    opts = opts || {};
    const instant = opts.instant !== false;
    const list = opts.shuffle ? EL.shuffle(qs) : qs.slice();
    const res = []; let i = 0;
    const answerText = q => (Array.isArray(q.c) ? q.c : [q.c]).map(k => inline(q.a[k])).join('; ');

    function show() {
      if (i >= list.length) return finish();
      const q = list[i], multi = Array.isArray(q.c), correct = new Set(multi ? q.c : [q.c]);
      const order = EL.shuffle(q.a.map((_, k) => k)), sel = new Set(); let locked = false;
      const last = i === list.length - 1, clickEvaluates = instant && !multi;
      root.innerHTML = '';
      const card = el('div', { class: 'qcard' });
      card.append(el('div', { class: 'qh', html: '<span>' + (opts.title ? esc(opts.title) + ' – ' : '') + (list.length > 1 ? 'Frage ' + (i + 1) + ' von ' + list.length : 'Frage') + '</span><span>' + esc(topicTitle(q.topic)) + '</span>' }));
      card.append(el('p', { class: 'qt', html: inline(q.q) }));
      if (multi) card.append(el('p', { class: 'small', text: 'Mehrere Antworten sind richtig – wähle alle.' }));
      const optsEl = el('div'), fb = el('div'), row = el('div', { class: 'row' }), action = el('button', { class: 'btn', type: 'button' });
      row.append(action); card.append(optsEl, fb, row);

      const isOk = () => sel.size === correct.size && [...sel].every(k => correct.has(k));
      const btns = order.map(k => {
        const b = el('button', { class: 'opt', type: 'button', html: inline(q.a[k]), 'aria-pressed': 'false' });
        b.onclick = () => {
          if (locked) return;
          if (multi) { if (sel.has(k)) sel.delete(k); else sel.add(k); }
          else { sel.clear(); sel.add(k); btns.forEach(x => { x[1].classList.remove('sel'); x[1].setAttribute('aria-pressed', 'false'); }); }
          b.classList.toggle('sel', sel.has(k)); b.setAttribute('aria-pressed', String(sel.has(k)));
          if (clickEvaluates) evaluate(); else action.disabled = sel.size === 0;
        };
        optsEl.append(b); return [k, b];
      });

      function next() {
        if (opts.single) return EL.quizRun(root, [EL.quiz[Math.floor(Math.random() * EL.quiz.length)]], opts);
        i++; show();
      }
      function evaluate() {
        locked = true; const ok = isOk();
        res.push({ q, ok, sel: [...sel] }); rec(q, ok);
        btns.forEach(([k, b]) => { b.disabled = true; if (correct.has(k)) b.classList.add('ok'); else if (sel.has(k)) b.classList.add('bad'); });
        fb.innerHTML = '<div class="explain ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? 'Richtig!' : 'Leider falsch.') + '</b> ' + (ok ? '' : 'Richtig: ' + answerText(q) + '. ') + inline(q.e || '') + '</div>';
        action.style.display = ''; action.disabled = false;
        action.textContent = opts.single ? 'Noch eine Frage' : last ? 'Ergebnis ansehen' : 'Weiter';
        action.onclick = next; action.focus();
      }

      if (clickEvaluates) { action.style.display = 'none'; }
      else if (instant) { action.textContent = 'Antwort prüfen'; action.disabled = true; action.onclick = evaluate; }
      else {
        action.textContent = last ? 'Auswerten' : 'Weiter'; action.disabled = true;
        action.onclick = () => { const ok = isOk(); res.push({ q, ok, sel: [...sel] }); rec(q, ok); i++; show(); };
      }
      root.append(card);
      if (opts.scroll) card.scrollIntoView({ block: 'nearest' });
    }

    function finish() {
      const ok = res.filter(r => r.ok).length, n = res.length, pct = n ? Math.round(100 * ok / n) : 0;
      const wrong = res.filter(r => !r.ok);
      root.innerHTML = '';
      const card = el('div', { class: 'qcard' });
      card.append(el('div', { class: 'score', text: ok + ' von ' + n + ' richtig (' + pct + ' %)' }));
      card.append(el('p', { text: pct >= 90 ? 'Sehr stark. Das sitzt.' : pct >= 70 ? 'Gut. Schau dir die Fehler kurz an.' : pct >= 50 ? 'Ausreichend, aber da geht mehr. Lies die Erklärungen und wiederhole die Fehler.' : 'Noch nicht sicher. Lies die Lektion noch einmal und probiere es danach erneut.' }));
      if (wrong.length) {
        card.append(el('h3', { text: 'Das solltest du dir ansehen' }));
        wrong.forEach(r => card.append(el('div', { class: 'explain bad', html: '<b>' + inline(r.q.q) + '</b><br>Richtig: ' + answerText(r.q) + '<br>' + inline(r.q.e || '') })));
      }
      const row = el('div', { class: 'row' }); card.append(row);
      if (wrong.length) row.append(el('button', { class: 'btn', type: 'button', text: 'Nur die Fehler wiederholen', onclick: () => EL.quizRun(root, wrong.map(r => r.q), Object.assign({}, opts, { shuffle: true })) }));
      row.append(el('button', { class: 'btn sec', type: 'button', text: 'Alles noch einmal', onclick: () => EL.quizRun(root, qs, Object.assign({}, opts, { shuffle: true })) }));
      if (opts.onExit) row.append(el('button', { class: 'btn sec', type: 'button', text: 'Zurück zur Auswahl', onclick: opts.onExit }));
      root.append(card);
      if (opts.onFinish) opts.onFinish({ ok, total: n, res });
    }
    show();
  };

  /* ---------- Quiz-Seite ---------- */
  EL.quizPage = function (app, params) {
    const now = Date.now();
    const due = EL.quiz.filter(q => { const s = EL.state.quiz[q.id]; return s && s.d <= now; }).sort((a, b) => EL.state.quiz[a.id].d - EL.state.quiz[b.id].d);
    const wrong = EL.quiz.filter(q => EL.state.quiz[q.id] && EL.state.quiz[q.id].w);
    const counts = {}; EL.quiz.forEach(q => { counts[q.topic] = (counts[q.topic] || 0) + 1; });
    const pre = params && params.get('thema');
    app.innerHTML = '<h1>Multiple-Choice</h1><p>' + EL.quiz.length + ' Fragen. Im <b>Übungsmodus</b> siehst du nach jeder Antwort die Erklärung. Im <b>Prüfungsmodus</b> gibt es die Auswertung erst am Ende. Falsch beantwortete Fragen kommen zur Wiederholung zurück.</p><div id="qsetup"></div><div id="qarea"></div>';
    const setup = $('#qsetup'), area = $('#qarea');
    function start(qs, opts) {
      if (!qs.length) { area.innerHTML = '<div class="box warn"><b>Keine Fragen</b><p>Für diese Auswahl gibt es keine Fragen.</p></div>'; return; }
      area.innerHTML = ''; setup.style.display = 'none';
      EL.quizRun(area, qs, Object.assign({ shuffle: true, scroll: true, onExit: () => EL.quizPage(app, params) }, opts));
    }
    setup.innerHTML = '<h2>Schnellstart</h2><div class="row" id="qq"></div><h2>Eigene Auswahl</h2><div class="qsetup"><p><b>Themen</b> <button class="btn sec sm" id="qall" type="button">alle</button> <button class="btn sec sm" id="qnone" type="button">keine</button></p><div class="topics" id="qtopics"></div>' +
      '<p><label>Stufe <select id="qlv"><option value="0">alle</option><option value="1">Grundlagen</option><option value="2">Fortgeschritten</option><option value="3">Prüfung</option></select></label> <label>Anzahl <select id="qn"><option>10</option><option selected>20</option><option>30</option><option value="999">alle</option></select></label></p>' +
      '<p><label><input type="radio" name="qm" value="1" checked> Üben (Erklärung nach jeder Frage)</label><label><input type="radio" name="qm" value="0"> Prüfung (Auswertung am Ende)</label></p><button class="btn" id="qgo" type="button">Quiz starten</button></div>';
    const qq = $('#qq', setup);
    qq.append(el('button', { class: 'btn', type: 'button', text: '10 gemischte Fragen', onclick: () => start(EL.shuffle(EL.quiz).slice(0, 10), { instant: true }) }));
    qq.append(el('button', { class: 'btn', type: 'button', text: 'Prüfung: 20 Fragen', onclick: () => start(EL.shuffle(EL.quiz).slice(0, 20), { instant: false }) }));
    const bDue = el('button', { class: 'btn sec', type: 'button', text: 'Wiederholen (' + due.length + ' fällig)', onclick: () => start(due.slice(0, 20), { instant: true, shuffle: false }) });
    const bWrong = el('button', { class: 'btn sec', type: 'button', text: 'Meine Fehler (' + wrong.length + ')', onclick: () => start(wrong, { instant: true }) });
    bDue.disabled = !due.length; bWrong.disabled = !wrong.length; qq.append(bDue, bWrong);
    const tp = $('#qtopics', setup);
    EL.modules.forEach(m => { if (counts[m.id]) tp.append(el('label', { html: '<input type="checkbox" value="' + m.id + '"' + (!pre || pre === m.id ? ' checked' : '') + '> ' + esc(m.t) + ' <small>(' + counts[m.id] + ')</small>' })); });
    $('#qall', setup).onclick = () => EL.$$('input', tp).forEach(c => { c.checked = true; });
    $('#qnone', setup).onclick = () => EL.$$('input', tp).forEach(c => { c.checked = false; });
    $('#qgo', setup).onclick = () => {
      const tops = EL.$$('input:checked', tp).map(c => c.value), lv = +$('#qlv', setup).value, n = +$('#qn', setup).value;
      const pool = EL.quiz.filter(q => tops.includes(q.topic) && (!lv || q.lv === lv));
      start(EL.shuffle(pool).slice(0, n), { instant: EL.$('input[name=qm]:checked', setup).value === '1' });
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
