// Autobusové nádraží (terminál u Dolního nádraží, Západní). Samostatná stavba od 31. várky (dřív součást modelu dolního nádraží).
// Podle fotek Commons 06, 07, 08 (přístřešky a ostrůvky), 09 (kiosek, zastřešené schodiště u haly), 04 a 10 (galerie podél ulice),
// ortofota ČÚZK (poloha ostrůvků, kiosku, schodišť, členění stříšek na moduly) a laseru (galerie ~8,8 m).
// - 7 přístřešků na jižním ostrůvku (7,7 × 4,6 m): stříška z obloukových modulů (válcová skořepina, osa podél nástupiště),
//   zelená ocelová konstrukce se středovými sloupy a rameny, zadní prosklená stěna a boční panel, lavička;
// - 3 úzké přístřešky na severní straně (u parkoviště), konzolové od zadní stěny, souvislá řada oblouků;
// - ostrůvky a chodníky (nízké betonové desky s obrubníkem), kiosek „Trafika“ na jižním ostrůvku;
// - dvě zastřešená schodiště na galerii u západní fasády haly (mimo data, podle ortofota a fotky 09);
// - jižní galerie podél ulice (budova aeac76cf): ochoz se zábradlím a stříška na sloupech (převzato z modelu dolního nádraží).
// Hala 858e9d86 (včetně podjezdu pod ní) patří modelu karlovy-vary-dolni-nadrazi.
export default function (M, K) {
  // souřadnice: místní = světové + (M.ram − M.data.ram); rámce jsou pevné ve světových souřadnicích
  const ox = M.ram.x - M.data.ram.x, oy = M.ram.y - M.data.ram.y;
  const R = K.ramec(85 + ox, 1729 + oy, M.g, 0.150);              // rámec nástupišť: +s k východu podél ostrůvků, +t k severu
  const ZH = -15.97;                                                // výška terénu haly dolního nádraží (M.g jejího modelu)
  const G = K.ramec(152.6 + ox, 1749.38 + oy, ZH, -3.0932 + 0.093); // rámec haly (jako v modelu dolního nádraží): +s k západu, +t k jihu

  const ZEL = '#3e5a4b', ZEL2 = '#33493d', STR = '#d9d4c2', STR_SPOD = '#b9b4a4', SKLO = '#8c9ca4', PANEL = '#959c9e';
  const BETON = '#b8b5ad', DLAZBA = '#a8a49b', OBRUB = '#c4c1b8', ZABR = '#5b6166', PLECH = '#b4b7b8', SEDA = '#8d9194';
  const dvoj = (F, A, B, h0, h1, col) => {                          // tenká deska viditelná z obou stran (A, B = [s, t])
    K.quad('X', F, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
    K.quad('X', F, [...B, h0], [...A, h0], [...A, h1], [...B, h1], col);
  };

  // ---------- ostrůvky a chodníky: deska 0,15 m nad terénem po úsecích, ať sleduje svah ----------
  const VYS = 0.15;
  const pas = (F, s0, s1, t0, t1) => {
    const n = Math.max(1, Math.round((s1 - s0) / 4));
    const hh = (s, t) => K.vyskaF(F, s, t);
    for (let i = 0; i < n; i++) {
      const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n;
      const p = [[a, t0], [b, t0], [b, t1], [a, t1]].map(([s, t]) => [s, t, hh(s, t)]);
      K.quad('X', F, ...p.map(([s, t, h]) => [s, t, h + VYS]), DLAZBA, [0, 1, 1, 0]);
      K.quad('X', F, [a, t0, p[0][2] - 0.4], [b, t0, p[1][2] - 0.4], [b, t0, p[1][2] + VYS], [a, t0, p[0][2] + VYS], OBRUB);   // jižní obrubník
      K.quad('X', F, [b, t1, p[2][2] - 0.4], [a, t1, p[3][2] - 0.4], [a, t1, p[3][2] + VYS], [b, t1, p[2][2] + VYS], OBRUB);   // severní
      if (i === 0) K.quad('X', F, [a, t1, p[3][2] - 0.4], [a, t0, p[0][2] - 0.4], [a, t0, p[0][2] + VYS], [a, t1, p[3][2] + VYS], OBRUB);
      if (i === n - 1) K.quad('X', F, [b, t0, p[1][2] - 0.4], [b, t1, p[2][2] - 0.4], [b, t1, p[2][2] + VYS], [b, t0, p[1][2] + VYS], OBRUB);
    }
  };
  pas(R, -71, 59, -3.0, 2.9);          // jižní ostrůvek (nástupiště se 7 přístřešky a kioskem)
  pas(R, -50, -17, 12.6, 18.3);        // severní chodník u trávníku (přístřešek edacee23)
  pas(R, -14, 21, 14.4, 18.2);         // severní ostrůvek u parkoviště (a14a3aec, 31aba006)

  // ---------- přístřešky nástupišť (budovy „shelter“ z dat) ----------
  // obloukový modul stříšky: válcová plocha přes šířku W (osa podél s), okap he, vzepětí v
  const modul = (F, s0, s1, t0, t1, he, v) => {
    const n = 6, W = t1 - t0, h = (t) => he + v * (1 - ((2 * (t - t0) / W) - 1) ** 2), tl = 0.1;
    for (let k = 0; k < n; k++) {
      const ta = t0 + W * k / n, tb = t0 + W * (k + 1) / n, ha = h(ta), hb = h(tb);
      K.quad('R', F, [s0, ta, ha], [s1, ta, ha], [s1, tb, hb], [s0, tb, hb], STR);
      K.quad('X', F, [s0, tb, hb - 0.03], [s1, tb, hb - 0.03], [s1, ta, ha - 0.03], [s0, ta, ha - 0.03], STR_SPOD);
      K.quad('X', F, [s0, tb, hb - tl], [s0, ta, ha - tl], [s0, ta, ha], [s0, tb, hb], ZEL);    // zelený obloukový rám na čelech
      K.quad('X', F, [s1, ta, ha - tl], [s1, tb, hb - tl], [s1, tb, hb], [s1, ta, ha], ZEL);
    }
    K.box(F, s0, s1, t0 - 0.05, t0 + 0.05, he - 0.16, he + 0.01, ZEL);                        // okapové nosníky
    K.box(F, s0, s1, t1 - 0.05, t1 + 0.05, he - 0.16, he + 0.01, ZEL);
  };
  const shelters = M.budovy.filter((b) => b.p.length === 4 && Math.abs(polyA(b.p)) < 60);
  for (const b of shelters) {
    const P = b.p, cx = P.reduce((a, q) => a + q[0], 0) / 4, cy = P.reduce((a, q) => a + q[1], 0) / 4;
    // delší hrana určuje směr; natočit, ať +s míří k východu (jako rámec R)
    let best = null;
    for (let i = 0; i < 4; i++) { const A = P[i], B = P[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (!best || L > best.L) best = { L, a: Math.atan2(B[1] - A[1], B[0] - A[0]) }; }
    let ang = best.a; if (Math.cos(ang - R.a) < 0) ang += Math.PI;
    const F = K.ramec(cx, cy, M.g, ang);
    const st = P.map(([x, y]) => F.st(x, y)), L = Math.max(...st.map((q) => q[0])) - Math.min(...st.map((q) => q[0]));
    const W = Math.max(...st.map((q) => q[1])) - Math.min(...st.map((q) => q[1]));
    const tR = R.st(cx, cy)[1], zad = tR > 8 ? 1 : -1;                // zadní stěna na straně od vozovky (sever u severní řady, jih u jižní)
    const hg = K.vyskaF(F, 0, 0) + VYS, s0 = -L / 2, s1 = L / 2, w2 = W / 2;
    const siroky = W > 3.5;
    const he = hg + (siroky ? 2.65 : 2.5), v = siroky ? 0.55 : 0.32;
    const n = Math.max(1, Math.round(L / (siroky ? 2.6 : 2.2))), dl = L / n;
    for (let i = 0; i < n; i++) modul(F, s0 + i * dl + 0.04, s0 + (i + 1) * dl - 0.04, -w2, w2, he, v);
    if (siroky) {
      // středové sloupy s rameny („deštník“) pod každým druhým spojem modulů
      for (let i = 0; i <= n; i++) {
        if (n > 1 && (i === 0 || i === n)) continue;
        const s = n === 1 ? 0 : s0 + i * dl;
        K.box(F, s - 0.09, s + 0.09, -0.09, 0.09, hg - 0.3, he + v - 0.05, ZEL2);
        for (const sg of [-1, 1]) K.tram(F, [s, 0, he - 0.75], [s, sg * (w2 - 0.12), he - 0.08], 0.1, 0.1, ZEL2);
        K.koule(F, s + 0.25, 0, he - 0.85, 0.18, '#e8e4d6');                                    // kulová lampa pod stříškou
      }
      // zadní prosklená stěna (prostřední část) a boční panel na západním konci
      const tz = zad * (w2 - 0.2);
      dvoj(F, [s0 + 0.9, tz], [s1 - 0.9, tz], hg + 0.12, he - 0.25, SKLO);
      dvoj(F, [s0 + 0.25, tz], [s0 + 0.25, tz - zad * 1.9], hg + 0.12, he - 0.3, PANEL);
      for (const s of [s0 + 0.9, s1 - 0.9]) K.box(F, s - 0.05, s + 0.05, tz - 0.05, tz + 0.05, hg, he - 0.1, ZEL2);
      K.box(F, s0 + 1.2, s1 - 1.2, tz - zad * 0.55 - 0.2, tz - zad * 0.55 + 0.2, hg + 0.42, hg + 0.48, '#6b5a48');   // lavička
    } else {
      // úzký přístřešek: sloupy u zadní stěny, ramena ke přední hraně, souvislá prosklená zadní stěna
      const tz = zad * (w2 - 0.2);
      for (let i = 0; i <= n; i++) {
        const s = Math.min(s1 - 0.15, Math.max(s0 + 0.15, s0 + i * dl));
        K.box(F, s - 0.08, s + 0.08, tz - 0.08, tz + 0.08, hg - 0.3, he + v * 0.6, ZEL2);
        K.tram(F, [s, tz, he - 0.55], [s, -zad * (w2 - 0.1), he - 0.06], 0.09, 0.09, ZEL2);
      }
      dvoj(F, [s0 + 0.15, tz + zad * 0.06], [s1 - 0.15, tz + zad * 0.06], hg + 0.12, he - 0.2, SKLO);
      K.box(F, s0 + 0.8, s1 - 0.8, tz - zad * 0.45 - 0.17, tz - zad * 0.45 + 0.17, hg + 0.42, hg + 0.48, '#6b5a48');
    }
    // označník nástupiště (sloupek s cedulkou) na straně vozovky
    const tp = -zad * (w2 + 0.4);
    K.box(F, s0 + 0.3, s0 + 0.38, tp - 0.04, tp + 0.04, hg, hg + 2.9, '#9a9ea0');
    K.box(F, s0 + 0.2, s0 + 0.48, tp - 0.3, tp + 0.3, hg + 2.9, hg + 3.6, '#eceee9');
  }

  // ---------- kiosek „Trafika“ na jižním ostrůvku (mezi přístřešky 9349d22d a 5ca47635; fotky 06, 09, ortofoto) ----------
  {
    const s0 = 42.6, s1 = 47.4, t0 = -2.1, t1 = 2.5, hg = K.vyskaF(R, 45, 0.2) + VYS, h1 = hg + 2.75;
    K.box(R, s0, s1, t0, t1, hg - 0.3, h1, '#a5a9ab', { top: '#6e7173' });                   // šedé plechové stěny
    K.box(R, s0 - 0.12, s1 + 0.12, t0 - 0.12, t1 + 0.12, h1 - 0.45, h1 + 0.05, '#8e4440', { top: '#6e7173' });   // tlumeně červený pás pod střechou
    K.okna(R, [s0, t1], [s0, t0], { rady: [[hg + 0.9, hg + 2.05]], pocet: 1, sirka: 2.8, sklo: '#4b5866', ram: null, parapet: false });
    K.okna(R, [s1, t1], [s0, t1], { rady: [[hg + 0.9, hg + 2.05]], pocet: 2, sirka: 1.5, sklo: '#4b5866', ram: null, parapet: false });
  }

  // ---------- zastřešená schodiště na galerii u západní fasády haly (rámec haly G: s = 0 je západní líc haly) ----------
  for (const [t0, t1] of [[5.9, 10.5], [19.8, 24.3]]) {
    const sA = 8.6, sB = 0.4, hA = K.vyskaF(G, sA, (t0 + t1) / 2), HG = 4.5;   // pata schodiště a podesta v úrovni galerie
    const tm = (t0 + t1) / 2, w = 1.6;
    // rameno schodiště (šikmá deska, rezavě hnědé stupně) a podesta
    K.quad('X', G, [sA, tm - w, hA + 0.05], [sA, tm + w, hA + 0.05], [sB + 1.6, tm + w, HG], [sB + 1.6, tm - w, HG], '#8a5a3c');
    K.quad('X', G, [sB + 1.6, tm - w, HG - 0.3], [sB + 1.6, tm + w, HG - 0.3], [sA, tm + w, hA - 0.2], [sA, tm - w, hA - 0.2], '#7d7a73');
    K.box(G, sB, sB + 1.6, tm - w, tm + w, HG - 0.3, HG, BETON, { top: '#8e8f8f' });
    for (const t of [tm - w, tm + w]) {                                                       // boční zábradlí
      K.quad('X', G, [sA, t, hA + 1.0], [sB, t, HG + 1.0], [sB, t, HG + 0.9], [sA, t, hA + 0.9], ZABR);
      K.quad('X', G, [sB, t, HG + 1.0], [sA, t, hA + 1.0], [sA, t, hA + 0.9], [sB, t, HG + 0.9], ZABR);
    }
    // pultová plechová střecha stoupající k hale, na čtyřech sloupcích
    const hr0 = hA + 3.2, hr1 = HG + 2.6;
    K.quad('R', G, [sA + 0.4, t1, hr0], [sA + 0.4, t0, hr0], [sB, t0, hr1], [sB, t1, hr1], '#9a9ea1');
    K.quad('X', G, [sB, t1, hr1 - 0.12], [sB, t0, hr1 - 0.12], [sA + 0.4, t0, hr0 - 0.12], [sA + 0.4, t1, hr0 - 0.12], '#74787b');
    K.quad('X', G, [sA + 0.4, t0, hr0 - 0.35], [sA + 0.4, t1, hr0 - 0.35], [sA + 0.4, t1, hr0], [sA + 0.4, t0, hr0], PLECH);   // čelní lem
    for (const t of [t0, t1]) {
      const sg = t === t0 ? 1 : -1;
      K.quad('X', G, [sA + 0.4, t, hr0 - 0.35], [sB, t, hr1 - 0.35], [sB, t, hr1], [sA + 0.4, t, hr0], PLECH);
      K.quad('X', G, [sB, t, hr1 - 0.35], [sA + 0.4, t, hr0 - 0.35], [sA + 0.4, t, hr0], [sB, t, hr1], PLECH);
      for (const s of [sA, 1.2]) K.box(G, s - 0.1, s + 0.1, t + sg * 0.15 - 0.1, t + sg * 0.15 + 0.1, K.vyskaF(G, s, t) - 0.3, hr0 + (hr1 - hr0) * (sA + 0.4 - s) / (sA + 0.4 - sB) - 0.1, SEDA);
    }
  }

  // ---------- jižní galerie podél ulice (budova aeac76cf; s −18,5..26,6, t 25,4..31,2 v rámci haly) ----------
  // ochoz na úrovni galerie haly (~4,6 m) se zábradlím, nad ním dlouhá stříška na sloupech (fotky 04 vlevo a 10, laser 8,8 m)
  {
    const HD = 4.6;
    K.box(G, -18.5, 26.6, 25.6, 31.0, HD - 0.9, HD, PLECH, { top: '#8e8f8f' });               // deska ochozu se stříbrným plechovým čelem
    dvoj(G, [-18.5, 30.95], [26.6, 30.95], HD, HD + 1.0, '#9fb0b8');                             // prosklené zábradlí
    K.box(G, -18.5, 26.6, 30.9, 31.05, HD + 1.0, HD + 1.08, ZABR);
    K.box(G, -18.5, 26.6, 25.4, 31.2, 8.0, 8.4, '#c9c7c0', { top: '#bdbcb7' });                // stříška
    K.box(G, -18.5, 26.6, 31.2, 31.25, 7.85, 8.4, PLECH);
    for (let s = -15; s < 26; s += 6) {
      K.box(G, s - 0.18, s + 0.18, 30.4, 30.76, HD, 8.0, ZABR);
      K.box(G, s - 0.3, s + 0.3, 27.9, 28.5, K.vyskaF(G, s, 28.2) - 0.3, HD - 0.9, BETON);
    }
    K.box(G, 26.6, 28.2, 25.6, 31.0, K.vyskaF(G, 27.4, 28.3) - 0.3, HD - 0.9, BETON, { top: '#8e8f8f' });   // západní opěra / schody k ulici
  }

  function polyA(P) { let s = 0; for (let i = 0; i < P.length; i++) { const [x0, y0] = P[i], [x1, y1] = P[(i + 1) % P.length]; s += x0 * y1 - x1 * y0; } return s / 2; }
}
