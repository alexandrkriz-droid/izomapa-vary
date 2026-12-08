// Tržní kolonáda, Karlovy Vary (Fellner & Helmer 1883, bílá vyřezávaná dřevěná). Modelář: modelar-f.
// Rámec K.F: +s = SV (konec u Zámecké věže / Vřídla), −s = JZ (čelo ke kameře mapy), +t = SZ (zadní stěna
// u svahu), −t = JV (otevřená arkáda do ulice Tržiště). Terén klesá od JZ k SV (~4 m), proto tři části s vlastní
// podlahou a okapem. Podle fotek z Commons (01, 05, 07, 08, 10), ortofota a laseru DMP 1G (hřebeny ~7,8 m).
export default function (M, K) {
  const F = K.F;
  const BILA = '#efede6', VNITREK = '#d6cfbf', STRECHA = '#8c9792', SOKL = '#a29d93', CERV = '#8e6658', TMAVA = '#a9a294';

  const orez = (P, s0, s1) => {
    const clip = (Q, k, lo) => {
      const out = [];
      for (let i = 0; i < Q.length; i++) {
        const a = Q[i], b = Q[(i + 1) % Q.length], ia = lo ? a[0] >= k : a[0] <= k, ib = lo ? b[0] >= k : b[0] <= k;
        if (ia) out.push(a);
        if (ia !== ib) { const u = (k - a[0]) / (b[0] - a[0]); out.push([k, a[1] + (b[1] - a[1]) * u]); }
      }
      return out;
    };
    return clip(clip(P, s0, true), s1, false);
  };
  // vyřezávaný vlys s oblouky mezi sloupy na hraně A -> B (vnějšek vpravo): vršek he, pata oblouků hs, vrchol hc
  const vlys = (A, B, hs, hc, he, nb, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), w = L / nb, p = [[0, he], [L, he], [L, hs]];
    for (let k = nb - 1; k >= 0; k--) for (let j = 1; j <= 6; j++) { const u = (k + 1) * w - w * j / 6; p.push([u, hs + (hc - hs) * Math.sin(Math.PI * j / 6)]); }
    K.profil(F, A, B, p, 0.22, col, { od: 0.02 });
  };
  const arkada = (A, B, fl, he, col, zabradli = true) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 1.2) return;
    const nb = Math.max(1, Math.round(L / 2.3)), hs = he - 1.55, hc = he - 0.45;
    vlys(A, B, hs, hc, he, nb, col);
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nr = [d[1], -d[0]];
    for (let k = 0; k <= nb; k++) {
      const u = L * k / nb, s = A[0] + d[0] * u + nr[0] * 0.13, t = A[1] + d[1] * u + nr[1] * 0.13;
      K.valec(F, s, t, 0.13, fl, hs, 6, col);
      K.box(F.sub(s, t), -0.22, 0.22, -0.22, 0.22, hs - 0.25, hs, col);
      K.box(F.sub(s, t), -0.2, 0.2, -0.2, 0.2, fl, fl + 0.35, CERV);
    }
    if (zabradli) {
      const A2 = [A[0] + nr[0] * 0.13, A[1] + nr[1] * 0.13], B2 = [B[0] + nr[0] * 0.13, B[1] + nr[1] * 0.13];
      K.balustrada(F, A2, B2, fl, 0.85, col, { krok: 0.55, sokl: true });
    }
  };

  const P = K.pudorys(0, F, 0.35);
  // části: [s0, s1, podlaha, okap, výška střechy, osa střechy t]
  const casti = [
    { s0: -30, s1: -11.05, fl: 2.4, he: 6.6, v: 2.4, t0: -3.0, t1: 4.4 },
    { s0: -11.05, s1: 12.45, fl: 0.4, he: 5.4, v: 2.6, t0: -5.2, t1: 4.2 },
    { s0: 12.45, s1: 30, fl: -0.9, he: 4.4, v: 3.2, t0: -6.4, t1: 6.4 },
  ];
  for (const c of casti) {
    const Q = orez(P, c.s0, c.s1);
    K.hranol(F, Q, K.dno, c.fl, SOKL, { vicko: '#b9b3a6' });
    K.hranol(F, K.odsad(Q, -1.5), c.fl, c.he, VNITREK, { vicko: false });      // zadní stěna a stín uvnitř haly
    for (const e of K.hrany(F, Q)) {
      const ms = (e.A[0] + e.B[0]) / 2;
      if (Math.abs(e.A[0] - e.B[0]) < 0.05 && ((Math.abs(ms - c.s0) < 0.1 && c.s0 > -29) || (Math.abs(ms - c.s1) < 0.1 && c.s1 < 29))) continue;   // řez mezi částmi
      const zad = e.n[1] > 0.75;                                                // zadní stěna k SZ: plná
      if (zad) { K.quad('X', F, [...e.A, c.fl], [...e.B, c.fl], [...e.B, c.he], [...e.A, c.he], K.sv(BILA, 0.95)); continue; }
      arkada(e.A, e.B, c.fl, c.he, BILA, true);
    }
    K.rimsa(F, Q, c.he - 0.05, 0.25, 0.25, BILA);
    // střecha: sedlová podél s, vyřezávané bílé štíty na koncích
    const tm = (c.t0 + c.t1) / 2;
    K.sedlo(F, Math.max(c.s0, -29.3), Math.min(c.s1, 29.3), c.t0, c.t1, c.he + 0.2, c.v, STRECHA, { presah: 0.6, stit: BILA, tasky: false, valba: c.s1 > 29 ? [0, 2.2] : [0, 0] });
  }
  // čelní štít JZ (k divákovi): bílý vyřezávaný štít s velkým obloukem a lemováním
  {
    const c = casti[0], A = [-29.25, 4.4], B = [-29.25, -3.0];
    K.stit(F, A, B, c.he + 0.2, c.v + 0.2, BILA, 'troj', { tl: 0.3, od: 0.1, lem: '#f7f6f1' });
    K.okna(F, A, B, { pocet: 1, sirka: 3.6, rady: [[c.fl + 0.1, c.he - 1.2]], oblouk: 'pul', sklo: TMAVA, ram: BILA, ramS: 0.25, parapet: false, sviti: 0, od: 0.12 });
  }
  // příčné štíty do Tržiště (−t): hlavní vstup uprostřed vyšší, menší nad krajními částmi
  const pricny = (sc, w, c, dv, tFront) => {
    const he = c.he + dv;
    K.sedlo(F, sc - w / 2, sc + w / 2, tFront, (c.t0 + c.t1) / 2, he, c.v + 0.6, STRECHA, { osa: 't', presah: 0.5, stit: BILA, tasky: false });
    const A = [sc - w / 2, tFront], B = [sc + w / 2, tFront];
    K.stit(F, A, B, he, c.v + 0.6, BILA, 'troj', { tl: 0.3, od: 0.6, lem: '#f7f6f1' });
    vlys([sc - w / 2, tFront - 0.05], [sc + w / 2, tFront - 0.05], c.fl + 1.2, he - 0.6, he, 1, BILA);
    for (const s of [sc - w / 2 + 0.25, sc + w / 2 - 0.25]) K.box(F.sub(s, tFront + 0.2), -0.3, 0.3, -0.3, 0.3, c.fl, he, BILA);
  };
  pricny(-1.0, 6.2, casti[1], 1.4, -5.45);
  pricny(-20.0, 5.0, casti[0], 0.4, -3.05);
  pricny(19.5, 5.0, casti[2], 0.4, -6.0);
}
