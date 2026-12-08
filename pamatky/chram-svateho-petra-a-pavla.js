// Pravoslavný chrám sv. Petra a Pavla, Karlovy Vary (1893–97, G. Wiedermann, ruský sloh). Modelář: modelar-f.
// Rámec K.F: +s = VSV (apsida a malá předsíň se stanovou stříškou), −s = ZJZ (zvonice se stanovou střechou),
// +t = SSZ (zahrada), −t = JJV (strana k divákovi mapy spolu s čelem zvonice).
// Podle fotek z Commons (01 bok od SSZ, 04/07 průčelí a jih, 05 předsíň), ortofota (pět zlatých bání) a laseru DMP 1G.
export default function (M, K) {
  const F = K.F;
  const ZED = '#ece5d3', ZED2 = '#e3dbc6', LEM = '#f6f2e8', MODRA = '#8ea9c3', MODRAS = '#9db6cd', SOKL = '#8d8a84';
  const ZLATO = '#c9a64e', STAN = '#4d5562', SKLO = '#3e4b5a';

  // ---------- pomocné ----------
  // ořez polygonu na pás s0 ≤ s ≤ s1 (Sutherland–Hodgman)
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
  // cibulová báň: střed (s, t), poloměr r, od h, výška v (bez špice)
  const cibule = (s, t, r, h, v, col, n = 12) => K.rotace(F, s, t, h, [[r * 0.78, 0], [r * 0.98, v * 0.14], [r * 1.0, v * 0.3], [r * 0.86, v * 0.5], [r * 0.55, v * 0.7], [r * 0.24, v * 0.86], [r * 0.08, v]], n, col, { buf: 'X' });
  // pravoslavný kříž (svislý trám, dvě příčky a šikmá spodní)
  const kriz = (s, t, h, v) => {
    const G = F.sub(s, t, 0), q = 0.06;
    K.box(G, -q, q, -q, q, h, h + v, ZLATO);
    K.box(G, -q, q, -v * 0.32, v * 0.32, h + v * 0.66, h + v * 0.72, ZLATO);
    K.box(G, -q, q, -v * 0.16, v * 0.16, h + v * 0.86, h + v * 0.9, ZLATO);
    K.tram(G, [0, -v * 0.2, h + v * 0.36], [0, v * 0.2, h + v * 0.46], 0.1, 0.1, ZLATO);
  };
  // buben s okny pod bání
  const buben = (s, t, r, h0, h1, n = 12) => {
    K.valec(F, s, t, r, h0, h1, n, ZED);
    const G = F.sub(s, t, 0), m = n >= 12 ? 6 : 4;
    for (let i = 0; i < m; i++) {
      const a = i / m * Math.PI * 2 + 0.2, a1 = a + Math.PI * 2 / n;
      K.okna(G, [Math.cos(a) * (r + 0.01), Math.sin(a) * (r + 0.01)], [Math.cos(a1) * (r + 0.01), Math.sin(a1) * (r + 0.01)], { pocet: 1, sirka: Math.min(0.9, r * 0.45), okraj: 0.05, rady: [[h0 + (h1 - h0) * 0.3, h0 + (h1 - h0) * 0.75]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });
    }
    K.rimsa(F, Array.from({ length: n }, (_, i) => [s + Math.cos(i / n * Math.PI * 2) * r, t + Math.sin(i / n * Math.PI * 2) * r]), h1 - 0.3, 0.3, 0.2, MODRA);
    // kokošníky – věnec malých obloučků na patě bubnu
    for (let i = 0; i < n; i += 2) {
      const a = i / n * Math.PI * 2, A = [s + Math.cos(a) * (r + 0.25), t + Math.sin(a) * (r + 0.25)], B = [s + Math.cos(a + Math.PI * 2 / n * 1.6) * (r + 0.25), t + Math.sin(a + Math.PI * 2 / n * 1.6) * (r + 0.25)];
      K.stit(F, B, A, h0 - 0.1, Math.min(1.1, r * 0.5), LEM, 'pul', { tl: 0.25, rimsa: false, od: 0 });
    }
  };

  // ---------- hmoty po částech podle půdorysu z dat ----------
  const P = K.pudorys(0, F, 0.3);
  K.hranol(F, P, K.dno, 1.4, SOKL, { vicko: false });
  const casti = [                                     // [s0, s1, výška zdí, střecha]
    [-21.5, -14.4, 9.5], [-14.4, -8.75, 10.5], [-8.75, 9.15, 13.6], [9.15, 14.75, 10.2], [14.75, 21.5, 6.2],
  ];
  const Pc = casti.map(([s0, s1, h]) => { const Q = orez(P, s0, s1); K.hranol(F, Q, 1.4, h, ZED, { vicko: MODRA, vickoBuf: 'R' }); return Q; });
  casti.forEach(([, , h], i) => { K.rimsa(F, Pc[i], h - 0.55, 0.55, 0.35, LEM, { top: MODRA }); K.rimsa(F, Pc[i], 1.4, 0.3, 0.12, LEM); });
  K.rimsa(F, Pc[2], 7.0, 0.35, 0.2, LEM);

  // okna: v hlavní hmotě dvě patra (sdružená půlkruhová), jinde jedno
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.8) continue;
    const ms = (e.A[0] + e.B[0]) / 2, hlavni = ms > -8.75 && ms < 9.15 && Math.abs(e.n[1]) > 0.9;
    const vid = e.divak > -0.3, ram = vid ? LEM : null;
    if (hlavni) {
      K.okna(F, e.A, e.B, { rady: [[3.0, 5.4]], rozestup: 1.55, sirka: 0.95, okraj: 1.6, oblouk: 'pul', sklo: SKLO, ram, ramS: 0.14, sviti: 0.15 });
      K.okna(F, e.A, e.B, { rady: [[8.3, 10.9]], rozestup: 1.55, sirka: 0.95, okraj: 2.6, oblouk: 'pul', sklo: SKLO, ram, ramS: 0.14, sviti: 0.15 });
      // ikony (mozaiky) mezi okny a modré pásy
      for (const u of [1.0, e.L - 1.0]) K.okna(F, e.A, e.B, { pozice: [u], pocet: 1, sirka: 1.0, rady: [[3.2, 5.6]], sklo: '#b3925a', ram: '#6f8fb0', ramS: 0.1, parapet: false, sviti: 0 });
      K.pasy(F, e.A, e.B, 6.6, 12.0, 5.4, MODRA, { od: 0.04 });
    } else if (ms < 14.75) {
      K.okna(F, e.A, e.B, { rady: [[3.2, 6.6]], rozestup: 1.9, sirka: 0.95, okraj: 0.8, oblouk: 'pul', sklo: SKLO, ram, sviti: 0.15 });
    } else {
      K.okna(F, e.A, e.B, { rady: [[1.9, 4.7]], rozestup: 2.0, sirka: 1.3, okraj: 0.6, oblouk: 'pul', sklo: '#4a4f57', ram, parapet: false, sviti: 0.1 });   // otevřené arkády předsíně
    }
  }

  // ---------- hlavní hmota: zakomary (půlkruhové štíty) a pět bání ----------
  const HM = 13.6;
  for (const sg of [1, -1]) {
    const tt = sg * 7.0, A = sg > 0 ? [9.1, tt] : [-8.7, tt], B = sg > 0 ? [-8.7, tt] : [9.1, tt];   // vnějšek vpravo
    const L = 17.8, d = sg > 0 ? -1 : 1;
    const at = (u) => [A[0] + d * u, tt];
    K.stit(F, at(5.4), at(12.4), HM, 3.4, ZED, 'pul', { tl: 0.45, lem: MODRA });                    // velká střední zakomara s mozaikou
    K.okna(F, at(5.4), at(12.4), { pocet: 1, sirka: 4.4, rady: [[HM + 0.1, HM + 0.9]], oblouk: 'pul', sklo: '#b8964f', ram: null, parapet: false, sviti: 0, od: 0.25 });
    K.stit(F, at(0.2), at(5.2), HM, 2.0, ZED, 'pul', { tl: 0.4, lem: MODRA });
    K.stit(F, at(12.6), at(17.6), HM, 2.0, ZED, 'pul', { tl: 0.4, lem: MODRA });
  }
  for (const [ss, A, B] of [[-8.75, [-8.75, 4.4], [-8.75, -4.4]], [9.15, [9.15, -6.4], [9.15, 6.4]]]) K.stit(F, A, B, HM, 2.6, ZED, 'pul', { tl: 0.4, lem: MODRA });
  K.valba(F, -8.6, 9.0, -6.9, 6.9, HM, 2.8, MODRAS, { presah: 0.25, tasky: false });

  const CS = -1.6;                                   // osa hlavní báně (laser ~ s −2,7; ortofoto)
  K.jehlan(F, CS, 0, 3.6, 3.2, HM + 2.0, HM + 3.0, 12, MODRA);
  buben(CS, 0, 2.6, HM + 3.0, HM + 8.6, 12);
  cibule(CS, 0, 3.2, HM + 8.6, 6.2, ZLATO, 14);
  K.valec(F, CS, 0, 0.25, HM + 14.6, HM + 15.4, 6, ZLATO);
  kriz(CS, 0, HM + 15.4, 2.4);
  for (const [s, t] of [[-6.4, 4.2], [-6.4, -4.2], [3.2, 4.2], [3.2, -4.2]]) {
    buben(s, t, 1.35, HM + 1.6, HM + 6.4, 8);
    cibule(s, t, 1.75, HM + 6.4, 3.8, ZLATO, 10);
    kriz(s, t, HM + 10.1, 1.7);
  }

  // ---------- apsida (+s) a předsíň se stanovou stříškou ----------
  K.rotace(F, 9.15, 0, 10.2, [[6.8, 0], [5.0, 1.6], [2.5, 2.6], [0.3, 3.0]], 16, MODRAS, { buf: 'R' });
  K.jehlan(F, 17.9, 0, 4.4, 0.01, 6.2, 11.2, 4, STAN, { rot: 0.785 });
  for (const sg of [1, -1]) K.tram(F, [17.9 + 3.1, sg * 3.1, 6.2], [17.9, 0, 11.2], 0.12, 0.12, ZLATO);
  K.tram(F, [17.9 - 3.1, 3.1, 6.2], [17.9, 0, 11.2], 0.12, 0.12, ZLATO); K.tram(F, [17.9 - 3.1, -3.1, 6.2], [17.9, 0, 11.2], 0.12, 0.12, ZLATO);
  cibule(17.9, 0, 0.7, 11.0, 1.6, ZLATO, 8);
  kriz(17.9, 0, 12.5, 1.3);

  // ---------- předsíň (narthex) ----------
  K.sedlo(F, -14.3, -8.6, -4.5, 4.5, 10.5, 2.2, MODRAS, { presah: 0.25, valba: [0, 0], stit: ZED, tasky: false });

  // ---------- zvonice (−s) ----------
  const ZS = -17.3, ZW = 5.6, HZ = 17.2;
  const Q = [[-ZW / 2, -ZW / 2], [ZW / 2, -ZW / 2], [ZW / 2, ZW / 2], [-ZW / 2, ZW / 2]];
  const GZ = F.sub(ZS, 0, 0);
  K.hranol(GZ, Q, 1.4, HZ, ZED, { vicko: MODRA });
  K.rimsa(GZ, Q, 9.3, 0.4, 0.3, LEM, { top: MODRA });
  K.rimsa(GZ, Q, HZ - 0.5, 0.5, 0.35, LEM, { top: MODRA });
  const ZW2 = 4.7, Q2 = [[-ZW2 / 2, -ZW2 / 2], [ZW2 / 2, -ZW2 / 2], [ZW2 / 2, ZW2 / 2], [-ZW2 / 2, ZW2 / 2]];
  K.hranol(GZ, Q2, HZ, HZ + 5.6, ZED, { vicko: MODRA });
  K.rimsa(GZ, Q2, HZ + 5.2, 0.4, 0.3, LEM, { top: MODRA });
  for (let i = 0; i < 4; i++) {
    K.okna(GZ, Q[i], Q[(i + 1) % 4], { pozice: [ZW / 2], pocet: 1, sirka: 1.2, rady: [[11.0, 14.8]], oblouk: 'pul', sklo: SKLO, ram: LEM, sviti: 0.1 });
    K.okna(GZ, Q2[i], Q2[(i + 1) % 4], { pocet: 2, sirka: 1.15, okraj: 0.7, rady: [[HZ + 1.0, HZ + 4.0]], oblouk: 'pul', sklo: '#33383f', ram: LEM, parapet: false, sviti: 0 });
    K.stit(GZ, Q[i], Q[(i + 1) % 4], HZ - 0.1, 1.4, ZED, 'pul', { tl: 0.35, lem: MODRA });
  }
  // stanová střecha (tmavá, zlatá žebra), vikýřky naznačené, malá báň s křížem
  K.jehlan(F, ZS, 0, 2.95, 0.55, HZ + 5.6, HZ + 13.2, 8, STAN, { rot: Math.PI / 8 });
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + i / 8 * Math.PI * 2;
    K.tram(F, [ZS + Math.cos(a) * 2.95, Math.sin(a) * 2.95, HZ + 5.6], [ZS + Math.cos(a) * 0.55, Math.sin(a) * 0.55, HZ + 13.2], 0.1, 0.1, ZLATO);
  }
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2;
    K.vikyr(F.sub(ZS, 0, a), 2.6, 0, -Math.PI / 2, 0.7, 0.6, HZ + 7.2, 0.9, LEM, MODRA);
  }
  K.valec(F, ZS, 0, 0.5, HZ + 13.2, HZ + 14.6, 8, MODRA);
  cibule(ZS, 0, 1.0, HZ + 14.6, 2.4, ZLATO, 10);
  kriz(ZS, 0, HZ + 17.0, 1.8);
  // vstupní portál v čele (−s) s modrým obloukem
  K.dvere(F, [-21.05, 1.9], [-21.05, -1.9], 1.9, 1.7, 3.6, { oblouk: 'pul', barva: '#5a4632', ram: MODRA, ramS: 0.3 });
  K.stit(F, [-21.05, 1.9], [-21.05, -1.9], 9.5, 1.5, ZED, 'pul', { tl: 0.35, lem: MODRA });
}
