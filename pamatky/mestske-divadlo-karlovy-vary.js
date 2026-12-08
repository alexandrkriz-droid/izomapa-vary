// Městské divadlo Karlovy Vary (Nová louka 22), Fellner & Helmer 1884–1886. Model podle fotek z Commons (letecký snímek 01,
// průčelí a boky 06, 09, 10, pohlednice), ortofota a laseru DMP 1G.
// Rámec K.F: +s = k SSZ (hlavní průčelí s arkádovou lodžií a schodištěm), −s = k JJV (jevištní dům u svahu),
// +t = k ZJZ (bok do úzké ulice, k divákovi mapy), −t = k VSV (bok k parkovišti).
// Výšky nad M.g podle laseru: boky a foyer s římsou ~14,5 m, mansardy ~18–19 m, jehlan nad hledištěm ~22 m,
// jevištní dům římsa ~21,5 m, plochý vršek mansardy ~26 m.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e2d4ab', RIMSA = '#efe7cf', SOKL = '#c9b98e', BRID = '#4e555d', BRID2 = '#596169', PLECH = '#8e959a';
  const SKLO = '#4a5666', SKLO2 = '#2e3640', DVERE = '#5a3a28', ZLATO = '#cdb26a', SOCHA = '#d9d2bf';
  const E = 14.5;

  const pas = (G, A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', G, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h), Q(B, 0, h), Q(B, od, h), Q(A, od, h), K.sv(col, 0.8));
  };
  const rect = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  // oválné okno (oeil-de-boeuf) na zdi A -> B v místě u, výška h
  const oval = (G, A, B, u, h, rw, rh, col = SKLO) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const P = (x, z, k) => [A[0] + d[0] * (u + x) + n[0] * k, A[1] + d[1] * (u + x) + n[1] * k, h + z];
    for (let i = 0; i < 10; i++) {
      const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2;
      K.tri('X', G, P(0, 0, 0.05), P(Math.cos(a0) * rw, Math.sin(a0) * rh, 0.05), P(Math.cos(a1) * rw, Math.sin(a1) * rh, 0.05), col, [0.4, 1, 0, 0]);
      K.quad('X', G, P(Math.cos(a0) * rw, Math.sin(a0) * rh, 0.07), P(Math.cos(a1) * rw, Math.sin(a1) * rh, 0.07), P(Math.cos(a1) * rw * 1.3, Math.sin(a1) * rh * 1.3, 0.07), P(Math.cos(a0) * rw * 1.3, Math.sin(a0) * rh * 1.3, 0.07), RIMSA);
    }
  };
  // mansarda se zaoblenými (vypouklými) plochami – typická pro F&H: profil dolní části jako čtvrtoblouk
  const mansardaObl = (G, s0, s1, t0, t1, h, v1, k, v2, col, horni, o = {}) => {
    const p = o.presah ?? 0.35, prof = [[0, 0], [0.12, 0.35], [0.35, 0.68], [0.65, 0.9], [1, 1]];
    const aw = [1, G.P(0, 0, h + v1)[1], G.P(0, 0, h)[1], 0];
    const C = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], D = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const pt = (i, q) => { const [a, b] = prof[q], kk = -p + (k + p) * a; return [C[i][0] - D[i][0] * kk, C[i][1] - D[i][1] * kk, h + v1 * b]; };
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; for (let q = 0; q < prof.length - 1; q++) K.quad('R', G, pt(i, q), pt(j, q), pt(j, q + 1), pt(i, q + 1), col, aw); }
    if (v2 > 0) K.valba(G, s0 + k, s1 - k, t0 + k, t1 - k, h + v1, v2, horni, { presah: 0.05, tasky: false });
    else K.deska(G, rect(s0 + k, s1 - k, t0 + k, t1 - k), h + v1, horni, { buf: 'R' });
    // hřebenáč / lem nahoře
    K.rimsa(G, rect(s0 + k, s1 - k, t0 + k, t1 - k), h + v1 - 0.05, 0.2, 0.08, PLECH);
  };

  // ===== 1) spodní hmota po půdorysu z dat (boky s arkádami, foyer, boční křídla jeviště) =====
  const P = K.pudorys(0, F, 0.35);
  K.hranol(F, P, K.dno, 0.9, SOKL, { vicko: false });
  K.hranol(F, P, 0.9, E, ZED, { vicko: false });
  K.deska(F, P, E - 0.05, '#6c7076', { buf: 'R' });
  K.rimsa(F, P, 5.0, 0.4, 0.2, RIMSA);
  K.rimsa(F, P, E - 0.8, 0.8, 0.55, RIMSA);
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.5) continue;
    const sm = (e.A[0] + e.B[0]) / 2, vid = e.divak > -0.1;
    if (sm > 16) continue;                                                     // čelo pavilonu zvlášť
    K.pasy(F, e.A, e.B, 0.9, 4.9, 0.6, K.sv(ZED, 0.9));
    if (sm < -9) {                                                            // boční křídla u jeviště: obyčejná okna
      K.okna(F, e.A, e.B, { rady: [[1.6, 3.6], [6.6, 8.9], [10.2, 12.2]], rozestup: 2.8, sirka: 1.1, sklo: SKLO, ram: vid ? RIMSA : null, ramS: 0.14, parapet: false });
      continue;
    }
    // boky hlediště a foyeru: v přízemí oblouková okna/vstupy, v patře velká oblouková okna (arkády, foto 09)
    K.okna(F, e.A, e.B, { rady: [[1.2, 3.6]], rozestup: 3.6, sirka: 1.7, oblouk: 'pul', sklo: SKLO2, ram: vid ? RIMSA : null, ramS: 0.22, parapet: false });
    K.okna(F, e.A, e.B, { rady: [[6.4, 10.0]], rozestup: 3.6, sirka: 2.0, oblouk: 'pul', sklo: SKLO, ram: vid ? RIMSA : null, ramS: 0.25, parapet: false, pricle: vid });
    if (vid && e.L > 5) {
      const n = Math.floor((e.L - 1) / 3.6) + 1, poz = Array.from({ length: n }, (_, i) => (e.L - (n - 1) * 3.6) / 2 + (i - 0.5) * 3.6).filter((u) => u > 0.4 && u < e.L - 0.4);
      K.pilastry(F, e.A, e.B, poz, 0.5, 0.25, 5.4, E - 0.8, RIMSA);
    }
  }

  // ===== 2) jevištní dům (vysoký, mansarda s oválnými vikýři a plochým plechovým vrškem; foto 01, 06) =====
  {
    const s0 = -19.5, s1 = -9.0, t0 = -10.1, t1 = 10.3, H = 21.5;
    const Pj = rect(s0, s1, t0, t1);
    K.hranol(F, Pj, K.dno, H, ZED, { vicko: false });
    K.rimsa(F, Pj, H - 0.8, 0.8, 0.5, RIMSA);
    K.rimsa(F, Pj, E - 0.8, 0.6, 0.35, RIMSA);
    for (const e of K.hrany(F, Pj)) {
      const vid = e.divak > -0.1;
      K.okna(F, e.A, e.B, { rady: [[15.6, 17.8]], rozestup: 3.4, sirka: 1.2, sklo: SKLO, ram: vid ? RIMSA : null, ramS: 0.14, parapet: false, okraj: 1.5 });
      if (vid) { const n = Math.max(2, Math.round(e.L / 4)); for (let i = 0; i < n; i++) oval(F, e.A, e.B, e.L * (i + 0.5) / n, 19.6, 0.7, 0.5); }
      if (vid) K.pilastry(F, e.A, e.B, [0.4, e.L - 0.4], 0.8, 0.3, E, H - 0.8, RIMSA);
    }
    mansardaObl(F, s0, s1, t0, t1, H, 3.4, 1.6, 1.0, BRID, PLECH);
    for (const [s, t, a] of [[-14.2, t1 + 0.35, 0], [-14.2, t0 - 0.35, Math.PI], [s1 + 0.35, -4.5, -Math.PI / 2], [s1 + 0.35, 4.5, -Math.PI / 2]]) {
      const G = F.sub(s, t, a);
      K.rotace(G, 0, -0.35, H + 0.6, [[0.85, 0], [0.85, 0.9], [0.6, 1.4], [0.05, 1.6]], 8, BRID2, { buf: 'R' });
      oval(G, [0.9, 0.45], [-0.9, 0.45], 0.9, H + 0.95, 0.45, 0.35);
    }
    // nárožní komínky / vázy (foto 01)
    for (const [s, t] of [[s0 + 0.5, t0 + 0.5], [s1 - 0.5, t0 + 0.5], [s1 - 0.5, t1 - 0.5], [s0 + 0.5, t1 - 0.5]]) {
      K.box(F.sub(s, t), -0.4, 0.4, -0.4, 0.4, H, H + 2.6, RIMSA);
      K.koule(F, s, t, H + 2.6, 0.35, BRID2);
    }
  }

  // ===== 3) hlediště: mansarda kolem dokola a jehlan s křížem hřebenů a lucernou (foto 01) =====
  {
    const s0 = -9.0, s1 = 12.0, t0 = -10.6, t1 = 11.2;
    K.hranol(F, rect(s0, s1, t0, t1), E - 0.2, E + 0.6, ZED, { vicko: false });
    mansardaObl(F, s0, s1, t0, t1, E + 0.6, 3.0, 1.7, 0, BRID, BRID2);
    // oválné vikýře v mansardě k bokům
    for (const tt of [t0 - 0.1, t1 + 0.1]) for (const s of [-4.5, 1.5, 7.5]) {
      const G = F.sub(s, tt + (tt > 0 ? -0.9 : 0.9), tt > 0 ? 0 : Math.PI);
      K.box(G, -0.75, 0.75, -0.8, 0, E + 0.9, E + 2.6, RIMSA);
      oval(G, [0.75, 0], [-0.75, 0], 0.75, E + 1.75, 0.45, 0.4);
      K.rotace(G, 0, -0.4, E + 2.6, [[0.85, 0], [0.5, 0.35], [0.05, 0.5]], 6, BRID2, { buf: 'R' });
    }
    // jehlan nad hledištěm: hřebeny do kříže, vrchol ~22 m
    const cs = 1.0, ct = 0.3, hj = E + 3.6;
    K.jehlan(F, cs, ct, 9.0 * Math.SQRT2, 0.6, hj, 22.0, 4, BRID, { rot: Math.PI / 4 });
    // čtyři trojúhelníkové štítky (vikýřové plochy) v ose stran, jak je vidět na leteckém snímku
    for (const [dx, dy, a] of [[9.0, 0, 0], [-9.0, 0, Math.PI], [0, 9.0, Math.PI / 2], [0, -9.0, -Math.PI / 2]]) {
      const G = F.sub(cs + dx * 0.55, ct + dy * 0.55, a);
      K.sedlo(G, -2.2, 2.6, -2.6, 2.6, hj + 0.4, 2.0, BRID2, { osa: 's', presah: 0.1, valba: [0, 2.2], stit: K.sv(PLECH, 1.05), tasky: false });
    }
    K.valec(F, cs, ct, 0.9, 21.6, 22.8, 8, PLECH);
    K.jehlan(F, cs, ct, 1.15, 0.05, 22.8, 23.6, 8, BRID2);
    K.box(F.sub(cs, ct), -0.05, 0.05, -0.05, 0.05, 23.6, 25.0, ZLATO);
  }

  // ===== 4) hlavní průčelí: pavilon s arkádovou lodžií, balustráda se sousošími, mansarda s oválnými vikýři (foto 01, 10) =====
  {
    const s0 = 15.8, s1 = 19.5, t0 = -6.5, t1 = 8.9, H = 15.2;
    const Pp = rect(s0, s1, t0, t1);
    K.hranol(F, Pp, K.dno, 0.9, SOKL, { vicko: false });
    K.hranol(F, Pp, 0.9, H, ZED, { vicko: '#6c7076' });
    const A = [s1, t0], B = [s1, t1];                                       // čelo (vnějšek = +s)
    K.pasy(F, A, B, 0.9, 5.2, 0.6, K.sv(ZED, 0.9));
    K.okna(F, A, B, { rady: [[0.6, 4.2]], pocet: 3, sirka: 2.4, okraj: 4.0, oblouk: 'pul', sklo: DVERE, ram: RIMSA, ramS: 0.3, parapet: false, sviti: 0.8 });
    K.okna(F, A, B, { rady: [[6.6, 10.6]], pocet: 3, sirka: 2.6, okraj: 3.9, oblouk: 'pul', sklo: SKLO2, ram: RIMSA, ramS: 0.3, parapet: false, sviti: 0.6 });
    K.balustrada(F, [s1 + 0.25, t0 + 3], [s1 + 0.25, t1 - 3], 5.6, 0.8, RIMSA, { krok: 0.5 });
    K.pilastry(F, A, B, [0.7, 2.6, 4.4, 7.7, 11.0, 12.8, 14.7], 0.7, 0.4, 5.6, H - 0.9, RIMSA);
    K.pilastry(F, A, B, [0.7, 2.6, 4.4, 7.7, 11.0, 12.8, 14.7], 0.8, 0.3, 0.9, 5.2, K.sv(RIMSA, 0.95));
    for (const [a, b] of [[[s1, t1], [s0, t1]], [[s0, t0], [s1, t0]]]) {   // boky pavilonu
      K.okna(F, a, b, { rady: [[6.6, 10.6]], pocet: 1, sirka: 1.6, oblouk: 'pul', sklo: SKLO, ram: RIMSA, ramS: 0.25, parapet: false });
    }
    K.rimsa(F, Pp, 5.2, 0.45, 0.3, RIMSA);
    K.rimsa(F, Pp, H - 0.9, 0.9, 0.6, RIMSA);
    // balustráda na římse a sousoší na nárožích
    K.balustrada(F, [s1 + 0.3, t0 + 0.4], [s1 + 0.3, t1 - 0.4], H, 1.0, RIMSA, { krok: 0.55 });
    for (const t of [t0 + 1.0, t1 - 1.0]) {
      K.box(F.sub(s1 - 0.3, t), -0.8, 0.8, -0.8, 0.8, H, H + 1.2, RIMSA);
      K.socha(F, s1 - 0.5, t - 0.35, H + 1.2, 2.2, SOCHA, { ruka: true });
      K.socha(F, s1 - 0.2, t + 0.45, H + 1.2, 1.7, SOCHA);
    }
    // markýza nad hlavním vstupem (foto 01)
    K.box(F, s1, s1 + 1.4, 0.2, 2.6, 4.4, 4.7, BRID2);
    // mansarda pavilonu s třemi oválnými vikýři (čelo) a plochým vrškem
    mansardaObl(F, s0 - 6.2, s1 - 0.6, t0 + 0.3, t1 - 0.3, H + 0.3, 3.4, 1.8, 1.4, BRID, BRID2);
    for (const t of [t0 + 4.4, 1.2, t1 - 4.4]) {
      const G = F.sub(s1 - 1.0, t, -Math.PI / 2);
      K.box(G, -0.8, 0.8, -0.9, 0, H + 0.8, H + 2.6, RIMSA);
      oval(G, [0.8, 0], [-0.8, 0], 0.8, H + 1.7, 0.5, 0.45);
      K.rotace(G, 0, -0.45, H + 2.6, [[0.9, 0], [0.55, 0.35], [0.05, 0.55]], 6, BRID2, { buf: 'R' });
    }
    // předložené schodiště k náměstí (foto 01, 09)
    K.schody(F.sub(s1, 0, 0), 2.6, 0, t0 - 1.5, t1 + 1.5, K.dno, 0.6, 4, '#bdb39e');
  }

  // ===== 5) boky foyeru: nárožní rizality s mansardovými báněmi (foto 09: vyšší nároží u průčelí) =====
  for (const [s, t] of [[13.0, 10.6], [13.0, -9.3]]) {
    K.box(F, s - 2.8, s + 2.8, t - 1.6, t + 1.6, E - 0.4, E + 1.2, ZED);
    mansardaObl(F, s - 2.8, s + 2.8, t - 1.6, t + 1.6, E + 1.2, 2.6, 1.1, 0, BRID, PLECH, { presah: 0.25 });
  }
}
