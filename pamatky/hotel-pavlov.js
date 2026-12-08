// Hotel Pavlov (dříve Kaiser Wilhelm), I. P. Pavlova 71, Karlovy Vary – historizující lázeňský dům s hradními motivy:
// smetanově žlutá omítka, mansardová břidlicová střecha s vikýři, na jižní straně k Teplé středový rizalit s cimbuřím
// a balkony, na západě nárožní věž s cimbuřím a jehlancovou střechou, na severu k ulici stupňovité štíty.
// Rámec F: s ≈ východ (a = 1,5°), t ≈ sever. Rozměry: s podle dat, t podle laseru DMP 1G (střechy laser řadí do třídy 5,
// budova sahá na sever i na jih o ~1,5–2 m dál než obrys v datech). Výšky z laseru: římsa ~17,5, hřeben 22–22,5,
// rizalit 21–22,7, věž ~22,5 (+ jehlan odhadem z fotek).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const OM = '#e5d59d', OM_SV = '#eee5c4', OM_TM = '#cdbf8c', SOKL = '#b5a886', BRID = '#4d545d', BRID_SV = '#5b636c';
  const VEZ_STR = '#6d8783', SKLO = '#3e4a58', KOV = '#2a2b2e';
  const S0 = -12.5, S1 = 16.0, T0 = -5.0, T1 = 10.5, HR = 17.5;       // hlavní hmota a římsa
  const R0 = -3.6, R1 = 6.8, RT = -10.4, RH = 21.0;                      // jižní rizalit
  const RADY = [[1.8, 4.0], [5.9, 8.1], [9.9, 12.1], [13.7, 15.7]];

  const fasada = (A, B, o = {}) => K.okna(F, A, B, { rady: o.rady || RADY, sirka: 1.2, oblouk: 'seg', ram: OM_SV, ramS: 0.14, sklo: SKLO, ...o });
  const kordony = (P, hs) => { for (const h of hs) K.rimsa(F, P, h, 0.22, 0.12, OM_SV); };

  // ---------- hlavní hmota ----------
  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, P, D, 1.0, SOKL, { vicko: false });
  K.hranol(F, P, 1.0, HR, OM, { vicko: false });
  kordony(P, [4.9, 8.9, 12.8]);
  K.rimsa(F, P, HR - 0.55, 0.55, 0.45, OM_SV);
  // jih: dvě křídla po 4 osách vedle rizalitu
  fasada([S0, T0], [R0, T0], { pocet: 4, okraj: 1.2 });
  fasada([R1, T0], [S1, T0], { pocet: 4, okraj: 1.2 });
  // přízemí východního křídla: zimní zahrada s velkými okny a terasa
  K.box(F, R1 + 0.2, S1 - 0.3, T0 - 2.6, T0, D, 1.2, SOKL, { top: '#b9ad93' });
  for (let s = R1 + 0.6; s <= S1 - 0.6; s += 2.2) K.box(F, s - 0.08, s + 0.08, T0 - 2.5, T0 - 2.34, 1.2, 2.1, '#e9e4d6');
  // východ, sever, západ
  fasada([S1, T0], [S1, T1], { pocet: 5, okraj: 1.4 });
  fasada([S1, T1], [S0, T1], { pocet: 9, okraj: 1.3, ram: null });
  fasada([S0, T1], [S0, 6.6], { pocet: 1, okraj: 1.3 });
  fasada([S0, -1.4], [S0, T0], { pocet: 1, okraj: 1.3 });

  // ---------- mansardová střecha s vikýři ----------
  K.mansarda(F, S0, S1, T0, T1, HR, 3.4, 1.7, 1.2, BRID, { presah: 0.25 });
  for (const s of [-10.6, -8.4, -6.2, -4.0 + 0.4]) K.vikyr(F, s + 0.6, T0 + 0.15, Math.PI, 1.4, 2.2, HR - 0.2, 2.3, OM_SV, BRID_SV);
  for (const s of [8.0, 10.3, 12.6, 14.9]) K.vikyr(F, s, T0 + 0.15, Math.PI, 1.4, 2.2, HR - 0.2, 2.3, OM_SV, BRID_SV);
  // sever k ulici: stupňovité štíty vikýřů (pohlednice) – tenké stěny s cimbuřím
  for (let s = -10; s <= 14.5; s += 4.1) {
    const A = [s + 1.3, T1 - 0.2], B = [s - 1.3, T1 - 0.2];
    K.profil(F, A, B, [[0, HR - 0.2], [2.6, HR - 0.2], [2.6, HR + 2.2], [2.1, HR + 2.2], [2.1, HR + 3.0], [0.5, HR + 3.0], [0.5, HR + 2.2], [0, HR + 2.2]], 0.45, OM, { od: -0.45 });
    K.okna(F, A, B, { pocet: 1, sirka: 1.0, rady: [[HR + 0.4, HR + 1.9]], ram: null, parapet: false, sklo: SKLO, od: 0.03 });
  }
  // komínové fiály na východním konci (jako na fotkách)
  for (const t of [-3.6, -1.8, 7.0]) K.box(F, S1 - 1.3, S1 - 0.4, t - 0.45, t + 0.45, HR - 0.5, HR + 5.4, OM, { top: OM_SV });

  // ---------- rizalit na jihu ----------
  const PR = [[R0, RT], [R1, RT], [R1, T0 + 0.3], [R0, T0 + 0.3]];
  K.hranol(F, PR, D, 1.0, SOKL, { vicko: false });
  K.hranol(F, PR, 1.0, RH, OM, { vicko: '#8d8f8e' });
  kordony(PR, [4.9, 8.9, 12.8]);
  K.rimsa(F, PR, HR - 0.55, 0.55, 0.45, OM_SV);
  fasada([R0, RT], [R1, RT], { pocet: 4, okraj: 1.6, rady: [...RADY, [18.2, 19.8]] });
  fasada([R1, RT], [R1, T0], { pocet: 1, okraj: 1.4 });
  fasada([R0, T0], [R0, RT], { pocet: 1, okraj: 1.4 });
  // balkony s litinovým zábradlím
  for (const [h, s0, s1] of [[5.75, -0.6, 4.4], [9.75, -2.8, 6.0], [13.55, -0.6, 4.4]]) {
    K.box(F, s0, s1, RT - 1.0, RT, h - 0.25, h, OM_TM);
    K.box(F, s0, s1, RT - 1.0, RT - 0.92, h, h + 0.9, '#45423f');
  }
  // cimbuří: boční části s fiálami, střed vyšší se zuby
  const cim = (sa, sb, h, v, n, t = RT) => {
    K.box(F, sa, sb, t, t + 0.5, h, h + v, OM);
    const w = (sb - sa) / (2 * n - 1);
    for (let i = 0; i < n; i++) K.box(F, sa + 2 * i * w, sa + (2 * i + 1) * w, t, t + 0.5, h + v, h + v + 0.8, OM, { top: OM_SV });
  };
  cim(R0, R1, RH, 0.5, 6);
  K.box(F, -0.6, 4.0, RT, RT + 0.8, RH, RH + 2.4, OM, { top: OM_SV });
  for (let i = 0; i < 4; i++) { const s = -0.6 + i * 1.53; K.box(F, s, s + 0.7, RT, RT + 0.8, RH + 2.4, RH + 3.3, OM, { top: OM_SV }); }
  K.okna(F, [-0.6, RT], [4.0, RT], { pocet: 2, sirka: 0.9, rady: [[RH + 0.3, RH + 1.9]], oblouk: 'pul', ram: null, parapet: false, sklo: SKLO });
  for (const s of [R0 + 0.35, R1 - 0.35, -1.1, 4.5]) K.box(F, s - 0.35, s + 0.35, RT - 0.1, RT + 0.6, RH - 0.5, (s > -2 && s < 5) ? RH + 4.0 : RH + 1.9, OM, { top: OM_SV });

  // ---------- nárožní věž na západě ----------
  const VS = -13.4, VT = 2.6, W = 3.4, CH = 1.1;                      // střed, polovina šířky, zkosení rohů
  const V = [[W - CH, -W], [W, -W + CH], [W, W - CH], [W - CH, W], [-W + CH, W], [-W, W - CH], [-W, -W + CH], [-W + CH, -W]];
  const G = F.sub(VS, VT);
  const VH = 21.2;
  K.hranol(G, V, D, 1.0, SOKL, { vicko: false });
  K.hranol(G, V, 1.0, VH, OM, { vicko: '#8d8f8e' });
  K.rimsa(G, V, 16.9, 0.5, 0.4, OM_SV);
  for (const h of [4.9, 8.9, 12.8]) K.rimsa(G, V, h, 0.22, 0.12, OM_SV);
  for (let i = 0; i < V.length; i++) {
    const A = V[i], B = V[(i + 1) % V.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (L > 3 && A[0] > -W) continue;                                  // stěna do hmoty domu bez oken
    if (L > 3) G && K.okna(G, A, B, { rady: [...RADY, [17.9, 19.9]], pocet: 2, sirka: 1.15, okraj: 1.1, oblouk: 'seg', ram: OM_SV, ramS: 0.14, sklo: SKLO });
  }
  // cimbuří na věži
  for (let i = 0; i < V.length; i++) {
    const A = V[i], B = V[(i + 1) % V.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]);
    const H = G.sub(A[0], A[1], a);
    K.box(H, 0, L, -0.45, 0.1, VH, VH + 0.6, OM, { top: OM_SV });
    const n = Math.max(1, Math.round(L / 1.1));
    for (let k = 0; k < n; k++) { const u = (k + 0.25) * L / n; K.box(H, u, u + L / n * 0.5, -0.45, 0.1, VH + 0.6, VH + 1.3, OM, { top: OM_SV }); }
  }
  for (const [s, t] of [[-W + 0.3, -W + 0.3], [-W + 0.3, W - 0.3]]) K.box(G, s - 0.35, s + 0.35, t - 0.35, t + 0.35, VH, VH + 2.6, OM, { top: OM_SV });
  K.jehlan(G, 0, 0, W - 0.5, 0, VH + 0.4, VH + 7.6, 8, VEZ_STR, { rot: Math.PI / 8 });
  K.vikyr(G, -W + 1.2, 0, Math.PI / 2, 0.9, 0.9, VH + 1.0, 1.1, OM_SV, VEZ_STR);
  K.box(G, -0.05, 0.05, -0.05, 0.05, VH + 7.6, VH + 9.0, KOV);
}
