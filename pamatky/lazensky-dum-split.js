// Lázeňský dům Split (dříve Stadt Bremen, hotel Ester), Tržiště 388/43, novorenesance 1896–97. Model podle fotek z Commons
// (průčelí 03, 01, pohled od Zámeckého pramene 04–06, pohlednice 1907), ortofota a laseru (medián 21.5 / p90 23.3 / max 24.0 m).
// Rámec K.F: +s = Z (zadní fasáda do svahu k ulici Zámecký vrch, terén o ~4.5 m výš), −s = V (uliční průčelí k Tržišti),
// +t = J (soused 30ae11d2), −t = S (soused 69dbe5cd, štítová zeď). Průčelí: 4 osy (zleva = od jihu), přízemí bosované z pískovce
// s obloukovými okny a vchodem ve 3. ose, patra z režných cihel s pískovcovými pásy a šambránami, ve 3. ose trojboký arkýř
// ve 2.–3. patře, nad 1. a 3. osou volutové štíty, nad 2. a 4. osou menší štítové vikýře; sedlová taškovou střecha s vikýři.
export default function (M, K) {
  const F = K.F;
  const PIS = '#dccba4', PIS2 = '#c8b58e', CIHLA = '#a9654e', CIHLA2 = '#94553f', OMIT = '#ddd1b8', TASKY = '#9a4d34', PLECH = '#5f6e6c';
  const SKLO = '#45505c', DVERE = '#4a3426';
  const E = 16.6, HR = 22.6, T0 = -1.6;                    // korunní římsa, hřeben, podlaha přízemí (terasa nad ulicí)
  const SF = -8.65, SZ = 8.4, TJ = 8.6, TS = -8.5;         // obdélník půdorysu (V průčelí srovnané do jedné roviny)
  // půdorys z dat, východní body srovnané na průčelí
  const P = K.pudorys(0, F, 0.2).map(([s, t]) => [s < -7.5 ? SF : s, t]);
  const hr = K.hrany(F, P);

  // ===== 1) hmota =====
  K.hranol(F, P, K.dno, T0 + 0.4, PIS2, { vicko: false });
  K.hranol(F, P, T0 + 0.4, E, OMIT, { vicko: false });
  K.rimsa(F, P, E - 0.7, 0.7, 0.6, PIS, { top: PIS2 });

  // ===== 2) uliční průčelí V (A = jižní konec, u roste k severu) =====
  const A = [SF, TJ], B = [SF, TS], L = TJ - TS;
  const at = (u) => [SF, TJ - u];
  const G = F.sub(SF, TJ, -Math.PI / 2);                    // rámec na průčelí: s = u, −t = ven (k východu)
  const panel = (u0, u1, h0, h1, col, k = 0.03) => K.box(G, u0, u1, -k, 0.05, h0, h1, col);
  // přízemí: pískovcová bosáž
  panel(0, L, T0 + 0.4, 2.2, PIS);
  K.pasy(G, [0, -0.03], [L, -0.03], T0 + 0.4, 2.2, 0.45, PIS2, { od: 0.02 });
  K.rimsa(G, [[0, -0.03], [L, -0.03], [L, 0.3], [0, 0.3]], 2.2, 0.5, 0.25, PIS);
  // patra: režné cihly, v 1. patře pásované pískovcem
  panel(0, L, 2.7, E - 0.7, CIHLA);
  K.pasy(G, [0, -0.04], [L, -0.04], 2.7, 6.4, 0.5, PIS, { od: 0.03 });
  K.rimsa(G, [[0, -0.03], [L, -0.03], [L, 0.3], [0, 0.3]], 6.3, 0.55, 0.2, PIS);      // kladí nad 1. patrem
  K.rimsa(G, [[0, -0.03], [L, -0.03], [L, 0.3], [0, 0.3]], 11.0, 0.3, 0.12, PIS);     // parapet 3. patra
  for (const u of [0.35, 5.3, L - 0.35]) K.box(G, u - 0.4, u + 0.4, -0.18, 0.05, 2.7, E - 0.7, PIS);   // lizény
  K.box(G, 0.0, 5.3, -0.12, 0.05, 2.7, E - 0.7, CIHLA2, { top: PIS });                 // mírný rizalit 1. osy (jen plocha za lizénami)
  for (const u of [0.35, 5.3]) K.box(G, u - 0.4, u + 0.4, -0.28, 0.05, 2.7, E - 0.7, PIS);
  const osy = [2.75, 7.4, 10.9, 14.1];
  const ok = { sklo: SKLO, ram: PIS, ramS: 0.18, pricle: '#ece6d8', sviti: 0.3, od: 0.17 };
  // přízemí: oblouková okna, vchod ve 3. ose
  K.okna(F, A, B, { ...ok, pozice: [osy[0], osy[1], osy[3]], pocet: 3, sirka: 1.5, rady: [[T0 + 0.9, T0 + 2.5]], oblouk: 'pul' });
  K.dvere(F, A, B, osy[2], 1.5, T0 + 2.8, { h0: T0 + 0.4, oblouk: 'pul', barva: DVERE, ram: PIS2, od: 0.1 });
  // 1. patro
  K.okna(F, A, B, { ...ok, pozice: osy, pocet: 4, sirka: 1.6, rady: [[3.1, 5.4]] });
  // 2. patro: okna s trojúhelnými frontony (ne v arkýři)
  K.okna(F, A, B, { ...ok, pozice: [osy[0], osy[1], osy[3]], pocet: 3, sirka: 1.6, rady: [[7.7, 9.8]] });
  for (const u of [osy[0], osy[1], osy[3]]) K.stit(F, at(u - 1.05), at(u + 1.05), 10.0, 0.6, PIS, 'troj', { tl: 0.3, od: -0.1, rimsa: false });
  // 3. patro: segmentové záklenky
  K.okna(F, A, B, { ...ok, pozice: [osy[0], osy[1], osy[3]], pocet: 3, sirka: 1.6, rady: [[12.1, 14.0]], oblouk: 'seg' });
  // balkon nad vchodem (1. patro) a u 1. osy (2. patro)
  const balkon = (u, w, h) => {
    const GB = F.sub(...at(u), -Math.PI / 2);
    K.box(GB, -w / 2, w / 2, -1.0, 0, h - 0.3, h, PIS);
    K.box(GB, -w / 2, w / 2, -1.0, -0.85, h, h + 0.95, PIS2);
    for (const x of [-w / 2, w / 2 - 0.15]) K.box(GB, x, x + 0.15, -1.0, 0, h, h + 0.95, PIS2);
    for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) K.box(GB, x - 0.12, x + 0.12, -0.8, 0, h - 0.9, h - 0.3, PIS);
  };
  balkon(osy[2], 2.6, 2.75);
  balkon(osy[0], 3.0, 7.1);

  // trojboký arkýř ve 3. ose (2.–3. patro) s okny na třech stranách
  {
    const t1 = TJ - (osy[2] - 1.9), t2 = TJ - (osy[2] + 1.9), d = 0.85, k = 0.7;
    const Q = [[SF, t1], [SF - d, t1 - k], [SF - d, t2 + k], [SF, t2]];
    K.hranol(F, Q, 6.85, 14.9, CIHLA, { vicko: PIS });
    K.box(F.sub(SF - d / 2, (t1 + t2) / 2), -d / 2 - 0.15, d / 2, -(t1 - t2) / 2, (t1 - t2) / 2, 6.3, 6.85, PIS);   // konzolová patka
    K.rimsa(F, Q, 14.6, 0.35, 0.18, PIS);
    K.rimsa(F, Q, 10.9, 0.3, 0.1, PIS);
    const st = [[Q[0], Q[1]], [Q[1], Q[2]], [Q[2], Q[3]]];
    for (const [a, b] of st) {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1.6 ? 1.15 : 0.6;
      K.okna(F, a, b, { ...ok, pocet: 1, sirka: w, okraj: 0.2, rady: [[7.7, 9.8]], ramS: 0.12 });
      K.okna(F, a, b, { ...ok, pocet: 1, sirka: w, okraj: 0.2, rady: [[12.1, 14.0]], ramS: 0.12 });
    }
    K.stit(F, Q[1], Q[2], 10.0, 0.55, PIS, 'troj', { tl: 0.25, od: -0.1, rimsa: false });
  }

  // ===== 3) střecha: sedlová (hřeben S–J), tašky =====
  K.sedlo(F, SF, SZ, TS, TJ, E, HR - E, TASKY, { osa: 't', presah: 0.35, stit: OMIT });

  // volutové štíty nad 1. a 3. osou a štítové vikýře nad 2. a 4. osou (v rovině průčelí, za nimi stříšky)
  const stit = (u0, u1, v, tvar, okna) => {
    const a = at(u0), b = at(u1), w = u1 - u0, uc = (u0 + u1) / 2;
    K.box(G, u0, u1, -0.05, 0.6, E - 0.7, E + 0.9, CIHLA);
    K.stit(F, a, b, E + 0.9, v - 0.9, CIHLA, tvar, { tl: 0.6, od: -0.55, lem: PIS });
    K.okna(F, a, b, { ...ok, pozice: okna.map((x) => x - u0), pocet: okna.length, sirka: 1.15, rady: [[E + 0.4, E + 2.0]], parapet: false });
    // stříška za štítem (hřeben kolmo k průčelí, do hlavní střechy)
    K.sedlo(F, SF + 0.1, SF + 5.5, TJ - u1 + 0.2, TJ - u0 - 0.2, E, Math.min(v - 0.6, w * 0.55), TASKY, { osa: 's', presah: 0.1, stit: false, valba: [0, 2.2] });
    // nástavec (edikula) na vrcholu
    const GT = F.sub(...at(uc), -Math.PI / 2);
    K.box(GT, -0.45, 0.45, -0.25, 0.45, E + v - 0.2, E + v + 0.8, PIS);
    K.jehlan(GT, 0, 0.1, 0.62, 0.05, E + v + 0.8, E + v + 1.3, 4, PIS2, { buf: 'X' });
    return uc;
  };
  stit(0.4, 5.2, 6.6, 'vlna', [osy[0]]);
  stit(8.8, 13.0, 6.8, 'vlna', [osy[2]]);
  stit(6.3, 8.5, 4.2, 'vlna', [osy[1]]);
  stit(13.1, 15.1, 4.0, 'vlna', [osy[3]]);

  // ===== 4) zadní fasáda (Z, do svahu) a boky =====
  for (const e of hr) {
    if (e.L < 3 || e.n[0] < 0.7) continue;                 // jen západní hrany
    const ter = K.vyskaF(F, (e.A[0] + e.B[0]) / 2 + e.n[0] * 1.2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.2);
    const rady = [[3.1, 5.2], [7.7, 9.6], [12.1, 13.9]].filter(([h0]) => h0 > ter + 0.5);
    K.okna(F, e.A, e.B, { rady, rozestup: 2.6, sirka: 1.2, okraj: 0.9, sklo: SKLO, ram: PIS, ramS: 0.12, pricle: '#ece6d8', sviti: 0.3 });
    K.rimsa(F, [e.A, e.B, [e.B[0] - e.n[0] * 0.3, e.B[1] - e.n[1] * 0.3], [e.A[0] - e.n[0] * 0.3, e.A[1] - e.n[1] * 0.3]], 6.5, 0.3, 0.12, PIS);
  }
  // vikýře na západní straně střechy (ortofoto: řada šedých vikýřů)
  for (const t of [-6.0, -2.2, 1.8, 5.6]) K.vikyr(F, 6.2, t, -Math.PI / 2, 1.6, 2.2, E + 0.6, 1.6, PLECH, PLECH);
  // komíny
  for (const [s, t] of [[1.5, -7.6], [1.0, 7.7], [3.5, 0.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.35, 0.35, HR - 2.5, HR + 0.9, '#b07a62', { top: '#4e4a45' });
}
