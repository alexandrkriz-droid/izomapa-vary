// Lázeňský dům Atlantic (Atlantic Palace, Tržiště 37/23), pozdní secese; samostatně stojící dům mezi Tržištěm a řekou Teplou,
// úzké čelo se zkosenými rohy míří na JZ k mostu (přímo k divákovi mapy). Světlá kamenná omítka, tmavě zelené až černé
// ornamentální rámy a lizény, balkony s tmavě zeleným zábradlím, dvoupodlažní širší sokl s terasou kolem čela, tmavá
// plechová mansarda s vikýři a keramickými putti na rozích čela.
// Model podle fotek z Commons (03–05, 09, 10: čelo od JZ a mostu, 01: dlouhá strana k řece), ortofota a laseru DMP 1G
// (mansarda 20.7–22.4 m). Rámec K.F: +s = k SV (stánek U Bílého lva), −s = čelo k JZ, +t = k SZ (Tržiště), −t = k JV (Teplá).
// Zkosení rohů čela je proti datům zmenšené (data 3.2 m, na fotkách ~1.3 m), čelo zůstává v obrysu dat.
export default function (M, K) {
  const F = K.F;
  const ZED = '#d9d4cc', ZED2 = '#cfc9c0', TMAVA = '#2e3733', ZELEN = '#2f473d', MANS = '#48514f', MANS2 = '#3c4543';
  const SKLO = '#4a5663', SKLO2 = '#30373f', ZULA = '#3c4740', PUTTI = '#e4dccb', KACHLE = '#c9a596';
  const PO = 8.4, E = 19.3, HM = 22.4;

  const P = [[-13.0, -2.92], [14.1, -6.69], [13.98, 6.68], [-12.6, 6.68], [-13.75, 5.6], [-14.05, -1.9]];
  const Pu = K.odsad(P, -0.45);
  const smer = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L] }; };
  const bod = (A, B, u, k = 0) => { const { d } = smer(A, B); return [A[0] + d[0] * u + d[1] * k, A[1] + d[1] * u - d[0] * k]; };
  const balkon = (A, B, u, w, h, hl = 1.0, plny = false) => {
    const { d } = smer(A, B), G = F.sub(...bod(A, B, u), Math.atan2(d[1], d[0]));      // s' podél zdi, −t' ven
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, TMAVA);
    K.balustrada(G, [-w / 2, -hl + 0.08], [w / 2, -hl + 0.08], h, 1.0, ZELEN, { krok: 0.2, sokl: false });
    for (const s of [-w / 2 + 0.06, w / 2 - 0.06]) K.balustrada(G, [s, -hl + 0.08], [s, -0.05], h, 1.0, ZELEN, { krok: 0.2, sokl: false });
    if (plny) K.box(G, -w / 2, w / 2, -hl, -hl + 0.1, h, h + 1.0, ZED2);
  };

  // ===== 1) sokl: přízemí s výlohami a 1. patro, širší než horní patra
  K.hranol(F, P, K.dno, 0.6, ZULA, { vicko: false });
  K.hranol(F, P, 0.6, PO, ZED, { vicko: false });
  K.rimsa(F, P, 4.4, 0.25, 0.1, ZED2);
  K.rimsa(F, P, PO - 0.45, 0.5, 0.35, TMAVA, { top: ZED2 });
  for (const e of K.hrany(F, P)) {
    const n = Math.max(1, Math.round(e.L / 2.9)), w = e.L < 4 ? 1.1 : 1.5;
    K.okna(F, e.A, e.B, { pocet: n, okraj: 0.7, sirka: w + 0.4, rady: [[0.7, 3.9]], sklo: SKLO2, ram: TMAVA, ramS: 0.12, parapet: false, sviti: 0.7 });
    K.okna(F, e.A, e.B, { pocet: n, okraj: 0.7, sirka: w, rady: [[5.0, 7.4]], sklo: SKLO, ram: TMAVA, ramS: 0.1, parapet: false, pricle: '#e9e4da' });
    // francouzská okna: zábradlí před okny 1. patra
    const L = e.L, sp = n > 1 ? (L - 1.4 - w) / (n - 1) : 0, u0 = n > 1 ? (L - sp * (n - 1)) / 2 : L / 2;
    for (let i = 0; i < n; i++) {
      const [s, t] = bod(e.A, e.B, u0 + i * sp, 0.12), G = F.sub(s, t, Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
      K.balustrada(G, [-w / 2 - 0.1, 0], [w / 2 + 0.1, 0], 4.9, 1.0, ZELEN, { krok: 0.22, sokl: false });
    }
  }
  // terasa na soklu kolem čela (zábradlí)
  K.deska(F, K.odsad(P, -0.05), PO + 0.05, ZED2);
  for (const i of [3, 4, 5]) K.balustrada(F, K.odsad(P, -0.15)[i], K.odsad(P, -0.15)[(i + 1) % 6], PO + 0.05, 1.0, ZELEN, { krok: 0.2, sokl: false });
  { const Q = K.odsad(P, -0.15); K.balustrada(F, Q[0], bod(Q[0], Q[1], 4.5), PO + 0.05, 1.0, ZELEN, { krok: 0.2, sokl: false }); K.balustrada(F, bod(Q[2], Q[3], smer(Q[2], Q[3]).L - 4.5), Q[3], PO + 0.05, 1.0, ZELEN, { krok: 0.2, sokl: false }); }

  // ===== 2) horní patra (2.–4.): světlá omítka v tmavých ornamentálních rámech
  K.hranol(F, Pu, PO, E, ZED, { vicko: false });
  const RADY = [[9.6, 11.6], [12.9, 14.9], [16.3, 18.4]];
  const Hu = K.hrany(F, Pu);
  for (const e of Hu) {
    const L = e.L;
    if (L < 3) {                                                             // zkosené rohy: úzké okno
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.6, rady: RADY, sklo: SKLO, ram: null, parapet: false });
      continue;
    }
    if (L < 9) {                                                             // čelo k JZ: střední pás s nápisem, po stranách dvojice oken
      K.okna(F, e.A, e.B, { pozice: [1.5, L / 2, L - 1.5], pocet: 3, sirka: 1.15, rady: RADY, sklo: SKLO, ram: '#e9e4da', ramS: 0.08, parapet: false, pricle: '#e9e4da' });
      K.pilastry(F, e.A, e.B, [0.2, L / 2 - 0.95, L / 2 + 0.95, L - 0.2], 0.4, 0.15, PO, E, TMAVA);
      const [s, t] = bod(e.A, e.B, L / 2, 0.06), G = F.sub(s, t, Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]));
      K.box(G, -0.45, 0.45, -0.04, 0, 11.9, 12.6, '#c7b98f');                // nápis ATLANTIC PALACE
      balkon(e.A, e.B, 1.5, 2.3, 12.3, 0.8);
      balkon(e.A, e.B, L - 1.5, 2.3, 12.3, 0.8);
      balkon(e.A, e.B, 1.4, 2.6, 15.9, 1.3);
      balkon(e.A, e.B, L - 1.4, 2.6, 15.9, 1.3);
      for (const u of [1.0, L - 1.0]) {                                        // keramická pole s medailony pod římsou
        const a = bod(e.A, e.B, u - 0.5, 0.05), b = bod(e.A, e.B, u + 0.5, 0.05);
        K.quad('X', F, [...a, 17.2], [...b, 17.2], [...b, 18.6], [...a, 18.6], KACHLE);
      }
      continue;
    }
    // dlouhé strany: pole po třech oknech mezi širokými tmavými lizénami, balkony přes celé pole
    const nP = Math.max(1, Math.round(L / 6.6)), pw = L / nP, poz = [];
    for (let p = 0; p < nP; p++) for (const k of [-1.35, 0, 1.35]) poz.push(p * pw + pw / 2 + k);
    K.okna(F, e.A, e.B, { pozice: poz, pocet: poz.length, sirka: 0.85, rady: RADY, sklo: SKLO, ram: null, parapet: false, pricle: '#e9e4da' });
    const liz = []; for (let p = 0; p <= nP; p++) liz.push(Math.min(L - 0.35, Math.max(0.35, p * pw)));
    K.pilastry(F, e.A, e.B, liz, 0.7, 0.18, PO, E, TMAVA);
    if (e.divak > -0.5) for (let p = 0; p < nP; p++) {
      if (p % 2 === 0) balkon(e.A, e.B, p * pw + pw / 2, pw - 1.6, 12.3, 1.0);
      else { balkon(e.A, e.B, p * pw + pw / 2, pw - 1.6, 9.0, 1.1); balkon(e.A, e.B, p * pw + pw / 2, pw - 1.6, 15.9, 1.1); }
    }
  }
  K.rimsa(F, Pu, E - 0.55, 0.6, 0.6, TMAVA);

  // ===== 3) mansarda z tmavého plechu, nahoře plošina
  const Pm = K.odsad(Pu, 0.25), I = K.odsad(Pu, -1.4);
  const aw = [0, 0, 0, 0];
  for (let i = 0; i < Pm.length; i++) { const j = (i + 1) % Pm.length; K.quad('R', F, [...Pm[i], E + 0.05], [...Pm[j], E + 0.05], [...I[j], HM], [...I[i], HM], MANS, aw); }
  K.deska(F, I, HM, MANS2, { buf: 'R' });
  K.rimsa(F, I, HM - 0.1, 0.15, 0.12, TMAVA);
  // vikýře
  const vikyr = (A, B, u, w, v = 2.0, stit = false) => {
    const { d } = smer(A, B), n = [d[1], -d[0]], [s, t] = bod(A, B, u, -0.7);
    const G = F.sub(s, t, Math.atan2(-n[0], n[1]));
    K.box(G, -w / 2, w / 2, -1.4, 0.7, E, E + v, MANS2);
    K.okna(G, [w / 2, 0.7], [-w / 2, 0.7], { pocet: 1, sirka: w * 0.62, rady: [[E + 0.4, E + v - 0.3]], sklo: SKLO, ram: '#e9e4da', ramS: 0.06, parapet: false, od: 0.03 });
    if (stit) K.stit(G, [w / 2, 0.72], [-w / 2, 0.72], E + v, 0.7, MANS2, 'pul', { tl: 0.3, od: -0.3, rimsa: false });
    else K.sedlo(G, -w / 2, w / 2, -1.5, 0.8, E + v, 0.5, MANS2, { osa: 't', presah: 0.08, stit: MANS2, tasky: false });
  };
  for (const e of Hu) {
    if (e.L < 3) continue;
    if (e.L < 9) {
      vikyr(e.A, e.B, 1.4, 1.3, 2.1);
      vikyr(e.A, e.B, e.L - 1.4, 1.3, 2.1);
      vikyr(e.A, e.B, e.L / 2, 1.9, 2.9, true);                               // střední vikýř s balkonkem
      const { d } = smer(e.A, e.B), G = F.sub(...bod(e.A, e.B, e.L / 2), Math.atan2(d[1], d[0]));
      K.balustrada(G, [-0.9, -0.15], [0.9, -0.15], E + 0.1, 0.9, ZELEN, { krok: 0.2, sokl: false });
      const c = bod(e.A, e.B, e.L / 2, -1.6);
      K.box(F.sub(c[0], c[1]), -0.6, 0.6, -0.6, 0.6, HM, HM + 0.6, MANS2);     // stříška nad schodištěm
      K.jehlan(F, c[0], c[1], 0.85, 0, HM + 0.6, HM + 1.3, 4, MANS2);
      // putti na rozích čela
      for (const u of [-0.4, e.L + 0.4]) {
        const [s, t] = bod(e.A, e.B, u, -0.3);
        K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, E, E + 0.4, TMAVA);
        K.rotace(F, s, t, E + 0.4, [[0.3, 0], [0.4, 0.4], [0.3, 0.9], [0.18, 1.3], [0.02, 1.5]], 6, PUTTI, { buf: 'X' });
      }
      continue;
    }
    if (e.divak < -0.5) continue;
    const nV = Math.max(1, Math.round(e.L / 3.2)), sp = e.L / nV;
    for (let i = 0; i < nV; i++) vikyr(e.A, e.B, sp * (i + 0.5), 1.2, 2.0, i % 3 === 1);
  }
  // stožáry na čele, komíny
  for (const q of [I[4], I[5]]) K.box(F.sub(q[0], q[1]), -0.04, 0.04, -0.04, 0.04, HM, HM + 2.5, TMAVA);
  for (const [s, t] of [[-2, 2.5], [5, -1.5], [10, 2.5]]) K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, HM - 0.3, HM + 0.9, '#8d8780', { top: '#4e4a45' });
}
