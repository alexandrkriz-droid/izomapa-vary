// Kolmá 632, největší dům dolní jižní řady: tmavě šedá střecha, do ulice řada devíti úzkých vikýřů se světlými plechovými
// lemy, do dvora skupiny menších vikýřů (2 + 3 + 1). Západní štít béžový se zaslepeným oknem, bílý komín u hřebene.
// Podle fotek 020, 184, ortofota a několika bodů DMP 1G (hřeben kolem 430,5, okap ulice 426,2 m n. m., ulice 409–412,5 m);
// laser dům většinou minul, výšky jsou doplněné podle sousedů 784 a 753. Spodní řady dvorních oken jsou odhad.
export default function (M, K) {
  const O = [1724.73, 984.98], Q = [1706.43, 980.0], HREBEN = 5.6;
  const PROF = [[0, 26.45], [5.6, 30.5], [12.65, 25.9]];
  const STR = '#4b5057', STR2 = '#565a60', TASKY = false, PATRO = 3.65, OSA = 2.1, RIMSA = '#b9a985', OKAP = '#a5a7a8';
  const ZED = { ulice: '#b9a57f', dvur: '#cdbfa5', V: '#d3c6ae', Z: '#d3c6ae' };
  // ---------- společné pomůcky řady (stejné v modelech 166–604) ----------
  // Rámec G: s podél uliční čáry od SV rohu k SZ, t dovnitř (k jihu), h = nadmořská výška − 400 m; celá řada má stejný převod
  // (výška v mapě = m n. m. − 383,3), takže převýšení střech sousedů odpovídá laseru.
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]), Z = 16.7;
  const G = K.svet.sub(O[0] - OX, O[1] - OY, ANG, Z - M.g), DNO = K.dno - (Z - M.g) - 1;
  const P = K.ccw(K.doRamu(G, M.budovy[0].p)).map(([s, t]) => [s, Math.abs(t) < 0.05 ? 0 : t]);
  const SKLO = '#3b4552', BILA = '#ece6d8';
  const hr = (t) => {                                                 // výška střechy nad hloubkou t podle profilu z laseru
    let i = 0; while (i < PROF.length - 2 && t > PROF[i + 1][0]) i++;
    const [a, ha] = PROF[i], [b, hb] = PROF[i + 1]; return ha + (hb - ha) * (t - a) / (b - a);
  };
  const lomy = PROF.slice(1, -1).map((q) => q[0]);
  const strana = (A, B) => (Math.max(A[1], B[1]) < 0.3 ? 'ulice' : Math.abs(B[1] - A[1]) > 2 * Math.abs(B[0] - A[0]) ? ((A[1] < B[1]) === false ? 'V' : 'Z') : 'dvur');
  // zdi až pod střechu (štíty vyjdou z profilu), barva podle strany; zed.Z smí být funkce (t) kvůli dvoubarevnému štítu
  for (let i = 0; i < P.length; i++) {
    const A = P[i], B = P[(i + 1) % P.length], st = strana(A, B), us = [0, 1];
    for (const t of lomy) { const u = (t - A[1]) / (B[1] - A[1]); if (u > 0.001 && u < 0.999) us.push(u); }
    us.sort((a, b) => a - b);
    const b = (u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u];
    for (let k = 0; k + 1 < us.length; k++) {
      const p = b(us[k]), q = b(us[k + 1]), col = typeof ZED[st] === 'function' ? ZED[st]((p[1] + q[1]) / 2) : ZED[st];
      K.quad('X', G, [...p, DNO], [...q, DNO], [...q, hr(q[1]) - 0.04], [...p, hr(p[1]) - 0.04], col);
    }
  }
  // střecha přesně nad půdorysem: lichoběžníky mezi zlomy profilu a rohy půdorysu, u ulice přesah 0,35 m
  {
    const ts = [...new Set([...P.map((q) => q[1]), ...lomy].map((t) => +t.toFixed(3)))].sort((a, b) => a - b);
    const sm = PROF.map((q) => q[1]), aw = TASKY ? [1, G.P(0, 0, Math.max(...sm))[1], G.P(0, 0, Math.min(...sm))[1], 0] : [0, 0, 0, 0];
    for (let i = 0; i + 1 < ts.length; i++) {
      const ta = ts[i], tb = ts[i + 1], tm = (ta + tb) / 2, kr = [];
      if (tb - ta < 0.01) continue;
      for (let j = 0; j < P.length; j++) { const A = P[j], B = P[(j + 1) % P.length]; if ((A[1] > tm) !== (B[1] > tm)) kr.push((t) => A[0] + (B[0] - A[0]) * (t - A[1]) / (B[1] - A[1])); }
      kr.sort((a, b) => a(tm) - b(tm));
      for (let j = 0; j + 1 < kr.length; j += 2) {
        const l = kr[j], r = kr[j + 1], t0 = ta < 0.05 ? -0.35 : ta;
        K.quad('R', G, [l(t0), t0, hr(t0)], [r(t0), t0, hr(t0)], [r(tb), tb, hr(tb)], [l(tb), tb, hr(tb)], tm > HREBEN ? (STR2 || STR) : STR, aw);
      }
    }
  }
  const ram = (A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));          // rámec zdi, ven je −t
  // okna ulice a dvora: patra odměřená od okapu dolů, jen nad terénem mapy
  const zem = (A, B) => Math.max(...[0.05, 0.5, 0.95].map((u) => K.vyskaF(G, A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u)));
  for (let i = 0; i < P.length; i++) {
    const A = P[i], B = P[(i + 1) % P.length], st = strana(A, B), len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if ((st !== 'ulice' && st !== 'dvur') || len < 1.9) continue;
    const ok = Math.min(hr(A[1]), hr(B[1])), z = zem(A, B), rady = [], W = ram(A, B);
    for (let h = ok - 1.0 - 1.9; h > z + 0.7; h -= PATRO) rady.push([h, h + 1.9]);
    const n = Math.max(1, Math.round(len / (st === 'ulice' ? OSA : OSA * 1.12))), poz = Array.from({ length: n }, (_, k) => len * (k + 0.5) / n);
    K.okna(G, A, B, { pozice: poz, pocet: n, sirka: 1.0, rady, sklo: SKLO, ram: BILA, ramS: 0.12, parapet: st === 'ulice', pricle: BILA });
    K.box(W, 0, len, -0.25, 0.02, ok - 0.32, ok - 0.05, st === 'ulice' ? RIMSA : OKAP);
    if (st === 'ulice') {
      K.box(W, 0, len, -0.1, 0.02, ok - 1 - 2 * PATRO + 1.3, ok - 1 - 2 * PATRO + 1.55, RIMSA);
      K.dvere(G, A, B, len * (Math.floor(n / 2) + 0.5) / n, 1.3, K.vyskaF(G, L / 2, -0.5) + 2.5, { h0: K.vyskaF(G, L / 2, -0.5) - 0.3, barva: '#5a4232', ram: RIMSA, ramS: 0.2, od: 0.12 });
    }
  }
  // vikýř: k = −1 do ulice, +1 do dvora; čelo v hloubce t, šířka w, výška čela v nad střechou
  const vikyr = (k, s, t, w, v, zed, stre, o = {}) => {
    const F = k < 0 ? G.sub(s, t) : G.sub(s, t, Math.PI), h0 = hr(t), sk = Math.abs(hr(t - k * 1.0) - h0) || 0.5, d = Math.min(o.d ?? 9, v / sk + 0.1), h = h0 + v;
    K.box(F, -w / 2, w / 2, 0, d, h0 - 0.35, h, zed);
    if (o.typ === 'sedlo') K.sedlo(F, -w / 2, w / 2, 0, d + w * 0.3 / sk, h, w * 0.3, stre, { osa: 't', presah: 0.1, stit: zed, tasky: false });
    else K.quad('R', F, [-w / 2 - 0.12, -0.2, h + 0.03], [w / 2 + 0.12, -0.2, h + 0.03], [w / 2 + 0.12, d + 0.25, h + 0.16], [-w / 2 - 0.12, d + 0.25, h + 0.16], stre);
    const n = o.n ?? 1, poz = Array.from({ length: n }, (_, i) => w * (i + 0.5) / n);
    K.okna(F, [-w / 2, 0], [w / 2, 0], { pozice: poz, pocet: n, sirka: o.okno ?? w * 0.62, rady: [[h0 + 0.2, h - 0.15]], sklo: SKLO, ram: o.ram === undefined ? BILA : o.ram, ramS: 0.07, parapet: false });
  };
  const komin = (s, t, ws, wt, top, col, hl) => { K.box(G, s - ws / 2, s + ws / 2, t - wt / 2, t + wt / 2, hr(t) - wt, top, col); K.box(G, s - ws / 2 - 0.07, s + ws / 2 + 0.07, t - wt / 2 - 0.07, t + wt / 2 + 0.07, top, top + 0.18, hl || K.sv(col, 0.75)); };
  const svetlik = (s, t, w = 0.75, d = 1.0) => { const a = t - d / 2, b = t + d / 2; K.quad('X', G, [s - w / 2, a, hr(a) + 0.07], [s + w / 2, a, hr(a) + 0.07], [s + w / 2, b, hr(b) + 0.07], [s - w / 2, b, hr(b) + 0.07], '#56677a'); };
  // ---------- dům ----------
  for (let i = 0; i < 9; i++) vikyr(-1, 1.9 + i * 1.93, 0.8, 1.25, 1.55, '#8d9398', '#676d74', { typ: 'sedlo', okno: 0.75 });
  for (const [s, t] of [[15.4, 11.0], [13.2, 11.0], [10.3, 9.7], [8.5, 9.7], [6.6, 9.7], [1.2, 9.7]]) vikyr(1, s, t, 1.3, 1.25, '#8d9398', '#5f646b', { typ: 'sedlo', okno: 0.75 });
  K.okna(G, [L, 0], [17.52, 12.59], { pozice: [9.6], pocet: 1, sirka: 1.15, rady: [[24.2, 26.3]], sklo: '#dad9d3', ram: '#efece4', ramS: 0.12, parapet: false });
  komin(17.6, 5.4, 0.8, 1.7, 31.6, '#e9e5da'); komin(10.4, 5.3, 0.6, 1.1, 31.5, '#dcd8cd'); komin(4.2, 5.3, 0.6, 1.1, 31.5, '#dcd8cd');
  for (const [s, t] of [[14.8, 7.6], [12.0, 7.4], [7.4, 7.4], [4.2, 8.2]]) svetlik(s, t, 0.6, 1.0);
}
