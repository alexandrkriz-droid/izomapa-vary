// Bazénové centrum Karlovy Vary, Západní 1816 (Tuhnice, u KV Areny). Modelář: modelar-j.
// Laser bez bodů (stavba je novější než mračno DMP 1G), výšky odhadem z fotek Commons 02, 03 (SZ průčelí od parkoviště
// a JZ konec za Halou míčových sportů) a z ortofota ČÚZK (tvar a barva střech, technika).
// Hmota: dlouhá nízká hala z béžového plechu s okny v červených rámech, bílá plechová střecha s hřebenem podél delší osy
// (t ≈ 5, na SZ straně strmější a přetažená nad průčelí jako závětří na sloupech), uprostřed vyšší blok s rovnou šedou
// střechou, nahoře obložený červeným plechem, s technikou; jižní přístavek k venkovnímu bazénu se sedlem napříč.
// Venkovní bazén, terasa a parkoviště nejsou součástí modelu. Žádné nápisy ani loga.
// Rámec G: s podél delší osy (+s = SV konec se vstupem, −s = JZ konec), t napříč (+t = SZ k parkovišti, −t = JV k bazénu);
// souřadnice natvrdo v rámu z jsonu přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.ramec(M.data.ram.x - OX, M.data.ram.y - OY, M.g, M.data.ram.a), D = K.dno;
  const BEZ = '#d3ccb9', BEZ_TM = '#b9b2a0', PLECH = '#c6c9c8', STR = '#d2d4d0', STR_TM = '#bfc1be', SOKL = '#7d7e7b';
  const CERV = '#b4553f', CERV_RAM = '#a8463a', SKLO = '#3b4652', SEDA = '#8d8c87', TECH = '#b4b8ba', TECH_TM = '#8f9497';

  // ---------- výška střechy (nad M.g) ----------
  const HR = 7.6, TR = 5, kSZ = 0.244, kJV = 0.12;                 // hřeben podél s v t = 5
  const AS0 = -9.6, AS1 = 11.3, AT = -3.5, ASR = 1.0, AHR = 7.0, AHE = 5.6;   // jižní přístavek: hřeben napříč v s = 1
  const kA = (AHR - AHE) / (AS1 - ASR);
  const hKridlo = (t) => (t >= TR ? HR - kSZ * (t - TR) : HR - kJV * (TR - t));
  const hPristavek = (s) => AHR - kA * Math.abs(s - ASR);
  const hStr = (s, t) => (s > AS0 + 0.05 && s < AS1 - 0.05 && t < AT ? hPristavek(s) : hKridlo(t));

  // ---------- půdorys (z jsonu, v rámu G) ----------
  const P = K.ccw([[40.43, 16.98], [13.11, 17.09], [13.25, 19.38], [-9.61, 19.43], [-9.62, 17.24], [-40.43, 17.35],
    [-40.43, -14.96], [-9.66, -15.09], [-9.65, -19.42], [11.34, -19.37], [11.34, -11.43], [40.41, -11.61]]);

  // ---------- zdi: béžový plech dole, světlý plech nahoře až pod střechu ----------
  const Z1 = 4.0;
  for (const e of K.hrany(G, P)) {
    // rozdělit hranu v místech zlomu střechy (hřeben t = 5, hřeben přístavku s = 1)
    const us = [0, 1];
    const d = [e.B[0] - e.A[0], e.B[1] - e.A[1]];
    if (Math.abs(d[1]) > 1e-6) { const u = (TR - e.A[1]) / d[1]; if (u > 0.01 && u < 0.99) us.push(u); }
    if (Math.abs(d[0]) > 1e-6 && e.A[1] < AT && e.B[1] < AT) { const u = (ASR - e.A[0]) / d[0]; if (u > 0.01 && u < 0.99) us.push(u); }
    us.sort((a, b) => a - b);
    const mid = [(e.A[0] + e.B[0]) / 2 - e.n[0] * 0.3, (e.A[1] + e.B[1]) / 2 - e.n[1] * 0.3];
    const vPr = mid[0] > AS0 && mid[0] < AS1 && mid[1] < AT;
    const h = (q) => (vPr ? hPristavek(q[0]) : hKridlo(q[1]));
    for (let k = 0; k + 1 < us.length; k++) {
      const a = [e.A[0] + d[0] * us[k], e.A[1] + d[1] * us[k]], b = [e.A[0] + d[0] * us[k + 1], e.A[1] + d[1] * us[k + 1]];
      const ha = h(a), hb = h(b);
      K.quad('X', G, [...a, D], [...b, D], [...b, 0.5], [...a, 0.5], SOKL);
      K.quad('X', G, [...a, 0.5], [...b, 0.5], [...b, Math.min(Z1, ha)], [...a, Math.min(Z1, ha)], BEZ);
      if (ha > Z1 + 0.05 || hb > Z1 + 0.05) K.quad('X', G, [...a, Z1], [...b, Z1], [...b, hb], [...a, ha], PLECH);
      // lemování okapu / štítu
      const o = [e.n[0] * 0.08, e.n[1] * 0.08];
      K.quad('X', G, [a[0] + o[0], a[1] + o[1], ha - 0.35], [b[0] + o[0], b[1] + o[1], hb - 0.35], [b[0] + o[0], b[1] + o[1], hb + 0.08], [a[0] + o[0], a[1] + o[1], ha + 0.08], STR_TM);
    }
    // okna v červených rámech (jako na SZ průčelí na fotce 03)
    if (e.L < 6) continue;
    if (e.n[1] > 0.9) K.okna(G, e.A, e.B, { rady: [[0.9, 3.3]], rozestup: 5.2, sirka: 2.6, okraj: 2.0, sklo: SKLO, ram: CERV_RAM, ramS: 0.14, parapet: false, sviti: 0.35 });
    else if (e.n[1] < -0.9) K.okna(G, e.A, e.B, { rady: [[0.7, 3.5]], rozestup: 3.4, sirka: 2.8, okraj: 1.5, sklo: SKLO, ram: CERV_RAM, ramS: 0.14, parapet: false, sviti: 0.35 });
    else K.okna(G, e.A, e.B, { rady: [[1.0, 3.2]], rozestup: 4.6, sirka: 2.2, okraj: 2.5, sklo: SKLO, ram: CERV_RAM, ramS: 0.14, parapet: false, sviti: 0.3 });
  }

  // ---------- střechy ----------
  const pl = (s0, s1, t0, t1, col) => K.quad('R', G, [s0, t0, hStr(s0, t0)], [s1, t0, hStr(s1, t0)], [s1, t1, hStr(s1, t1)], [s0, t1, hStr(s0, t1)], col);
  const pS = 0.15;
  // JZ křídlo (bazénová hala)
  pl(-40.43 - pS, -9.6, TR, 17.35 + pS, STR_TM); pl(-40.43 - pS, -9.6, -14.96 - pS, TR, STR);
  // SV křídlo; na SZ straně střecha přetažená nad závětří až k t = 19
  pl(11.3, 40.43 + pS, TR, 19.0, STR_TM); pl(11.3, 40.43 + pS, -11.6 - pS, TR, STR);
  // střední část: pás před vyšším blokem a za ním
  pl(-9.6, 11.3, 13.5, 19.43 + pS, STR_TM); pl(-9.6, 11.3, -3.5, TR, STR); pl(-9.6, 11.3, TR, 13.5, STR_TM);
  // jižní přístavek: sedlo napříč (hřeben v s = 1)
  for (const [s0, s1, c] of [[AS0, ASR, STR], [ASR, AS1, STR_TM]]) {
    K.quad('R', G, [s0, -19.42 - pS, hPristavek(s0)], [s1, -19.42 - pS, hPristavek(s1)], [s1, AT, hPristavek(s1)], [s0, AT, hPristavek(s0)], c);
  }
  // štít přístavku nad JV stěnou
  K.tri('X', G, [AS0, -19.42, AHE], [AS1, -19.42, AHE], [ASR, -19.42, AHR], PLECH);
  // sloupy závětří pod přetaženou střechou SV křídla (fotka 03)
  for (let s = 15.5; s < 40; s += 5.8) K.box(G, s - 0.2, s + 0.2, 18.4, 18.8, D, hKridlo(18.6), '#e7e4dc');

  // ---------- střední vyšší blok: rovná šedá střecha, nahoře červený plech ----------
  const B0 = -9.3, B1 = 11.5, C0 = -3.5, C1 = 13.5, HB = 10.0;
  K.box(G, B0, B1, C0, C1, 4.5, HB, CERV, { top: SEDA });
  K.box(G, B0 - 0.12, B1 + 0.12, C0 - 0.12, C1 + 0.12, HB - 0.25, HB + 0.12, '#dcdcd8', { top: SEDA });
  const BP = [[B0, C0], [B1, C0], [B1, C1], [B0, C1]];
  for (let i = 0; i < 4; i++) K.okna(G, BP[i], BP[(i + 1) % 4], { rady: [[7.6, 9.0]], rozestup: 5.5, sirka: 2.4, okraj: 2.5, sklo: '#7b8186', ram: null, parapet: false, sviti: 0.1 });
  // technika na bloku a světlíky na křídlech (podle ortofota)
  const tech = (s, t, a, b, v) => K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, HB, HB + v, TECH, { top: TECH_TM });
  tech(-7.4, 10.6, 2.6, 2.0, 1.4); tech(-7.6, 3.2, 1.0, 4.2, 1.1); tech(-2.0, 4.6, 1.3, 1.3, 0.8); tech(2.4, 7.2, 1.3, 1.3, 0.8); tech(7.2, 4.2, 1.3, 1.3, 0.8);
  for (const [s, t] of [[33.5, 12.5], [33.5, 8.0], [17.5, 15.2]]) K.box(G, s - 0.7, s + 0.7, t - 0.7, t + 0.7, hKridlo(t) - 0.1, hKridlo(t) + 0.45, '#e2e3df');
}
