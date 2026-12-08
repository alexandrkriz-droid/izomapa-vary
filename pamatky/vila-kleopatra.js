// Vila Kleopatra (Petra Velikého 990), historizující vila se švýcarskými prvky. Modelář: modelar-x.
// Meruňková omítka s bílými šambránami a pásy, bosáž v přízemí, břidlicové valbové střechy s širokými hnědými dřevěnými
// podbitími a konzolami. Na J nároží osmiboká věž s vysokou jehlancovou střechou, vikýřem a tyčí, na Z nároží válcová věžička
// se zvonovou střechou. JZ zahradní průčelí (k divákovi): štítový rizalit s trojicemi oken a velkým kovovým balkonem, v koutě
// u věže lodžie se sloupky a stříškou. SV průčelí k nádvoří (fotka 02): vyšší hlavní blok se vstupem a nižší křídlo se štítem.
// Fotky z Commons 01–10 (Zorka Sojka), ortofoto; laser bez dat, výšky podle podlaží na fotkách (od zahrady o podlaží víc).
// Rámec K.F: +s = SZ, −s = JV, +t = JZ (zahrada, k divákovi), −t = SV (nádvoří s pergolami).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e6c39b', DET = '#f2ebdb', BOS = '#d8b386', SOKL = '#c2a582', BRID = '#4d535b', DREVO = '#5b3d2b';
  const SKLO = '#3e4a56', RAM = '#f6f3ea', KOV = '#2c2d31';
  const E = 16.0, E2 = 13.0;                                      // okap hlavního bloku a křídla
  const R0 = [0.9, 2.3], R1 = [3.6, 5.8], R2 = [7.0, 9.2], R3 = [10.4, 12.4], R4 = [13.5, 15.0];
  const lic = (str, x, c0, c1) => (str === '-s' ? [[x, c1], [x, c0]] : str === '+s' ? [[x, c0], [x, c1]] : str === '-t' ? [[c0, x], [c1, x]] : [[c1, x], [c0, x]]);
  const uNa = (str, c0, c1, c) => (str === '-s' || str === '+t' ? c1 - c : c - c0);
  const okna = (AB, us, r, o = {}) => K.okna(F, AB[0], AB[1], { pozice: us, pocet: us.length, sirka: o.w ?? 1.2, rady: [r], oblouk: o.oblouk, sklo: SKLO, ram: DET, ramS: 0.15, pricle: RAM, od: 0.05, parapet: true });
  const balkon = (AB, u, w, h, hl = 0.9, col = KOV) => {
    const [A, B] = AB, ang = Math.atan2(B[1] - A[1], B[0] - A[0]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const H = F.sub(A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L, ang);
    K.box(H, -w / 2, w / 2, -hl, 0, h - 0.3, h, DET);
    for (const k of [-w / 2 + 0.35, w / 2 - 0.35]) K.box(H, k - 0.13, k + 0.13, -hl + 0.15, 0, h - 1.0, h - 0.3, DET);
    K.balustrada(H, [-w / 2 + 0.05, -hl + 0.06], [w / 2 - 0.05, -hl + 0.06], h, 1.0, col, { krok: col === KOV ? 0.22 : 0.3, sokl: false });
  };
  const hmota = (P, h1, o = {}) => {
    K.hranol(F, P, K.dno, 0.6, SOKL, { vicko: false });
    K.hranol(F, P, 0.6, h1, ZED, { vicko: DET });
    K.rimsa(F, P, 0.6, 0.2, 0.08, DET);
    K.rimsa(F, P, 3.0, 0.3, 0.12, DET);                           // pás nad zahradním podlažím
    K.rimsa(F, P, 6.4, 0.3, 0.14, DET);                           // kordon nad přízemím
    if (!o.bezRims) K.rimsa(F, P, 9.8, 0.18, 0.08, DET);
    for (const e of K.hrany(F, P)) K.pasy(F, e.A, e.B, 3.3, 6.4, 0.5, BOS);
    K.rimsa(F, P, h1 - 0.35, 0.35, 0.95, DREVO);                  // široké dřevěné podbití
  };

  // ===== 1) hmoty =====
  const S0 = -11.4, SM = 0.1, T0 = -9.0, T1 = 9.1;              // hlavní blok
  const HL = [[S0, T0], [SM, T0], [SM, T1], [-6.2, T1], [-6.2, 2.9], [S0, 2.9]];
  hmota(HL, E);
  const W0 = SM, W1 = 9.4, WT0 = -4.5, WT1 = 7.6;                // křídlo
  const KR = [[W0, WT0], [W1, WT0], [W1, WT1], [W0, WT1]];
  hmota(KR, E2, { bezRims: true });
  const BAY = [[W1, -3.9], [12.4, -3.9], [12.4, 0.1], [W1, 0.1]];   // přístavek na SZ (schodiště)
  hmota(BAY, 10.0, { bezRims: true });
  // SV střední arkýř hlavního bloku nad vstupem
  const AR = [[-7.4, T0 - 0.4], [-3.6, T0 - 0.4], [-3.6, T0 + 0.1], [-7.4, T0 + 0.1]];
  K.hranol(F, AR, 6.4, E - 0.4, ZED, { vicko: DET });

  // ===== 2) okna a balkony =====
  // JZ štítový rizalit (t = T1, s −6,2..0,1): trojice oken, velký kovový balkon (fotky 01, 07)
  {
    const AB = lic('+t', T1, -6.2, SM), u = 3.15;
    okna(AB, [u - 1.05, u, u + 1.05], R0, { w: 0.75, oblouk: 'seg' });
    okna(AB, [u - 1.05, u, u + 1.05], R1, { w: 0.8, oblouk: 'pul' });
    okna(AB, [u - 1.05, u, u + 1.05], R2, { w: 0.8 });
    okna(AB, [u - 1.05, u, u + 1.05], R3, { w: 0.8 });
    okna(AB, [u - 0.6, u + 0.6], R4, { w: 0.85, oblouk: 'pul' });
    balkon(AB, u, 5.0, R2[0] - 0.2, 1.3);
    balkon(AB, u, 3.6, R4[0], 0.6);
    K.pilastry(F, AB[0], AB[1], [0.3, 6.0], 0.45, 0.1, 0.6, E - 0.4, DET);
  }
  // JZ průčelí křídla (t = WT1, s 0,1..6,2) a JV bok hlavního bloku (s = S0)
  {
    const AB = lic('+t', WT1, SM, 6.2);
    for (const [r, ob] of [[R0, 'seg'], [R1, 'pul'], [R2, 0], [R3, 0]]) okna(AB, [1.6, 4.4], r, { oblouk: ob });
    balkon(AB, 3.0, 4.4, R3[0], 0.8);
    const AJ = lic('-s', S0, T0, 2.9);
    for (const [r, ob] of [[R0, 'seg'], [R1, 'pul'], [R2, 0], [R3, 0], [R4, 'pul']]) okna(AJ, [2.0, 5.9, 9.8], r, { oblouk: ob });
    balkon(AJ, 9.8, 2.2, R4[0], 0.7);
  }
  // SV průčelí hlavního bloku (nádvoří, fotka 02): krajní osy, arkýř s trojicemi, vstup se schodištěm
  {
    const AB = lic('-t', T0, S0, SM);
    for (const [r, ob] of [[R1, 'pul'], [R2, 0], [R3, 0]]) okna(AB, [1.9, 9.6], r, { oblouk: ob });
    okna(AB, [1.9, 9.6], R4, { w: 0.9, oblouk: 'pul' });
    const AA = lic('-t', T0 - 0.4, -7.4, -3.6);
    for (const r of [R2, R3]) okna(AA, [0.75, 1.9, 3.05], r, { w: 0.75 });
    okna(AA, [1.35, 2.45], R4, { w: 0.8, oblouk: 'pul' });
    balkon(AA, 1.9, 4.2, R2[0] - 0.1, 0.5, RAM);
    K.dvere(F, AB[0], AB[1], 5.9, 1.5, 5.6, { h0: 2.2, oblouk: 'pul', barva: '#5a2f24', ram: DET, ramS: 0.2 });
    okna(AB, [4.0, 7.8], R1, { w: 1.1, oblouk: 'pul' });
    K.schody(F.sub(-5.5, T0 - 0.4, Math.PI / 2), -2.6, 0, -1.0, 1.0, K.vyskaF(F, -5.5, T0 - 2.8), 2.2, 7, '#9a5a4c');
  }
  // SV štít křídla (t = WT0): tři osy, štít s oknem
  {
    const AB = lic('-t', WT0, W0, W1);
    for (const [r, ob] of [[R1, 'pul'], [R2, 0], [R3, 0]]) okna(AB, [1.7, 4.65, 7.6], r, { oblouk: ob });
    balkon(AB, 7.6, 2.0, R3[0], 0.6);
  }
  // SZ strana (odvrácená): pravidelná okna
  {
    const AB = lic('+s', W1, 0.1, WT1), AC = lic('+s', 12.4, -3.9, 0.1);
    for (const r of [R0, R1, R2, R3]) { okna(AB, [3.7, 6.2], r); okna(AC, [2.0], r, { w: 1.0 }); }
  }
  // lodžie v koutě u věže (JZ, fotky 01 a 07): podesta s balustrádou, dva sloupky, stříška se štítkem
  {
    const s0 = -7.7, s1 = -6.2, t1 = T1 - 0.2;
    K.box(F, s0, s1, 2.9, t1, R2[0] - 0.5, R2[0] - 0.1, DET);
    K.box(F, s0 + 0.3, s1 - 0.3, t1 - 0.8, t1, R2[0] - 1.4, R2[0] - 0.5, DET);
    K.balustrada(F, [s1, t1], [s0, t1], R2[0] - 0.1, 0.95, RAM, { krok: 0.3 });
    K.sloupy(F, [s0 + 0.2, t1 - 0.15], [s1 - 0.2, t1 - 0.15], 2, R2[0] - 0.1, R3[1] + 0.3, 0.14, DET);
    K.sedlo(F, s0 - 0.1, s1 + 0.1, 3.4, t1 + 0.4, R3[1] + 0.3, 1.5, BRID, { osa: 't', presah: 0.15, valba: [1.0, 0], stit: ZED });
  }

  // ===== 3) střechy =====
  // hlavní blok: valba s hřebenem napříč (JZ–SV), široké přesahy; JV vikýřový štít s kulatým oknem (fotka 07)
  K.sedlo(F, S0, SM, T0, T1, E, 6.0, BRID, { osa: 't', valba: [3.2, 0], presah: 0.9, stit: false });
  {                                                               // JZ polovalbový štít s balkonem (fotka 01)
    const hw = (SM - S0) / 2, mid = (S0 + SM) / 2, v = 6.0, hj = E + 3.6, sx = hw * (E + v - hj) / v;
    K.profil(F, [SM, T1], [S0, T1], [[0, E], [hw - sx, hj], [hw + sx, hj], [2 * hw, E]], 0.35, ZED, { od: -0.35 });
    K.lem(F, [SM, T1], [S0, T1], [[0, E], [hw - sx, hj], [hw + sx, hj], [2 * hw, E]], DREVO, 0.2, 0.9, 0.0);
    const a = [mid - sx - 0.2, T1 + 0.4, hj - 0.1], b = [mid + sx + 0.2, T1 + 0.4, hj - 0.1], c = [mid, T1 - 1.6, E + v];
    K.tri('R', F, a, b, c, BRID); K.tri('R', F, b, a, c, BRID);
    K.okna(F, [SM, T1], [S0, T1], { pozice: [hw], pocet: 1, sirka: 1.0, rady: [[E + 0.4, E + 2.3]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, od: 0.05 });
  }
  K.hranol(F, AR, E - 0.4, E + 0.9, ZED, { vicko: false });
  K.sedlo(F, -7.4, -3.6, T0 - 0.4, T0 + 3.0, E + 0.9, 2.0, BRID, { osa: 't', valba: [1.2, 0], presah: 0.4 });
  {
    const t0 = -8.2, t1 = -3.4, A = [S0, t1], B = [S0, t0];
    K.stit(F, A, B, E - 0.35, 3.4, ZED, 'troj', { tl: 0.45, od: -0.4, lem: DREVO });
    K.okna(F, A, B, { pozice: [2.4], pocet: 1, sirka: 0.9, rady: [[E + 0.5, E + 1.6]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, od: 0.1 });
    K.sedlo(F, S0 - 0.6, -6.0, t0 - 0.2, t1 + 0.2, E - 0.35, 3.5, BRID, { presah: 0.6, stit: false });
  }
  // křídlo: sedlo se štítem k nádvoří (SV), k zahradě valba (věžička)
  K.stit(F, [W0, WT0], [W1, WT0], E2 - 0.35, 4.6, ZED, 'troj', { tl: 0.4, od: -0.35, lem: DREVO });
  K.okna(F, [W0, WT0], [W1, WT0], { pozice: [4.65], pocet: 1, sirka: 1.4, rady: [[E2 + 0.3, E2 + 2.0]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, od: 0.1 });
  K.sedlo(F, W0, W1, WT0, WT1, E2, 4.6, BRID, { osa: 't', valba: [0, 3.0], presah: 0.8, stit: false });
  K.sedlo(F, W1, 12.4, -3.9, 0.1, 10.0, 2.2, BRID, { osa: 's', valba: [0, 2.0], presah: 0.5, stit: false });
  K.vikyr(F, 2.4, 1.5, Math.PI, 1.4, 1.6, E2 + 0.6, 1.8, ZED, BRID, { ram: RAM });

  // ===== 4) věže =====
  // J nároží: osmiboká věž, nad římsou vlys s dřevěným podbitím, jehlanová střecha s vikýřem a tyčí
  {
    const cs = -9.8, ct = 5.2, r = 2.5, n = 8, rot = Math.PI / 8, VT = E + 2.0;
    const P8 = Array.from({ length: n }, (_, i) => [cs + r * Math.cos(rot + i * 2 * Math.PI / n), ct + r * Math.sin(rot + i * 2 * Math.PI / n)]);
    hmota(P8, VT);
    for (const e of K.hrany(F, P8)) {
      if (e.divak < -0.3) continue;
      for (const [rr, ob] of [[R0, 'seg'], [R1, 'pul'], [R2, 0], [R3, 0], [R4, 0]]) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.85, rady: [rr], oblouk: ob, sklo: SKLO, ram: DET, ramS: 0.13, pricle: RAM, od: 0.05 });
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 1.2, rady: [[E + 0.3, E + 1.2]], sklo: K.sv(ZED, 0.85), ram: DET, ramS: 0.08, parapet: false, sviti: 0 });   // vlys
    }
    K.jehlan(F, cs, ct, r + 0.5, 1.2, VT, VT + 2.4, n, BRID, { rot });
    K.jehlan(F, cs, ct, 1.2, 0.05, VT + 2.4, VT + 8.0, n, BRID, { rot });
    const kd = F.kDivakovi, H = F.sub(cs + kd[0] * 1.9, ct + kd[1] * 1.9, Math.atan2(kd[1], kd[0]) - Math.PI / 2);
    K.box(H, -0.6, 0.6, -1.2, 0, VT + 0.6, VT + 2.4, DREVO);
    K.okna(H, [0.45, 0], [-0.45, 0], { pocet: 1, sirka: 0.7, rady: [[VT + 0.9, VT + 2.1]], sklo: SKLO, ram: RAM, ramS: 0.07, parapet: false });
    K.sedlo(H, -0.65, 0.65, -1.4, 0.2, VT + 2.4, 1.0, BRID, { osa: 't', presah: 0.1, stit: DREVO });
    K.box(F.sub(cs, ct), -0.04, 0.04, -0.04, 0.04, VT + 7.9, VT + 10.0, KOV);
  }
  // Z nároží: válcová věžička se zvonovou střechou a vikýřkem
  {
    const cs = 8.3, ct = 7.0, r = 2.0, VT = E2 + 1.2;
    K.valec(F, cs, ct, r, K.dno, VT, 14, ZED);
    K.rotace(F, cs, ct, 0.6, [[r + 0.08, 0], [r + 0.08, 0.2]], 14, DET, { buf: 'X' });
    for (const h of [3.0, 6.4]) K.rotace(F, cs, ct, h, [[r + 0.12, 0], [r + 0.12, 0.3]], 14, DET, { buf: 'X' });
    K.rotace(F, cs, ct, R2[0] - 0.35, [[r + 0.8, 0], [r + 0.8, 0.3]], 14, DET, { buf: 'X' });      // obíhající balkon
    for (let i = 0; i < 5; i++) {
      const a = Math.atan2(F.kDivakovi[1], F.kDivakovi[0]) + (i - 2) * 0.6, H = F.sub(cs + Math.cos(a) * r, ct + Math.sin(a) * r, a - Math.PI / 2);
      for (const [rr, ob] of [[R0, 'seg'], [R1, 'pul'], [R2, 0], [R3, 0]]) if (i % 2 === 0 || rr === R2) K.okna(H, [0.4, 0], [-0.4, 0], { pocet: 1, sirka: 0.7, rady: [rr], oblouk: ob, sklo: SKLO, ram: DET, ramS: 0.1, pricle: RAM, parapet: false, od: 0.03 });
      if (i < 4) { const b = a + 0.3; K.box(F.sub(cs + Math.cos(b) * (r + 0.75), ct + Math.sin(b) * (r + 0.75), b), -0.03, 0.03, -0.55, 0.55, R2[0] - 0.05, R2[0] + 0.9, KOV); }
    }
    K.rotace(F, cs, ct, VT - 0.3, [[r + 0.7, 0], [r + 0.5, 0.3], [r * 0.75, 1.1], [r * 0.5, 2.0], [r * 0.4, 2.6], [0.25, 3.4], [0.05, 4.2]], 12, BRID);
    K.box(F.sub(cs, ct), -0.04, 0.04, -0.04, 0.04, VT + 3.9, VT + 5.6, KOV);
  }
  // komíny
  for (const [s, t] of [[-3.0, -2.0], [-8.5, -6.0], [4.5, -1.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.35, 0.35, (s > 0 ? E2 : E) + 3.0, (s > 0 ? E2 : E) + 5.6, '#cdb894', { top: '#5b5a57' });
}
