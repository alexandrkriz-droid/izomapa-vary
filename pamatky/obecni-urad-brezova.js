// Obecní úřad Březová (radnice, Hamerská 104). Modelář: modelar-a.
// Dvoupodlažní dům s vysokou sedlovou střechou z tmavě červeného plechu, okapem do ulice (JV) a štítovými zdmi na SV
// a JZ (na JZ přiléhá nízká hasičská zbrojnice). Uliční průčelí citronově žluté, 5 os, rustika v přízemí, kordonová
// římsa s vlysem, okna v šambránách s ozdobnými nadokenními klenáky, ve střední ose vstup a nad ním slepé okno,
// nad ní secesní volutový štít s oválným okénkem (nápis RADNICE vynechán). Boční štítové zdi sytě žluté, hladké, okna
// v ostění, sytější žlutý pás mezi patry a podél krajnic štítu.
// Podle fotek z Commons 01 (JZ štít nad zbrojnicí a průčelí), 02 (průčelí a SV štít), 03 (průčelí), ortofota a laseru
// (hřeben ~12,9 m). Rámec K.F: s napříč domem (+s = JV, ulice), t podél ulice (+t = SV).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const PRUC = '#d3d35c', ORN = '#e6e192', BOK = '#e6c94a', PAS = '#d9b52e', SOKL = '#8f908e', SOKL2 = '#d8d3c2';
  const STR = '#7c3a3e', RAM = '#f1efe6', SKLO = '#39414b';
  const S0 = -7.05, S1 = 7.05, T0 = -6.7, T1 = 6.7, EH = 8.0, VR = 4.9;   // okap, výška střechy (hřeben 12,9 m)
  const k = VR / ((S1 - S0) / 2);

  for (let s = S0; s <= S1; s += 3) for (let t = T0; t <= T1; t += 3) K.stromyPryc(F, s, t, 2.2);

  // ---------- hmota ----------
  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  const FR = [[S1, T0], [S1, T1]], NE = [[S1, T1], [S0, T1]], SW = [[S0, T0], [S1, T0]], BK = [[S0, T0], [S0, T1]];
  K.hranol(F, P, D, 0.7, SOKL, { vicko: false });
  K.hranol(F, P, 0.7, EH, BOK, { vicko: false });
  K.box(F, S1 - 0.02, S1 + 0.06, T0, T1, 0.7, EH, PRUC);                 // průčelí (citronová omítka)
  K.box(F, S0 - 0.02, S1 - 0.02, T1 - 0.02, T1 + 0.04, D, 0.9, SOKL2);    // světlý sokl SV (svah)
  // ---------- uliční průčelí ----------
  const U = [2.0, 4.35, 6.7, 9.05, 11.4];
  K.pasy(F, FR[0], FR[1], 0.7, 3.3, 0.38, K.sv(PRUC, 0.86), { od: 0.08 });
  K.rimsa(F, [[S1, T0], [S1 + 0.08, T0], [S1 + 0.08, T1], [S1, T1]], 3.3, 0.35, 0.1, ORN);
  K.rimsa(F, [[S1, T0], [S1 + 0.08, T0], [S1 + 0.08, T1], [S1, T1]], 3.95, 0.25, 0.16, K.sv(PRUC, 0.92));
  K.rimsa(F, [[S1, T0], [S1 + 0.08, T0], [S1 + 0.08, T1], [S1, T1]], EH - 0.55, 0.55, 0.32, ORN);
  const okn = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, rady, sirka: o.w ?? 0.95, sklo: o.sklo ?? SKLO, ram: o.ram === undefined ? RAM : o.ram, ramS: o.rs ?? 0.1, pricle: o.pricle ?? RAM, parapet: true, sviti: 0.3, od: o.od ?? 0.1 });
  okn(FR[0], FR[1], [U[0], U[1], U[3], U[4]], [[1.15, 3.0]], { ram: ORN, rs: 0.2 });
  okn(FR[0], FR[1], [U[0], U[1], U[3], U[4]], [[4.65, 6.75]], { ram: ORN, rs: 0.2 });
  okn(FR[0], FR[1], [U[2]], [[4.65, 6.75]], { sklo: K.sv(PRUC, 0.94), ram: ORN, rs: 0.2, pricle: null });        // slepé okno
  K.dvere(F, FR[0], FR[1], U[2], 1.1, 3.0, { barva: '#5f6466', ram: ORN, ramS: 0.18, h0: 0.7, od: 0.1 });
  for (const u of U) {                                                // nadokenní ozdoby (klenáky), vlys pod kordonem
    const G = F.sub(S1, T1 - u, 0);
    K.box(G, 0.06, 0.2, -0.3, 0.3, 6.85, 7.15, ORN); K.box(G, 0.06, 0.22, -0.12, 0.12, 7.15, 7.35, ORN);
    K.box(G, 0.06, 0.18, -0.25, 0.25, 3.1, 3.3, ORN); K.box(G, 0.06, 0.2, -0.45, 0.45, 3.65, 3.85, K.sv(ORN, 0.95));
  }
  // secesní štít nad střední osou s oválným okénkem a krytou stříškou za ním
  { const A = [S1 + 0.05, -2.7], B = [S1 + 0.05, 2.7];
    K.sedlo(F, S1 - 4.6, S1, -2.3, 2.3, EH - 0.2, 3.1, STR, { presah: 0.2, stit: false, tasky: false });
    K.stit(F, A, B, EH, 3.7, PRUC, 'vlna', { tl: 0.4, od: -0.35, lem: ORN });
    K.hodiny(F, A, B, 2.7, EH + 2.35, 0.32, { cifernik: '#3b4048', ram: ORN, od: 0.07 });
    K.box(F.sub(S1, 0, 0), 0.05, 0.16, -1.0, 1.0, EH + 0.7, EH + 1.3, ORN); }
  // ---------- štítové zdi ----------
  const stitPas = (A, B) => {                                         // sytější pás podél krajnic štítu
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.profil(F, A, B, [[0, EH - 0.4], [L / 2, EH + VR - 0.4], [L, EH - 0.4], [L, EH - 1.0], [L / 2, EH + VR - 1.0], [0, EH - 1.0]], 0.02, PAS, { od: 0.02 });
  };
  // SV štít (z ulice vidět, k divákovi odvrácený): okna podle fotky 02
  { const [A, B] = NE;
    okn(A, B, [2.5, 4.9, 7.3, 9.6], [[4.6, 6.4]], { ram: PAS, rs: 0.18, pricle: null, od: 0.04 });
    okn(A, B, [11.5, 12.8], [[3.4, 4.3]], { w: 0.6, ram: PAS, rs: 0.14, pricle: null, od: 0.04 });
    okn(A, B, [9.6, 11.5], [[1.4, 2.9]], { w: 0.75, ram: PAS, rs: 0.16, pricle: null, od: 0.04 });
    okn(A, B, [4.3, 6.1, 7.9, 9.7], [[9.0, 10.1]], { w: 0.65, ram: PAS, rs: 0.15, pricle: null, od: 0.04 });
    K.profil(F, A, B, [[0, 3.7], [14.1, 3.7], [14.1, 4.15], [0, 4.15]], 0.02, PAS, { od: 0.02 });
    stitPas(A, B); }
  // JZ štít nad zbrojnicí (k divákovi): okna patra a podkroví podle fotky 01, přízemí zakryté zbrojnicí
  { const [A, B] = SW;
    okn(A, B, [12.2, 9.9, 7.6], [[4.6, 6.4]], { ram: PAS, rs: 0.18, pricle: null, od: 0.04 });
    okn(A, B, [9.9, 7.6, 5.4], [[8.8, 10.0]], { w: 0.75, ram: PAS, rs: 0.16, pricle: null, od: 0.04 });
    K.profil(F, A, B, [[0, 7.6], [14.1, 7.6], [14.1, 8.1], [0, 8.1]], 0.02, PAS, { od: 0.02 });
    stitPas(A, B); }
  // zadní strana (SZ): jednoduchý rytmus
  okn(BK[1], BK[0], [2.2, 4.6, 6.7, 8.8, 11.2], [[1.3, 2.9], [4.6, 6.4]], { ram: PAS, rs: 0.14, pricle: null, od: 0.04 });

  // ---------- střecha ----------
  K.sedlo(F, S0, S1, T0, T1, EH, VR, STR, { osa: 't', presah: 0.35, stit: BOK, tasky: false });
  K.box(F, -0.6, 0.0, T0 + 0.9, T0 + 1.6, EH + VR - 0.8, EH + VR + 0.9, BOK, { top: '#4c4643' });   // komín u JZ štítu
  for (const t of [-3.5, 3.5]) { const G = F.sub(3.0, t, 0); K.quad('X', G, [-0.45, -0.4, EH + (S1 - 2.55) * k + 0.06], [0.45, -0.4, EH + (S1 - 3.45) * k + 0.06], [0.45, 0.4, EH + (S1 - 3.45) * k + 0.06], [-0.45, 0.4, EH + (S1 - 2.55) * k + 0.06], '#3b4450'); }
}
