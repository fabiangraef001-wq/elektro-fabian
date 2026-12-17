/* illu.js – Alle Grafiken als SVG-Funktionen. Leiterfarben wie in der Praxis: L1 braun, L2 schwarz, L3 grau, N blau, PE grün-gelb. */
(function (g) {
  'use strict';
  const EL = g.EL, E = EL.illu;
  const svg = (w, h, inner, label) => '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '">' + inner + '</svg>';
  const P = (d, c) => '<path class="ln ' + (c || '') + '" d="' + d + '"/>';
  const T = (x, y, t, c, a) => '<text class="' + (c || 't') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '">' + String(t).replace(/_([A-Za-z0-9]+)/g, '<tspan baseline-shift="sub" font-size="75%">$1</tspan>') + '</text>';
  const R = (x, y, w, h, c, rx) => '<rect class="ln ' + (c || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '"/>';
  const C = (x, y, r, c) => '<circle class="ln ' + (c || '') + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  const dot = (x, y) => '<circle class="fill-i" cx="' + x + '" cy="' + y + '" r="3.5"/>';
  const num = (n, x, y) => '<circle class="ln thin fill-w" cx="' + x + '" cy="' + y + '" r="9"/><text class="tb" x="' + x + '" y="' + (y + 4) + '" text-anchor="middle">' + n + '</text>';
  const pe = d => P(d, 'c-pe thick') + P(d, 'c-pe2 thick');
  const earth = (x, y) => P('M' + x + ' ' + y + ' V' + (y + 10) + ' M' + (x - 14) + ' ' + (y + 10) + ' H' + (x + 14) + ' M' + (x - 9) + ' ' + (y + 16) + ' H' + (x + 9) + ' M' + (x - 4) + ' ' + (y + 22) + ' H' + (x + 4));
  const pen = d => pe(d) + '<path class="ln c-n thick" stroke-dasharray="5 33" d="' + d + '"/>';
  const arrow = (x, y, dir, c) => '<path class="fill-i ' + (c || '') + '" d="M' + x + ' ' + y + ' l' + (-8 * dir) + ' -5 v10 z" stroke="none"/>';
  /* Schließer/Öffner senkrecht (x, y = oberes Ende; Höhe 44) */
  const vSchl = (x, y) => P('M' + x + ' ' + y + ' V' + (y + 14) + ' M' + x + ' ' + (y + 44) + ' V' + (y + 30) + ' M' + x + ' ' + (y + 30) + ' L' + (x - 10) + ' ' + (y + 12));
  const vOeff = (x, y) => P('M' + x + ' ' + y + ' V' + (y + 14) + ' H' + (x - 9) + ' M' + x + ' ' + (y + 44) + ' V' + (y + 30) + ' M' + x + ' ' + (y + 30) + ' L' + (x - 9) + ' ' + (y + 14));
  const vTaster = (x, y) => P('M' + (x - 5) + ' ' + (y + 22) + ' H' + (x - 24) + ' M' + (x - 24) + ' ' + (y + 15) + ' V' + (y + 29), 'thin dash');

  /* ---------- 1. Wasser-Vergleich ---------- */
  E.wasser = () => svg(640, 270,
    '<path d="M120 100 V60 H540 V108 M540 162 V210 H120 V160" fill="none" stroke="var(--ink)" stroke-width="22" stroke-linejoin="round"/>' +
    '<path d="M120 100 V60 H540 V108 M540 162 V210 H120 V160" fill="none" stroke="var(--blue-l)" stroke-width="16" stroke-linejoin="round"/>' +
    '<path d="M540 104 V166" fill="none" stroke="var(--ink)" stroke-width="12"/><path d="M540 104 V166" fill="none" stroke="var(--blue-l)" stroke-width="6"/>' +
    P('M140 60 H540 V210 H120', 'ln-b flow') + C(120, 130, 36, 'fill-s') + P('M104 130 a16 16 0 1 1 8 14', 'ln-b') + arrow(114, 148, -1, 'f-blue') +
    T(120, 30, 'Pumpe = Spannungsquelle', 'tb', 'middle') + T(120, 46, 'Druck = Spannung U (Volt)', 't', 'middle') +
    T(540, 30, 'Engstelle = Widerstand R (Ohm)', 'tb', 'middle') + T(540, 46, 'bremst den Wasserfluss', 't', 'middle') +
    T(330, 250, 'Wassermenge pro Sekunde durch einen Querschnitt = Stromstärke I (Ampere)', 'tb', 'middle') +
    T(330, 100, 'mehr Druck → mehr Strom', 'ts', 'middle') + T(330, 175, 'engere Stelle → weniger Strom', 'ts', 'middle'),
    'Wasserkreislauf als Vergleich für den Stromkreis');

  /* ---------- 2. Stromkreis mit Messgeräten ---------- */
  E.stromkreis = () => svg(660, 300,
    P('M60 50 V117 M60 137 V250 H278 M322 250 H570 V168 M570 112 V50 H250 M190 50 H60', 'thick') +
    P('M50 117 H70', 'thick') + P('M54 137 H66', 'thick') + T(80, 118, '+', 'tb') + T(80, 148, '−', 'tb') + T(18, 130, 'U', 'tl') +
    dot(190, 50) + dot(250, 50) + P('M190 50 L242 28') + T(220, 20, 'Schalter', 't', 'middle') +
    C(570, 140, 28, 'fill-w') + P('M550 120 L590 160 M590 120 L550 160') + T(570, 192, '', 't') + T(520, 140, 'Lampe', 't', 'end') + T(520, 156, '(Widerstand R)', 'ts', 'end') +
    C(300, 250, 22, 'fill-s') + T(300, 255, 'A', 'tl', 'middle') + T(300, 292, 'Amperemeter: in Reihe', 't', 'middle') +
    P('M570 76 H630 V118') + C(630, 140, 22, 'fill-s') + T(630, 145, 'V', 'tl', 'middle') + P('M630 162 V204 H570') + dot(570, 76) + dot(570, 204) + T(630, 110, '', 't') + T(630, 232, 'Voltmeter:', 't', 'middle') + T(630, 247, 'parallel', 't', 'middle') +
    arrow(400, 50, 1) + T(380, 38, 'Stromrichtung (technisch): von + nach −', 'ts', 'middle') +
    T(60, 292, 'Spannungsquelle', 't', 'middle'),
    'Einfacher Stromkreis mit Spannungsquelle, Schalter, Lampe, Amperemeter und Voltmeter');

  /* ---------- 3. URI-Dreieck ---------- */
  E.ohmDreieck = () => svg(300, 210,
    P('M150 18 L26 176 H274 Z', 'fill-b') + P('M72 112 H228') + P('M150 112 V176') +
    T(150, 90, 'U', 'tl', 'middle').replace('class="tl"', 'class="tl" style="font-size:30px"') + T(98, 158, 'R', 'tl', 'middle').replace('class="tl"', 'class="tl" style="font-size:30px"') + T(202, 158, 'I', 'tl', 'middle').replace('class="tl"', 'class="tl" style="font-size:30px"') +
    T(150, 200, 'Gesuchtes abdecken: U = R · I   R = U : I   I = U : R', 'ts', 'middle'),
    'Merkdreieck für das Ohmsche Gesetz');

  /* ---------- 4. LS ---------- */
  E.ls = () => svg(700, 370, '<g transform="translate(30 0)">' +
    R(20, 50, 600, 235, 'fill-s', 12) +
    R(4, 222, 24, 26, 'fill-g') + R(612, 222, 24, 26, 'fill-g') + T(34, 270, 'Eingang', 'ts', 'start') + T(606, 270, 'Ausgang', 'ts', 'end') +
    P('M28 235 H60', 'thick c-l1') + R(60, 225, 90, 20, 'thin fill-o') + P('M150 235 H165', 'thick c-l1') +
    P('M165 235 a10 14 0 0 1 20 0 a10 14 0 0 1 20 0 a10 14 0 0 1 20 0 a10 14 0 0 1 20 0', 'thick') + P('M245 235 H300', 'thick c-l1') +
    R(172, 203, 66, 10, 'thin fill-g') +
    dot(300, 235) + P('M300 235 L430 235', 'thick') + dot(430, 235) + P('M430 235 H612', 'thick c-l1') +
    R(300, 110, 130, 44, 'fill-b', 6) + T(365, 137, 'Schaltschloss', 'tb', 'middle') +
    P('M340 110 V22') + R(326, 8, 28, 16, 'fill-i', 4) +
    P('M105 225 V132 H300', 'thin dash c-red') + P('M205 203 V144 H300', 'thin dash c-red') + P('M410 154 V235', 'thin dash c-red') +
    P('M312 168 H392 M312 176 H392 M312 184 H392 M312 192 H392 M312 200 H392', 'thin') +
    num(1, 16, 206) + num(2, 105, 212) + num(3, 160, 196) + num(4, 450, 132) + num(5, 372, 20) + num(6, 365, 262) + num(7, 298, 186) +
    T(20, 308, '1 Klemmen (hier links Eingang, rechts Ausgang)', 't') + T(20, 326, '2 Bimetall: erwärmt sich bei Überlast, biegt sich', 't') + T(20, 344, '3 Spule mit Anker: schlägt bei Kurzschluss sofort zu', 't') + T(20, 362, 'rot gestrichelt = mechanische Auslösung', 'ts') +
    T(340, 308, '4 Schaltschloss: hält Kontakt, löst frei aus', 't') + T(340, 326, '5 Handhebel (Ein/Aus, auch Auslösestellung)', 't') + T(340, 344, '6 Schaltkontakt (beweglich und fest)', 't') + T(340, 362, '7 Löschkammer: kühlt und teilt den Lichtbogen', 't') + '</g>',
    'Aufbau und Funktion des Leitungsschutzschalters: Bimetall, Magnetspule, Schaltschloss, Kontakt, Löschkammer');

  /* ---------- 5. RCD ---------- */
  E.rcd = () => svg(660, 380,
    R(60, 40, 400, 240, 'fill-s', 12) +
    P('M10 100 H110', 'thick c-l1') + P('M146 100 H520', 'thick c-l1') + P('M10 150 H110', 'thick c-n') + P('M146 150 H520', 'thick c-n') +
    T(8, 90, 'L', 'tb') + T(8, 140, 'N', 'tb') +
    dot(110, 100) + P('M110 100 L142 92', 'thick') + dot(146, 100) + dot(110, 150) + P('M110 150 L142 142', 'thick') + dot(146, 150) + P('M126 97 V147', 'thin dash c-red') + P('M150 205 H126 V147', 'thin dash c-red') +
    '<ellipse class="ln fill-g" cx="290" cy="125" rx="38" ry="62"/><ellipse class="ln fill-s" cx="290" cy="125" rx="22" ry="44"/>' +
    P('M246 100 H334', 'thick c-l1') + P('M246 150 H334', 'thick c-n') +
    P('M262 207 h6 a8 10 0 0 1 16 0 a8 10 0 0 1 16 0 a8 10 0 0 1 16 0 h6', 'thick') + P('M290 187 V197', 'thin dash') +
    R(150, 185, 80, 40, 'fill-w', 5) + T(190, 209, 'Auslöser', 'tb', 'middle') + P('M262 207 H230') + P('M334 207 V250 H190 V225') +
    T(200, 90, 'I_L →', 'ts', 'middle') + T(200, 168, '← I_N', 'ts', 'middle') +
    R(520, 80, 100, 90, 'fill-b', 6) + T(570, 120, 'Verbraucher', 'tb', 'middle') + T(570, 136, '(Metallgehäuse)', 'ts', 'middle') +
    P('M570 170 V230 M570 230 L562 234', 'c-red thick dash') + T(580, 205, 'I_F', 'tb') + C(570, 252, 8, 'fill-s') + P('M570 260 V292 M552 270 H588 M570 292 L558 316 M570 292 L582 316') + earth(570, 322) +
    T(420, 306, 'Fehlerstrom', 'tb', 'end') + T(420, 322, 'über den Menschen', 't', 'end') +
    num(1, 126, 80) + num(2, 290, 52) + num(3, 190, 236) + num(4, 262, 236) +
    T(10, 326, '1 Schaltschloss + Kontakte (öffnen L und N gleichzeitig)', 'ts') + T(10, 342, '2 Summenstromwandler: Ringkern, L und N laufen hindurch', 'ts') + T(10, 358, '3 Auslöser (Haltemagnet) 4 Sekundärwicklung auf dem Kern', 'ts') + T(10, 374, 'Normal: I_L = I_N, Summe = 0.  Fehler: I_L > I_N → Differenzstrom → Auslösung.', 'ts'),
    'Aufbau und Funktion eines RCD mit Summenstromwandler');

  /* ---------- 6. Schütz im Stromlaufplan ---------- */
  E.schuetz = () => svg(640, 330,
    P('M290 30 V60', 'thick c-l1') + P('M360 30 V60', 'thick c-l2') + P('M430 30 V60', 'thick c-l3') +
    T(290, 20, 'L1', 'tb', 'middle') + T(360, 20, 'L2', 'tb', 'middle') + T(430, 20, 'L3', 'tb', 'middle') +
    vSchl(290, 60) + vSchl(360, 60) + vSchl(430, 60) + P('M290 104 V230 M360 104 V230 M430 104 V230', 'thick') +
    T(278, 58, '1', 'ts', 'end') + T(278, 112, '2', 'ts', 'end') + T(348, 58, '3', 'ts', 'end') + T(348, 112, '4', 'ts', 'end') + T(418, 58, '5', 'ts', 'end') + T(418, 112, '6', 'ts', 'end') +
    R(270, 230, 180, 52, 'fill-b', 8) + T(360, 262, 'Motor  M 3~', 'tb', 'middle') +
    vSchl(540, 60) + T(528, 58, '13', 'ts', 'end') + T(528, 112, '14', 'ts', 'end') + P('M540 20 V60 M540 104 V150') + T(540, 168, 'Hilfskontakt', 't', 'middle') + T(540, 184, '(Steuerstromkreis)', 'ts', 'middle') +
    P('M300 84 H442 M440 84 H550', 'thin dash c-red') +
    P('M80 40 V120') + R(50, 120, 60, 56, 'fill-b', 4) + T(80, 154, 'K1', 'tb', 'middle') + P('M80 176 V230') + T(88, 56, 'A1', 'ts') + T(88, 222, 'A2', 'ts') +
    P('M112 148 H150', 'c-red thin dash') + T(20, 280, 'Spannung an A1/A2 → Spule zieht an →', 't') + T(20, 298, 'alle Kontakte schließen gleichzeitig (gestrichelt = mechanisch gekoppelt).', 't') + T(20, 316, 'Hauptkontakte 1-2, 3-4, 5-6 tragen den Motorstrom, 13-14 nur Steuerstrom.', 't') +
    T(80, 20, 'Spule', 'tb', 'middle'),
    'Schütz im Stromlaufplan: Spule, Hauptkontakte, Hilfskontakt und Motor');

  /* ---------- 7. Selbsthaltung ---------- */
  E.selbsthaltung = () => svg(660, 340,
    P('M30 40 H210', 'thick c-l1') + P('M30 300 H210', 'thick c-n') + T(30, 30, 'L1 (bzw. +24 V)', 'tb') + T(30, 320, 'N (bzw. 0 V)', 'tb') +
    P('M130 40 V58') + vOeff(130, 58) + T(142, 74, 'S1  AUS (Öffner)', 't') + vTaster(130, 58) +
    P('M130 102 V130 M90 130 H170 M90 130 V150 M170 130 V150') + vSchl(90, 150) + vTaster(90, 150) + T(40, 172, 'S2', 'tb', 'end') + T(40, 187, 'EIN', 't', 'end') +
    vSchl(170, 150) + T(182, 172, 'K1', 'tb') + T(182, 187, '13-14', 'ts') +
    P('M90 194 V210 H170 V194 M130 210 V232') + R(106, 232, 48, 36, 'fill-b', 4) + T(130, 255, 'K1', 'tb', 'middle') + T(166, 244, 'A1', 'ts') + T(166, 270, 'A2', 'ts') + P('M130 268 V300') +
    dot(130, 130) + dot(130, 210) +
    T(250, 60, '1  S2 drücken: Strom fließt, K1 zieht an.', 't') + T(250, 88, '2  K1 schließt seinen Hilfskontakt 13-14.', 't') + T(250, 104, '    Er überbrückt S2.', 't') +
    T(250, 132, '3  S2 loslassen: K1 bleibt über 13-14', 't') + T(250, 148, '    eingeschaltet = Selbsthaltung.', 't') + T(250, 176, '4  S1 drücken: Stromkreis unterbrochen,', 't') + T(250, 192, '    K1 fällt ab, 13-14 öffnet.', 't') +
    T(250, 232, 'Wichtig: AUS (S1) ist ein Öffner. Bei Drahtbruch', 'tb') + T(250, 248, 'oder Ausfall schaltet die Anlage ab (sicher).', 'tb'),
    'Stromlaufplan einer Selbsthaltung mit Ein-Taster, Aus-Taster und Schütz');

  /* ---------- 8. Wechselschaltung ---------- */
  E.wechselschaltung = () => svg(660, 320,
    P('M20 150 H90', 'thick c-l1') + T(20, 138, 'L1 (braun)', 't') + P('M20 270 H560', 'thick c-n') + T(20, 292, 'N (blau)', 't') +
    dot(90, 150) + P('M90 150 L150 116', 'thick') + dot(150, 110) + dot(150, 190) + P('M150 110 H450', 'thick c-l2') + P('M150 190 H450', 'thick c-l3') +
    dot(450, 110) + dot(450, 190) + dot(510, 150) + P('M510 150 L450 184', 'thick') + P('M510 150 H560 V176', 'thick c-l1') +
    C(560, 200, 24, 'fill-w') + P('M543 183 L577 217 M577 183 L543 217') + P('M560 224 V270', 'thick c-n') +
    T(90, 100, 'S1 Wechselschalter', 'tb', 'middle') + T(510, 100, 'S2', 'tb', 'middle') + T(300, 98, 'Korrespondierende (2 Leiter zwischen den Schaltern)', 't', 'middle') +
    T(604, 204, 'E1', 'tb') + T(300, 220, 'Hier: S1 oben, S2 unten → Stromkreis offen, Lampe aus.', 'ts', 'middle') + T(300, 236, 'Ein Umschalten an irgendeinem Schalter schließt ihn.', 'ts', 'middle'),
    'Wechselschaltung mit zwei Wechselschaltern');

  /* ---------- 9. Drehstrom-Sinuskurven ---------- */
  E.drehstrom = () => {
    const x0 = 60, W = 520, y0 = 130, A = 85, pts = (ph) => { let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 2 * Math.PI; d += (i ? ' L' : 'M') + (x0 + W * i / 120).toFixed(1) + ' ' + (y0 - A * Math.sin(a - ph)).toFixed(1); } return d; };
    return svg(640, 280,
      P('M50 ' + y0 + ' H600 M' + x0 + ' 30 V230', 'thin') +
      P(pts(0), 'thick c-l1') + P(pts(2 * Math.PI / 3), 'thick c-l2') + P(pts(4 * Math.PI / 3), 'thick c-l3') +
      [0, 120, 240, 360].map(a => T(x0 + W * a / 360, y0 + 16, a + '°', 'ts', 'middle') + P('M' + (x0 + W * a / 360) + ' ' + (y0 - 4) + ' V' + (y0 + 4), 'thin')).join('') +
      T(590, 124, 'ωt', 'ts', 'end') + T(x0 + 6, 40, 'u', 'ts') +
      P('M70 248 H98', 'thick c-l1') + T(106, 252, 'L1', 'tb') + P('M150 248 H178', 'thick c-l2') + T(186, 252, 'L2 (120° später)', 'tb') + P('M310 248 H338', 'thick c-l3') + T(346, 252, 'L3 (240° später)', 'tb') +
      T(590, 270, 'Zu jedem Zeitpunkt gilt: u1 + u2 + u3 = 0', 'ts', 'end'),
      'Drei um 120 Grad versetzte Sinusspannungen');
  };

  /* ---------- 10. Stern und Dreieck ---------- */
  E.sternDreieck = () => svg(660, 330,
    T(160, 22, 'Sternschaltung', 'tl', 'middle') + P('M160 150 L160 70', 'thick') + P('M160 150 L90 200', 'thick') + P('M160 150 L230 200', 'thick') + dot(160, 150) +
    P('M160 70 V48', 'thick c-l1') + P('M90 200 L72 216', 'thick c-l2') + P('M230 200 L248 216', 'thick c-l3') +
    T(172, 44, 'L1', 'tb') + T(52, 232, 'L2', 'tb') + T(250, 232, 'L3', 'tb') + T(172, 112, '230 V', 't') + T(98, 168, '230 V', 't', 'end') + T(226, 168, '230 V', 't') + T(172, 150, 'Sternpunkt', 'ts') +
    P('M90 200 H230', 'thin dash') + T(160, 192, '400 V', 'tb', 'middle') +
    T(160, 262, 'U_L = √3 · U_Str', 'tb', 'middle') + T(160, 280, 'I_L = I_Str', 'tb', 'middle') + T(160, 300, '(Netz 230/400 V: Strang liegt an 230 V)', 'ts', 'middle') +
    T(500, 22, 'Dreieckschaltung', 'tl', 'middle') + P('M500 60 L400 200 H600 Z', 'thick') +
    P('M500 60 V38', 'thick c-l1') + P('M400 200 L382 216', 'thick c-l2') + P('M600 200 L618 216', 'thick c-l3') + dot(500, 60) + dot(400, 200) + dot(600, 200) +
    T(512, 44, 'L1', 'tb') + T(362, 232, 'L2', 'tb') + T(620, 232, 'L3', 'tb') + T(430, 120, '400 V', 't', 'end') + T(570, 120, '400 V', 't') + T(500, 190, '400 V', 't', 'middle') +
    T(500, 262, 'U_L = U_Str', 'tb', 'middle') + T(500, 280, 'I_L = √3 · I_Str', 'tb', 'middle') + T(500, 300, '(Strang liegt an der vollen 400 V)', 'ts', 'middle'),
    'Sternschaltung und Dreieckschaltung mit Spannungen');

  /* ---------- 11. Motor-Klemmbrett ---------- */
  E.klemmbrett = () => {
    const board = (x, title, mode) => {
      const top = ['W2', 'U2', 'V2'], bot = ['U1', 'V1', 'W1'], xs = [x, x + 60, x + 120];
      let s = T(x + 60, 28, title, 'tl', 'middle') + R(x - 28, 44, 176, 112, 'fill-g', 8);
      if (mode === 'y') s += R(x - 20, 44, 160, 12, 'fill-o', 3); else xs.forEach(cx => { s += R(cx - 5, 62, 10, 74, 'fill-o', 3); });
      xs.forEach((cx, i) => { s += R(cx - 14, 62, 28, 24, 'fill-s', 4) + T(cx, 79, top[i], 'tb', 'middle') + R(cx - 14, 112, 28, 24, 'fill-s', 4) + T(cx, 129, bot[i], 'tb', 'middle'); });
      s += P('M' + xs[0] + ' 156 V200', 'thick c-l1') + P('M' + xs[1] + ' 156 V200', 'thick c-l2') + P('M' + xs[2] + ' 156 V200', 'thick c-l3') + T(xs[0], 218, 'L1', 'tb', 'middle') + T(xs[1], 218, 'L2', 'tb', 'middle') + T(xs[2], 218, 'L3', 'tb', 'middle');
      return s;
    };
    return svg(660, 300, board(60, 'Stern (Y)', 'y') + board(400, 'Dreieck (Δ)', 'd') +
      T(150, 250, 'Brücke waagerecht: W2–U2–V2', 't', 'middle') + T(490, 250, 'Brücken senkrecht: U1–W2, V1–U2, W1–V2', 't', 'middle') +
      T(330, 286, 'Außenleiter L1, L2, L3 liegen immer an U1, V1, W1.', 'ts', 'middle'),
      'Klemmbrett eines Drehstrommotors in Stern- und Dreieckschaltung');
  };

  /* ---------- 12. Netzformen ---------- */
  E.netz = type => {
    type = type || 'tns';
    const L =(y, c, x2) => P('M110 ' + y + ' H' + x2, 'thick ' + c);
    const x2 = 470;
    let s = R(20, 40, 90, 150, 'fill-b', 8) + T(65, 70, 'Quelle', 'tb', 'middle') + T(65, 86, '(Trafo)', 'ts', 'middle') +
      P('M65 120 V104 M65 120 L48 138 M65 120 L82 138', 'thin') + dot(65, 120) +
      L(60, 'c-l1', x2) + L(88, 'c-l2', x2) + L(116, 'c-l3', x2) + T(480, 64, 'L1', 'ts') + T(480, 92, 'L2', 'ts') + T(480, 120, 'L3', 'ts');
    s += R(470, 40, 150, 150, 'fill-s', 8) + T(545, 66, 'Verbraucher', 'tb', 'middle') + T(545, 82, '(Metallgehäuse)', 'ts', 'middle');
    const title = { tns: 'TN-S-Netz', tncs: 'TN-C-S-Netz', tnc: 'TN-C-Netz', tt: 'TT-Netz', it: 'IT-Netz' }[type];
    s = T(330, 24, title, 'tl', 'middle') + s;
    if (type === 'tns') {
      s += P('M110 150 H470', 'thick c-n') + pe('M110 176 H545 V190') + T(480, 148, 'N', 'ts') + T(480, 174, 'PE', 'ts') + P('M120 150 V176 M65 138 V210', 'thin') + dot(120, 150) + dot(120, 176) + earth(65, 212);
      s += T(330, 276, 'N und PE sind durchgehend getrennt. Das Gehäuse hängt am PE.', 't', 'middle') + T(330, 294, 'Beide treffen sich nur an der Quelle (Betriebserder).', 't', 'middle');
    } else if (type === 'tnc') {
      s += pen('M110 150 H545 V190') + T(480, 142, 'PEN', 'ts') + P('M65 138 V210', 'thin') + earth(65, 212);
      s += T(330, 276, 'Ein Leiter (PEN) ist Neutral- und Schutzleiter zugleich.', 't', 'middle') + T(330, 294, 'Wird er unterbrochen, kann das Gehäuse Spannung bekommen!', 'tb', 'middle');
    } else if (type === 'tncs') {
      s += pen('M110 150 H260') + P('M260 150 H470', 'thick c-n') + pe('M260 176 H545 V190') + P('M260 150 V176', 'thin') + dot(260, 150) + dot(260, 176) +
        T(185, 144, 'PEN', 'ts', 'middle') + T(370, 144, 'N', 'ts') + T(370, 170, 'PE', 'ts') + P('M65 138 V210', 'thin') + earth(65, 212) + T(260, 206, 'Hausanschluss: ab hier N und PE getrennt', 'ts', 'middle');
      s += T(330, 276, 'Im Netz ein PEN, im Gebäude N und PE getrennt (häufigster Fall).', 't', 'middle') + T(330, 294, 'Die Aufteilung darf nur einmal, am Hausanschluss, erfolgen.', 't', 'middle');
    } else if (type === 'tt') {
      s += P('M110 150 H470', 'thick c-n') + T(480, 148, 'N', 'ts') + P('M65 138 V210', 'thin') + earth(65, 212) + T(65, 250, 'Betriebserder', 'ts', 'middle') + P('M545 190 V212', 'c-pe thick') + earth(545, 212) + T(545, 250, 'Anlagenerder R_A', 'ts', 'middle') + P('M85 238 H525', 'thin dash') + T(305, 232, 'Erdreich', 'ts', 'middle');
      s += T(330, 276, 'Quelle und Anlage haben getrennte Erder. Der Fehlerstrom fließt durch das Erdreich.', 't', 'middle') + T(330, 294, 'Deshalb ist ein RCD zwingend nötig.', 'tb', 'middle');
    } else {
      s += R(190, 138, 56, 24, 'fill-w', 4) + T(218, 154, 'IMD', 'tb', 'middle') + P('M218 138 V116', 'thin') + P('M218 162 V210', 'thin') + earth(218, 212) + P('M545 190 V212', 'c-pe thick') + earth(545, 212) + T(545, 250, 'Anlagenerder', 'ts', 'middle') + T(65, 164, 'Sternpunkt', 'ts', 'middle') + T(65, 177, 'nicht geerdet', 'ts', 'middle') + T(218, 250, 'Isolationsüberwachung', 'ts', 'middle');
      s += T(330, 276, 'Sternpunkt isoliert. Ein erster Fehler löst keine Abschaltung aus, er wird gemeldet.', 't', 'middle') + T(330, 294, 'Einsatz, wo die Versorgung nicht ausfallen darf (z. B. OP-Saal).', 't', 'middle');
    }
    return svg(660, 310, s, 'Netzform ' + title);
  };
  E.netz_tns = () => E.netz('tns'); E.netz_tncs = () => E.netz('tncs'); E.netz_tnc = () => E.netz('tnc'); E.netz_tt = () => E.netz('tt'); E.netz_it = () => E.netz('it');

  /* ---------- 13. Transformator ---------- */
  E.trafo = () => {
    let coil1 = '', coil2 = '';
    for (let k = 0; k < 7; k++) { coil1 += '<ellipse class="ln ln-b" cx="190" cy="' + (98 + k * 14) + '" rx="28" ry="6"/>'; }
    for (let k = 0; k < 3; k++) { coil2 += '<ellipse class="ln c-n" cx="370" cy="' + (122 + k * 14) + '" rx="28" ry="6"/>'; }
    return svg(620, 300,
      R(160, 50, 240, 190, 'fill-g') + R(210, 90, 140, 110, 'fill-s') + coil1 + coil2 +
      P('M162 98 H110 V70 M162 182 H110 V210', 'ln-b') + C(80, 140, 22, 'fill-s') + T(80, 146, '~', 'tl', 'middle') + P('M80 118 V98 H110 M80 162 V182 H110', 'ln-b') +
      P('M398 122 H470 V140 M398 150 H470 V160', 'c-n') + C(500, 150, 24, 'fill-w') + P('M483 133 L517 167 M517 133 L483 167') + P('M470 140 H490 M470 160 H490', 'c-n') +
      P('M210 100 H350 V190 H210 Z', 'thin dash ln-b') + T(280, 148, 'Φ', 'tl', 'middle') +
      T(190, 20, 'Primärseite', 'tb', 'middle') + T(190, 37, 'N1 Windungen', 't', 'middle') + T(370, 20, 'Sekundärseite', 'tb', 'middle') + T(370, 37, 'N2 Windungen', 't', 'middle') +
      T(190, 262, 'U1, I1', 'tb', 'middle') + T(370, 262, 'U2, I2', 'tb', 'middle') + T(190, 290, 'U1 : U2 = N1 : N2', 'tb', 'middle') + T(430, 290, 'I1 : I2 = N2 : N1', 'tb', 'middle'),
      'Einphasen-Transformator mit Eisenkern und zwei Wicklungen');
  };

  /* ---------- 14. Leistungsdreieck ---------- */
  E.leistungsdreieck = () => svg(420, 250,
    P('M50 190 H320 V60 Z', 'fill-b') + P('M310 190 V180 H320', 'thin') + P('M84 190 a34 34 0 0 0 -12 -24', 'thin') + T(96, 182, 'φ', 'tl') +
    T(185, 212, 'P  Wirkleistung (W)', 'tb', 'middle') + T(332, 128, 'Q', 'tb') + T(332, 144, 'Blindleistung (var)', 't') + T(150, 110, 'S', 'tb', 'end') + T(150, 126, 'Scheinleistung (VA)', 't', 'end') + T(200, 238, 'cos φ = P : S      S² = P² + Q²', 'ts', 'middle'),
    'Leistungsdreieck mit Wirk-, Blind- und Scheinleistung');

  /* ---------- 14b. Weitere Lernbilder ---------- */
  const arr = (x, y, deg, c) => '<path class="fill-i ' + (c || '') + '" stroke="none" d="M0 0 l-10 -5 v10 z" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')"/>';
  const sq = (x, y, w, h, fill, rx) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"/>';

  E.kirchhoff = () => svg(660, 255,
    T(170, 18, 'Knotenregel', 'tl', 'middle') + T(485, 18, 'Maschenregel', 'tl', 'middle') +
    P('M30 50 L170 125 M30 200 L170 125 M170 125 L310 50 M170 125 L310 200', 'thick') + dot(170, 125) +
    arr(114, 95, 28.2) + arr(114, 155, -28.2) + arr(254, 80, -28.2) + arr(254, 170, 28.2) +
    T(30, 40, 'I_1 = 5 A', 'tb') + T(30, 224, 'I_2 = 3 A', 'tb') + T(310, 40, 'I_3 = 2 A', 'tb', 'end') + T(310, 224, 'I_4 = 6 A', 'tb', 'end') +
    T(170, 250, 'Zufluss = Abfluss: 5 A + 3 A = 2 A + 6 A', 't', 'middle') +
    P('M380 50 H590 V190 H380 M380 50 V118 M380 128 V190', 'thick') + P('M366 118 H394') + P('M373 128 H387') +
    R(460, 40, 80, 20, 'fill-s') + R(580, 90, 20, 60, 'fill-s') + R(460, 180, 80, 20, 'fill-s') +
    T(500, 32, '3 V', 'tb', 'middle') + T(612, 124, '4 V', 'tb') + T(500, 220, '5 V', 'tb', 'middle') + T(364, 126, '12 V', 'tb', 'end') +
    T(485, 130, 'ΣU = 0', 'tl', 'middle') + T(485, 250, '12 V − 3 V − 4 V − 5 V = 0', 't', 'middle'),
    'Knotenregel mit vier Strömen und Maschenregel mit Quelle und drei Verbrauchern');

  E.stromwirkung = () => {
    const px = v => 40 + 560 * (Math.log10(v) + 1) / 4;
    const zones = [[0.1, 0.5, '#cfe3d4', 'bis 0,5 mA: meist nicht spürbar'], [0.5, 10, '#f6e7a6', '0,5 bis 10 mA: Kribbeln, Loslassen noch möglich'], [10, 30, '#f5c07a', '10 bis 30 mA: Muskelverkrampfung, Loslassen schwer'], [30, 50, '#ee8f5a', '30 bis 50 mA: Atemstörung bis Atemstillstand möglich'], [50, 1000, '#d64545', 'ab 50 mA: Herzkammerflimmern möglich, lebensgefährlich']];
    let s = '', y = 130;
    zones.forEach(z => { s += sq(px(z[0]), 40, px(z[1]) - px(z[0]), 36, z[2]); });
    s += R(40, 40, 560, 36, 'thin');
    [0.1, 1, 10, 100, 1000].forEach(v => { s += P('M' + px(v).toFixed(1) + ' 76 V84', 'thin') + T(px(v).toFixed(1), 100, v < 1 ? '0,1 mA' : v + ' mA', 'ts', 'middle'); });
    [[30, 'RCD-Grenze 30 mA'], [230, '230 V an 1 kΩ: 230 mA']].forEach((m, i) => { s += P('M' + px(m[0]).toFixed(1) + ' 30 V76', 'thick c-red') + T(px(m[0]).toFixed(1), 22, m[1], 'tb', i ? 'middle' : 'end'); });
    zones.forEach((z, i) => { s += sq(40, y + i * 22 - 11, 14, 14, z[2], 3) + T(64, y + i * 22, z[3], 't'); });
    return svg(640, 260, s + T(40, 248, 'Richtwerte für Wechselstrom 50 Hz, abhängig von Dauer, Stromweg und Person.', 'ts'), 'Wirkung des elektrischen Stroms auf den Körper in Abhängigkeit von der Stromstärke');
  };

  E.fuenfRegeln = () => {
    const items = [['Freischalten', 'alle Pole trennen'], ['Gegen Wieder-', 'einschalten sichern'], ['Spannungsfreiheit', 'allpolig feststellen'], ['Erden und', 'kurzschließen'], ['Nachbarteile', 'abdecken']];
    const icon = [
      (x, y) => P('M' + (x - 26) + ' ' + (y + 12) + ' H' + (x - 8) + ' M' + (x + 8) + ' ' + (y + 12) + ' H' + (x + 26) + ' M' + (x - 8) + ' ' + (y + 12) + ' L' + (x + 6) + ' ' + (y - 6), 'thick'),
      (x, y) => R(x - 14, y, 28, 20, 'fill-g', 3) + P('M' + (x - 8) + ' ' + y + ' v-8 a8 8 0 0 1 16 0 v8', 'thick'),
      (x, y) => C(x, y + 10, 18, 'fill-s') + T(x, y + 16, 'V', 'tl', 'middle') + P('M' + (x + 14) + ' ' + (y + 24) + ' l12 12', 'thick'),
      (x, y) => earth(x, y - 4) + P('M' + (x - 22) + ' ' + (y + 28) + ' H' + (x + 22), 'thin dash c-red'),
      (x, y) => R(x - 24, y - 4, 48, 30, 'fill-o', 3) + P('M' + (x - 24) + ' ' + (y + 6) + ' H' + (x + 24) + ' M' + (x - 24) + ' ' + (y + 16) + ' H' + (x + 24), 'thin')];
    let s = '';
    items.forEach((it, i) => {
      const x = 20 + i * 134, cx = x + 62;
      s += R(x, 20, 124, 150, 'fill-s', 8) + '<circle class="ln fill-i" cx="' + cx + '" cy="20" r="14"/><text class="tb" x="' + cx + '" y="26" text-anchor="middle" style="fill:var(--paper,#fff)">' + (i + 1) + '</text>' +
        icon[i](cx, 56) + T(cx, 116, it[0], 'tb', 'middle') + T(cx, 134, it[1], 't', 'middle');
      if (i < 4) s += P('M' + (x + 124) + ' 95 H' + (x + 134), 'thin');
    });
    s += P('M640 192 H40', 'thin') + arr(40, 192, 180) + T(340, 214, 'Wieder einschalten: in umgekehrter Reihenfolge, Schlösser nur durch den, der sie angebracht hat.', 't', 'middle') + T(340, 234, 'Die Reihenfolge ist verbindlich. Keine Regel darf übersprungen werden.', 'tb', 'middle');
    return svg(700, 245, s, 'Die fünf Sicherheitsregeln in Reihenfolge');
  };

  E.ipcode = () => svg(640, 250,
    R(150, 20, 70, 70, 'fill-b', 8) + R(230, 20, 70, 70, 'fill-s', 8) + R(310, 20, 70, 70, 'fill-s', 8) +
    '<text class="tl" x="185" y="68" text-anchor="middle" style="font-size:30px">IP</text><text class="tl" x="265" y="68" text-anchor="middle" style="font-size:34px">5</text><text class="tl" x="345" y="68" text-anchor="middle" style="font-size:34px">4</text>' +
    P('M185 90 V120', 'thin') + P('M265 90 V120', 'thin') + P('M345 90 V120', 'thin') +
    T(185, 138, 'International', 'ts', 'middle') + T(185, 152, 'Protection', 'ts', 'middle') +
    T(265, 138, '1. Ziffer', 'tb', 'middle') + T(265, 154, 'Staub, Berührung', 't', 'middle') + T(265, 170, '(0 bis 6)', 'ts', 'middle') +
    T(345, 138, '2. Ziffer', 'tb', 'middle') + T(345, 154, 'Wasser', 't', 'middle') + T(345, 170, '(0 bis 9)', 'ts', 'middle') +
    [0, 1, 2, 3, 4, 5, 6, 7].map(k => '<circle class="fill-g" cx="' + (420 + (k % 4) * 12) + '" cy="' + (36 + Math.floor(k / 4) * 14) + '" r="2.5"/>').join('') + T(445, 80, 'Staub', 'ts', 'middle') +
    [0, 1, 2].map(k => '<path class="fill-i" stroke="none" d="M' + (520 + k * 22) + ' 30 q-8 14 0 18 q8 -4 0 -18 z" style="fill:var(--blue)"/>').join('') + T(552, 80, 'Wasser', 'ts', 'middle') +
    T(320, 205, 'Beispiel IP54: staubgeschützt und gegen Spritzwasser aus allen Richtungen geschützt.', 'tb', 'middle') +
    T(320, 226, 'Ein X heißt: nicht angegeben (z. B. IPX4). IP20 ist fingersicher, aber ohne Wasserschutz.', 't', 'middle'),
    'Aufbau des IP-Codes am Beispiel IP54');

  E.energienetz = () => {
    const lv = [['Kraftwerk', '', 16], ['Höchstspannung', '220 / 380 kV', 160], ['Hochspannung', '60 bis 110 kV', 304], ['Mittelspannung', '10 bis 30 kV', 448], ['Niederspannung', '400 / 230 V', 592]];
    let s = '';
    lv.forEach((l, i) => {
      const x = l[2], w = 108;
      s += R(x, 50, w, 70, i ? 'fill-s' : 'fill-b', 8) + T(x + w / 2, 80, l[0], 'tb', 'middle') + (l[1] ? T(x + w / 2, 100, l[1], 't', 'middle') : T(x + w / 2, 100, 'Windpark, PV', 'ts', 'middle'));
      if (i < 4) {
        const x1 = x + w, nx = lv[i + 1][2], mid = (x1 + nx) / 2;
        s += P('M' + x1 + ' 85 H' + (mid - 14) + ' M' + (mid + 14) + ' 85 H' + nx, 'thick') + '<circle class="ln" cx="' + (mid - 6) + '" cy="85" r="9"/><circle class="ln" cx="' + (mid + 6) + '" cy="85" r="9"/>';
      }
    });
    s += P('M700 85 H730', 'thick') + '<path class="ln" d="M730 85 l16 -14 l16 14 v26 h-32 z"/>' + T(746, 130, 'Haus', 'ts', 'middle') +
      T(390, 160, 'Zwischen den Ebenen stehen Transformatoren (Umspannwerk, Ortsnetzstation).', 't', 'middle') +
      T(390, 184, 'Hohe Spannung = kleiner Strom = kleine Verluste:  P_V = I² · R', 'tb', 'middle') +
      T(390, 206, 'Bei gleicher Leistung ist der Strom bei 20 kV rund 50-mal kleiner als bei 400 V, die Verluste 2500-mal.', 't', 'middle');
    return svg(780, 225, s, 'Spannungsebenen im Energieversorgungsnetz vom Kraftwerk bis zum Haus');
  };

  E.anlaufstrom = () => {
    const rows = [['Direktanlauf', 4, 8, 'etwa 4 bis 8 · I_N'], ['Stern-Dreieck', 1.3, 2.7, 'etwa ein Drittel davon'], ['Sanftanlauf', 2, 4, 'einstellbar, ca. 2 bis 4 · I_N'], ['Frequenzumrichter', 1, 1.5, 'etwa 1 bis 1,5 · I_N']];
    const px = v => 190 + v * 50;
    let s = '';
    for (let v = 0; v <= 8; v += 2) s += P('M' + px(v) + ' 30 V190', 'thin') + T(px(v), 208, v + ' · I_N', 'ts', 'middle');
    rows.forEach((r, i) => { const y = 40 + i * 40; s += T(180, y + 18, r[0], 'tb', 'end') + sq(px(r[1]), y, px(r[2]) - px(r[1]), 26, 'var(--blue)', 4) + T(px(r[2]) + 8, y + 18, r[3], 'ts'); });
    return svg(780, 225, s, 'Vergleich der Anlaufströme bei verschiedenen Anlassverfahren');
  };

  E.pruefablauf = () => {
    const st = [['Besichtigen', 'Sichtprüfung,', 'ohne Messgerät'], ['Erproben', 'Funktion prüfen:', 'RCD-Taste, Schalter'], ['Messen', 'PE, Isolation,', 'Schleife, RCD'], ['Protokoll', 'Ergebnis und', 'Fristen festhalten']];
    let s = '';
    st.forEach((it, i) => {
      const x = 20 + i * 155, cx = x + 60;
      s += R(x, 30, 120, 152, 'fill-s', 8) + '<circle class="ln fill-i" cx="' + (x + 14) + '" cy="30" r="13"/><text class="tb" x="' + (x + 14) + '" y="35" text-anchor="middle" style="fill:var(--paper,#fff)">' + (i + 1) + '</text>' + T(cx, 130, it[0], 'tb', 'middle');
      s += [
        () => C(cx, 70, 22, 'fill-w') + C(cx, 70, 8, 'fill-i') + P('M' + (cx - 34) + ' 70 q34 -30 68 0 q-34 30 -68 0', 'thin'),
        () => R(cx - 20, 52, 40, 36, 'fill-w', 4) + P('M' + (cx - 8) + ' 70 H' + (cx + 8) + ' M' + (cx + 2) + ' 62 L' + (cx + 10) + ' 70 L' + (cx + 2) + ' 78', 'thick'),
        () => '<path class="ln fill-w" d="M' + (cx - 28) + ' 88 a28 28 0 0 1 56 0 z"/>' + P('M' + cx + ' 88 L' + (cx + 14) + ' 66', 'thick c-red') + T(cx, 104, 'MΩ', 'ts', 'middle'),
        () => R(cx - 18, 46, 36, 46, 'fill-w', 3) + P('M' + (cx - 10) + ' 58 H' + (cx + 10) + ' M' + (cx - 10) + ' 68 H' + (cx + 10) + ' M' + (cx - 10) + ' 78 H' + (cx + 4), 'thin')][i]();
      if (i < 3) s += P('M' + (x + 120) + ' 95 H' + (x + 155), 'thick') + arr(x + 155, 95, 0);
    });
    st.forEach((it, i) => { const cx = 20 + i * 155 + 60; s += T(cx, 148, it[1], 't', 'middle'); s += T(cx, 164, it[2], 't', 'middle'); });
    return svg(640, 200, s, 'Ablauf einer Prüfung: Besichtigen, Erproben, Messen, Protokollieren');
  };

  E.schmelzsicherung = () => {
    let sand = '';
    for (let i = 0; i < 70; i++) sand += '<circle class="fill-g" cx="' + (150 + (i * 53) % 340) + '" cy="' + (76 + (i * 29) % 70) + '" r="2" opacity=".6"/>';
    return svg(660, 292,
      R(120, 60, 400, 100, 'fill-w', 6) + sand + sq(120, 60, 40, 100, 'var(--line2)', 4) + sq(480, 60, 40, 100, 'var(--line2)', 4) + R(120, 60, 400, 100, '', 6) +
      P('M70 110 H120 M520 110 H570', 'thick') + R(60, 98, 14, 24, 'fill-o', 2) + R(566, 98, 14, 24, 'fill-o', 2) +
      P('M160 110 L220 110 L230 96 L240 124 L250 96 L260 124 L270 110 L370 110 L380 96 L390 124 L400 96 L410 124 L420 110 L480 110', 'thick c-red') +
      '<circle class="ln" cx="320" cy="60" r="9" style="fill:var(--ok,#2e9d4a)"/>' +
      T(320, 40, 'Kennmelder', 'ts', 'middle') + P('M320 44 V50', 'thin') +
      P('M110 196 L138 150 M320 196 L320 128 M530 196 L500 160 M200 226 L240 122', 'thin') +
      T(110, 212, 'Kontaktkappe', 'ts', 'middle') + T(320, 212, 'Quarzsand löscht', 'ts', 'middle') + T(320, 226, 'den Lichtbogen', 'ts', 'middle') + T(540, 212, 'Gehäuse (Keramik)', 'ts', 'middle') + T(200, 242, 'Schmelzleiter mit Engstellen', 'ts', 'middle') +
      T(330, 280, 'Bei Überstrom schmilzt der Leiter an den Engstellen. Der Sand kühlt und löscht den Lichtbogen.', 't', 'middle'),
      'Aufbau einer Schmelzsicherung');
  };

  E.atom = () => {
    const sign = (x, y, s, sz) => '<text class="tb" font-size="' + sz + '" x="' + x + '" y="' + (y + sz * 0.35) + '" text-anchor="middle">' + s + '</text>';
    const el = (x, y) => C(x, y, 12, 'fill-b') + sign(x, y, '−', 18);
    const free = (x, y) => C(x, y, 6, 'fill-b') + P('M' + (x + 10) + ' ' + y + ' h18 m-6 -4 l6 4 l-6 4', 'thin');
    let s = T(170, 22, 'Ein Atom', 'tl', 'middle') +
      '<ellipse class="ln thin dash" cx="170" cy="160" rx="120" ry="70"/><ellipse class="ln thin dash" cx="170" cy="160" rx="70" ry="120"/>' +
      C(170, 160, 26, 'fill-w') + sign(170, 160, '+', 28) + el(290, 160) + el(50, 160) + el(170, 280) +
      T(170, 316, 'Kern (+) und Elektronen (−)', 't', 'middle') +
      T(530, 22, 'Leiter (z. B. Kupfer)', 'tb', 'middle') + R(390, 32, 280, 96, 'fill-s', 6);
    [425, 495, 565, 635].forEach(x => { s += C(x, 100, 13, 'fill-w') + sign(x, 100, '+', 18); });
    s += free(445, 58) + free(515, 76) + free(585, 58) + T(530, 148, 'Elektronen sind frei beweglich: Strom ist möglich', 't', 'middle') +
      T(530, 188, 'Isolator (z. B. Kunststoff)', 'tb', 'middle') + R(390, 198, 280, 96, 'fill-s', 6);
    [425, 495, 565, 635].forEach(x => { s += C(x, 246, 13, 'fill-w') + sign(x, 246, '+', 18) + C(x + 18, 232, 7, 'fill-b'); });
    s += T(530, 314, 'Elektronen sitzen fest: kein Strom', 't', 'middle');
    return svg(700, 330, s, 'Aufbau eines Atoms sowie Elektronen in einem Leiter und in einem Isolator');
  };

  /* ---------- 15. Schaltzeichen (kleine Symbole 64 x 44) ---------- */
  const sym = (inner, label) => '<svg class="sym" viewBox="0 0 64 44" width="64" height="44" role="img" aria-label="' + label + '">' + inner + '</svg>';
  E.sym_schliesser = () => sym(P('M4 32 H22 M22 32 L42 14 M44 32 H60'), 'Schließer');
  E.sym_oeffner = () => sym(P('M4 32 H22 M22 32 L44 14 M44 14 V32 H60'), 'Öffner');
  E.sym_taster = () => sym(P('M4 32 H22 M22 32 L42 14 M44 32 H60') + P('M32 22 V8 M26 8 H38', 'thin dash'), 'Taster');
  E.sym_spule = () => sym(P('M4 22 H18 M46 22 H60') + R(18, 8, 28, 28), 'Spule');
  E.sym_motor = () => sym(P('M4 22 H16') + C(32, 22, 16) + T(32, 21, 'M', 'tb', 'middle') + T(32, 33, '3~', 't', 'middle'), 'Motor');
  E.sym_lampe = () => sym(P('M4 22 H16 M48 22 H60') + C(32, 22, 16) + P('M21 11 L43 33 M43 11 L21 33'), 'Lampe');
  E.sym_sicherung = () => sym(P('M4 22 H60') + R(14, 14, 36, 16, 'fill-s'), 'Sicherung');
  E.sym_widerstand = () => sym(P('M4 22 H14 M50 22 H60') + R(14, 14, 36, 16), 'Widerstand');
  E.sym_kondensator = () => sym(P('M4 22 H27 M37 22 H60 M27 8 V36 M37 8 V36'), 'Kondensator');
  E.sym_spuleL = () => sym(P('M4 30 H10 a6 9 0 0 1 12 0 a6 9 0 0 1 12 0 a6 9 0 0 1 12 0 a6 9 0 0 1 12 0 H60'), 'Spule');
  E.sym_diode = () => sym(P('M4 22 H22 M42 22 H60 M22 8 V36 L42 22 Z M42 8 V36'), 'Diode');
  E.sym_led = () => sym(P('M4 28 H20 M40 28 H60 M20 14 V42 L40 28 Z M40 14 V42') + P('M30 8 L40 0 M38 12 L48 4', 'thin'), 'LED');
  E.sym_trafo = () => sym(C(25, 22, 13) + C(39, 22, 13) + P('M4 22 H12 M52 22 H60'), 'Transformator');
  E.sym_erde = () => sym(P('M32 4 V20 M14 20 H50 M21 27 H43 M28 34 H36'), 'Erde');
  E.sym_pe = E.sym_erde;
  E.sym_sk2 = () => sym(R(10, 6, 44, 32) + R(20, 14, 24, 16), 'Schutzklasse II');
  E.sym_sk3 = () => sym(P('M32 3 L59 22 L32 41 L5 22 Z') + T(32, 27, 'III', 'tb', 'middle'), 'Schutzklasse III');
})(typeof window !== 'undefined' ? window : globalThis);
