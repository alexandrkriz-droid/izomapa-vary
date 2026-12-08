// Vila Jelení, Mariánská 321 (nad dolní stanicí lanovky Diana), lázeňská vila. Modelář: modelar-r.
// Okrová vila na svahu: hlavní hmota (3 osy do průčelí) s mansardovou břidlicovou střechou, dvěma vikýři a malou
// vyhlídkovou lucernou, pod korunní římsou vlys se zubořezem; před hlavní hmotou přízemní přístavek se třemi lunetami
// nad okny a dveřmi, na něm terasa se zábradlím; vpravo (SV) nižší křídlo se dvěma osami a balkony s kovovým
// zábradlím, v podkroví křídla zastřešená terasa s dřevěnou konstrukcí; podél SV boku venkovní schodiště ke skále.
// Podle jediné fotky uživatele (fotky/vila-jeleni/jeleni-01.jpg, průčelí k JV) a ortofota (tmavá členitá střecha,
// světlejší plocha terasy u JV nároží). Laser bez bodů – výšky z fotky (okap ~14 m nad dvorem, lucerna ~19 m).
// JZ, SZ a SV strany bez fotek, dopočteny ve stejném stylu. Rámec F = K.F: +s = JV (průčelí), +t = SV, −t = JZ.
export default function (M, K) {
  const F = K.F;
  const OKR = '#dcc087', OKR2 = '#cfb27a', DET = '#efe4c6', SOKL = '#a39a88', BRID = '#4c535c', BRID2 = '#434950';
  const SKLO = '#3e4854', RAM = '#f3eee2', ZEL = '#3a3c3e', DREVO = '#7a5a3e', PERG = '#8b8479', DLAZBA = '#b9b2a4';
  const G0 = -2.6;                                         // terén u průčelí (dvůr) vůči M.g, svah stoupá k SZ
  const E = G0 + 14.2, EW = G0 + 12.9, EA = G0 + 4.8;      // okap hlavní hmoty, křídla, přístavku
  const R0 = [G0 + 1.4, G0 + 3.2], R1 = [G0 + 5.2, G0 + 6.9], R2 = [G0 + 8.2, G0 + 9.9], R3 = [G0 + 11.1, G0 + 12.6];

  // půdorysy (z dat a.60daf11, rozdělené podle fotky a ortofota)
  const PM = [[-8.0, -4.05], [-5.86, -6.59], [6.4, -6.99], [6.4, 1.0], [-8.24, 1.0]];      // hlavní hmota
  const PA = [[6.4, -6.99], [8.34, -7.05], [8.52, 1.0], [6.4, 1.0]];                     // přízemní přístavek
  const PW = [[-8.24, 1.0], [7.58, 1.0], [7.70, 7.05], [-8.53, 7.05]];                   // křídlo SV

  for (let s = -9; s <= 9; s += 2) for (let t = -7.5; t <= 7.5; t += 2) K.stromyPryc(F, s, t, 1.5);
  for (let s = -2; s <= 10; s += 2) K.stromyPryc(F, s, 7.8, 1.2);

  // okna s kontrolou terénu (na svahu se okna pod terénem nekreslí)
  const okno = (A, B, poz, rady, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    for (const u of poz) {
      const g = K.vyskaF(F, A[0] + d[0] * u + d[1] * 0.5, A[1] + d[1] * u - d[0] * 0.5);
      const r = rady.filter(([h0]) => h0 > g + 0.35);
      if (r.length) K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 1.0, rady: r, sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, od: 0.04, ...o });
    }
  };
  const rov = (A, B, n, okr) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return Array.from({ length: n }, (_, i) => (n === 1 ? L / 2 : okr + (L - 2 * okr) * i / (n - 1))); };
  const strany = (P) => P.map((A, i) => [A, P[(i + 1) % P.length]]);

  // ===== 1) hlavní hmota =====
  K.hranol(F, PM, K.dno, G0 + 0.7, SOKL, { vicko: false });
  K.hranol(F, PM, G0 + 0.7, E, OKR, { vicko: false });
  K.rimsa(F, PM, G0 + 0.65, 0.15, 0.06, OKR2);
  K.rimsa(F, PM, R1[1] + 0.35, 0.25, 0.1, DET);           // kordon nad 1. patrem (pod balkonem)
  K.rimsa(F, PM, R2[1] + 0.4, 0.2, 0.08, DET);
  K.rimsa(F, PM, E - 1.25, 0.15, 0.08, DET);              // spodní lem vlysu
  K.rimsa(F, PM, E - 0.45, 0.45, 0.42, DET);              // korunní římsa
  // zubořez pod korunní římsou na stranách k divákovi a průčelí
  for (const [A, B] of strany(PM)) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
    const n = [Math.sin(ang), -Math.cos(ang)], G = F.sub(A[0], A[1], ang);
    if (n[0] < -0.9) continue;                            // SZ zadní strana bez zubořezu
    for (let u = 0.25; u < L - 0.2; u += 0.5) K.box(G, u - 0.12, u + 0.12, -0.22, 0.02, E - 0.75, E - 0.48, DET);
    K.box(G, 0.05, L - 0.05, -0.05, 0.0, E - 1.1, E - 0.45, OKR2);   // tmavší pozadí vlysu
  }
  // průčelí JV (fotka): 3 osy, uprostřed balkon ve 2. patře
  const FJ = [[6.4, -6.99], [6.4, 1.0]], uJ = [1.5, 4.0, 6.5];
  okno(...FJ, uJ, [R1, R2, R3], { sirka: 1.05 });
  K.okna(F, ...FJ, { pozice: [4.0], pocet: 1, sirka: 1.0, rady: [[R2[0] - 0.5, R2[0] - 0.05]], sklo: '#5a5040', ram: null, parapet: false, sviti: 0, od: 0.05 });
  { const G = F.sub(6.4, -6.99 + 4.0, 0); K.box(G, 0, 1.1, -1.0, 1.0, R2[0] - 0.45, R2[0] - 0.2, DET); K.box(G, 0.95, 1.1, -1.0, 1.0, R2[0] - 0.2, R2[0] + 0.75, ZEL); K.box(G, 0, 1.1, -1.0, -0.88, R2[0] - 0.2, R2[0] + 0.75, ZEL); K.box(G, 0, 1.1, 0.88, 1.0, R2[0] - 0.2, R2[0] + 0.75, ZEL); }
  // JZ bok (k divákovi mapy, bez fotky): 4 osy, ve zkosení nároží 1 osa; přízemí jen kde je nad terénem
  const FZ = [[-5.86, -6.59], [6.4, -6.99]];
  okno(...FZ, rov(...FZ, 4, 1.6), [R0, R1, R2, R3]);
  okno([-8.0, -4.05], [-5.86, -6.59], [1.66], [R0, R1, R2, R3]);
  // SZ zadní strana: 3 osy, SV strana hlavní hmoty je zakryta křídlem
  okno([-8.24, 1.0], [-8.0, -4.05], rov([-8.24, 1.0], [-8.0, -4.05], 2, 1.4), [R1, R2, R3]);

  // mansardová střecha nad nepravidelným půdorysem: strmá spodní část, nízký horní díl, nahoře plochá vyhlídka
  const mansarda = (P, h, k1, v1, k2, v2, col) => {
    const P0 = K.ccw(K.odsad(P, 0.35)), P1 = K.ccw(K.odsad(P, -k1)), P2 = K.ccw(K.odsad(P, -k2)), n = P0.length;
    const aw = [1, F.P(0, 0, h + v1 + v2)[1], F.P(0, 0, h)[1], 0];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      K.quad('R', F, [...P0[i], h - 0.15], [...P0[j], h - 0.15], [...P1[j], h + v1], [...P1[i], h + v1], col, aw);
      K.quad('R', F, [...P1[i], h + v1], [...P1[j], h + v1], [...P2[j], h + v1 + v2], [...P2[i], h + v1 + v2], BRID2, aw);
    }
    K.deska(F, P2, h + v1 + v2, BRID2, { buf: 'R' });
    K.deska(F, P0, h - 0.16, '#6d6658');                   // podhled
    return P2;
  };
  const top = mansarda(PM, E, 1.0, 2.4, 2.9, 0.7, BRID);
  const HT = E + 3.1;
  // vikýře: 2 do průčelí (fotka), 2 na JZ, 1 na SZ
  // čelo vikýře těsně za korunní římsou (spodek nad římsou), tělo se zanoří do strmé části mansardy
  const vik = (s, t, a) => K.vikyr(F, s, t, a, 1.2, 1.8, E + 0.25, 1.45, DET, BRID2, { ram: RAM });
  const tJZ = (s) => -6.59 - 0.4 * (s + 5.86) / 12.26;
  vik(6.55, -6.99 + 2.6, -Math.PI / 2); vik(6.55, -6.99 + 5.4, -Math.PI / 2);
  vik(-1.5, tJZ(-1.5) - 0.15, Math.PI); vik(3.0, tJZ(3.0) - 0.15, Math.PI);
  vik(-8.27, -1.5, Math.PI / 2);
  // vyhlídková lucerna na vrcholu (fotka: hranolová s okny, tmavá plochá stříška s přesahem)
  {
    const cs = -0.9, ct = -3.0, w = 2.4, d = 2.2, hb = HT, h1 = HT + 1.6;
    const PL = [[cs - w / 2, ct - d / 2], [cs + w / 2, ct - d / 2], [cs + w / 2, ct + d / 2], [cs - w / 2, ct + d / 2]];
    K.hranol(F, PL, hb - 0.3, h1, DET, { vicko: false });
    for (const [A, B] of strany(PL)) K.okna(F, A, B, { pocet: 2, sirka: 0.75, okraj: 0.65, rady: [[hb + 0.35, h1 - 0.25]], sklo: SKLO, ram: null, parapet: false });
    K.valba(F, cs - w / 2, cs + w / 2, ct - d / 2, ct + d / 2, h1, 0.45, BRID2, { presah: 0.35 });
  }
  // komíny
  for (const [s, t] of [[-5.5, -1.0], [3.4, -0.6]]) K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, E + 2.0, HT + 0.9, OKR, { top: '#55524e' });

  // ===== 2) přízemní přístavek se třemi lunetami a terasou =====
  K.hranol(F, PA, K.dno, G0 + 0.5, SOKL, { vicko: false });
  K.hranol(F, PA, G0 + 0.5, EA, OKR, { vicko: DLAZBA });
  K.rimsa(F, PA, EA - 0.35, 0.35, 0.18, DET);
  {
    const A = [8.34, -7.05], B = [8.52, 1.0];
    // okna a dveře do dvora (fotka: vlevo okno, uprostřed prosklené dveře, vpravo okno)
    K.okna(F, A, B, { pozice: [1.5, 6.5], pocet: 2, sirka: 1.5, rady: [[G0 + 0.9, G0 + 3.0]], sklo: SKLO, ram: '#5d6a4f', ramS: 0.12, pricle: '#5d6a4f' });
    K.dvere(F, A, B, 4.0, 1.6, G0 + 3.0, { h0: G0 + 0.4, barva: '#4e4a3e', ram: '#5d6a4f', ramS: 0.15 });
    // lunety (vějířové reliéfy v půlkruhových polích) nad otvory
    K.okna(F, A, B, { pozice: [1.5, 4.0, 6.5], pocet: 3, sirka: 2.0, rady: [[G0 + 3.35, G0 + 3.4]], oblouk: 'pul', sklo: '#e8d8b0', ram: DET, ramS: 0.12, parapet: false, sviti: 0, od: 0.05 });
    // lucerny / svítidla ani nápisy se nekreslí
  }
  okno([6.4, -6.99], [8.34, -7.05], [1.0], [[G0 + 1.0, G0 + 3.0]], { sirka: 0.9 });
  // zábradlí terasy (tmavé kovové)
  for (const [A, B] of [[[6.5, -6.95], [8.3, -7.0]], [[8.3, -7.0], [8.47, 0.95]], [[8.47, 0.95], [6.5, 0.95]]]) K.balustrada(F, A, B, EA, 0.95, ZEL, { krok: 0.3, sokl: false });

  // ===== 3) křídlo SV: 2 osy, balkony, v podkroví zastřešená terasa =====
  K.hranol(F, PW, K.dno, G0 + 0.7, SOKL, { vicko: false });
  K.hranol(F, PW, G0 + 0.7, EW, OKR, { vicko: false });
  K.rimsa(F, PW, G0 + 0.65, 0.15, 0.06, OKR2);
  K.rimsa(F, PW, R1[1] + 0.35, 0.25, 0.1, DET);
  K.rimsa(F, PW, EW - 0.35, 0.35, 0.3, DET);
  {
    const A = [7.58, 1.0], B = [7.70, 7.05];               // průčelí křídla (zapuštěné za přístavek)
    okno(A, B, [2.0], [R0, R1]);
    okno(A, B, [2.0], [[R2[0] - 0.05, R2[1] + 0.3], [R3[0] - 0.05, R3[1] + 0.3]], { parapet: false });
    okno(A, B, [4.5], [R0, R1, R2, R3], { sirka: 1.0 });
    for (const h of [R2[0], R3[0]]) {                      // balkony s kovovým zábradlím
      const G = F.sub(7.6, 1.0 + 2.0, 0);
      K.box(G, 0, 1.0, -0.95, 0.95, h - 0.3, h - 0.05, DET);
      K.box(G, 0.88, 1.0, -0.95, 0.95, h - 0.05, h + 0.95, ZEL);
      K.box(G, 0, 1.0, -0.95, -0.85, h - 0.05, h + 0.95, ZEL); K.box(G, 0, 1.0, 0.85, 0.95, h - 0.05, h + 0.95, ZEL);
    }
  }
  // SV bok křídla (ke skále, bez fotky) a SZ zadní strana
  okno([7.70, 7.05], [-8.53, 7.05], rov([7.70, 7.05], [-8.53, 7.05], 5, 1.5), [R0, R1, R2, R3]);
  okno([-8.53, 7.05], [-8.24, 1.0], [3.0], [R1, R2, R3]);
  // střecha křídla: vzadu břidlicová valba k hlavní hmotě, vpředu podkrovní terasa s dřevěnou konstrukcí a nízkou stříškou
  K.deska(F, [[-8.5, 1.0], [7.65, 1.0], [7.75, 7.1], [-8.55, 7.1]], EW, '#8f877a');
  K.sedlo(F, -8.55, 0.5, 1.0, 7.1, EW, 2.6, BRID, { valba: [true, true], presah: 0.3 });
  {
    const s0 = 1.0, s1 = 7.6, t0 = 1.1, t1 = 7.0, hS = EW + 2.3;
    for (const s of [s0 + 0.2, (s0 + s1) / 2, s1 - 0.1]) for (const t of [t0 + 0.15, t1 - 0.15]) K.box(F.sub(s, t), -0.12, 0.12, -0.12, 0.12, EW, hS, DREVO);
    K.box(F, s1 - 0.2, s1, t0, t1, EW + 0.1, EW + 1.05, ZEL);                       // zábradlí terasy do průčelí
    K.box(F, s0, s1, t1 - 0.12, t1, EW + 0.1, EW + 1.05, ZEL);
    K.box(F, s0, s1, t0, t1, hS - 0.25, hS, DREVO);                                  // vaznice
    K.sedlo(F, s0, s1 + 0.3, t0, t1, hS, 0.9, PERG, { osa: 's', valba: [0, true], presah: 0.35, tasky: false, stit: DREVO });
    K.box(F, s0 - 0.4, s0, t0, t1, EW, EW + 2.0, OKR);                                // zadní stěna terasy
    K.okna(F, [s0 - 0.4, t0], [s0 - 0.4, t1], { pocet: 2, sirka: 1.0, rady: [[EW + 0.2, EW + 2.0]], sklo: SKLO, ram: null, parapet: false, od: -0.44 });
  }

  // ===== 4) venkovní schodiště podél SV boku (ke skále) =====
  {
    const G = F.sub(10.0, 8.0, Math.PI), g1 = K.vyskaF(F, 1.0, 8.0);
    K.schody(G, 0, 9.0, -0.65, 0.65, G0 - 0.2, Math.max(G0 + 1.5, g1), 14, '#9a958c');
    const h1 = Math.max(G0 + 1.5, g1), zz = (u) => G0 - 0.2 + (h1 - G0 + 0.2) * Math.min(1, (u + 0.6) / 9.0);
    K.tram(G, [0, -0.68, zz(0) + 1.0], [9.0, -0.68, h1 + 1.0], 0.06, 0.06, ZEL);          // madlo
    for (let u = 0.3; u < 9.0; u += 1.5) K.box(G, u - 0.03, u + 0.03, -0.71, -0.65, zz(u) - 0.2, zz(u) + 1.0, ZEL);
  }
}
