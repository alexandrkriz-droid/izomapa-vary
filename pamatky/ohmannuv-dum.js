// Ohmannův výtahový dům, Zámecký vrch (za Tržní kolonádou, přiléhá k Zámecké věži ze SV). Modelář: modelar-r.
// Žlutá omítnutá budova: ve vyšším podlaží velká okna s půlkruhovým záklenkem a kruhové okno (oculus), pod nimi
// balkon, níž úzká okna; nad hlavní (SV) částí strmá břidlicová valbová střecha s malou osmibokou věžičkou se špičkou,
// část u věže a severozápadní křídlo s plochou střechou a terasou se zábradlím. Podle fotek z Commons ze sady
// Zámecké věže (zamecka-vez/fotky 01 a 08: dům vpravo od věže za kolonádou); vlastní sada domu (Commons) ho
// neukazuje. Výška podle vztahu k Zámecké věži na fotkách (okap zhruba v úrovni horní hrany kamenného soklu věže)
// a k jejímu modelu, který skálu pod věží vynechává (věž stojí v mapě na terénu ulice): okap ~5 m, věžička ~10 m.
// Laser bez použitelných bodů. Rámec F = K.F: +s = SV, −s = JZ (k věži), +t = SZ, −t = JV (k Tržní kolonádě).
export default function (M, K) {
  const F = K.F;
  const ZLUTA = '#d8bd72', DET = '#ece1b6', SOKL = '#a49a86', BRID = '#4c535c', BRID2 = '#41474f', SKLO = '#3f4955';
  const ZEL = '#3a3c3e', TERASA = '#a9a294';
  const E = 5.0;                                          // okap nad M.g
  const P = K.pudorys(0, F, 0.2);
  for (let s = -6; s <= 6; s += 2) for (let t = -5; t <= 5; t += 2) K.stromyPryc(F, s, t, 1.3);

  // ===== hmota, římsy, plochá střecha (terasa) =====
  K.hranol(F, P, K.dno, 0.4, SOKL, { vicko: false });
  K.hranol(F, P, 0.4, E, ZLUTA, { vicko: TERASA });
  K.rimsa(F, P, 2.15, 0.18, 0.08, DET);                   // kordon pod balkony
  K.rimsa(F, P, E - 0.4, 0.4, 0.3, DET);                  // korunní římsa
  // zábradlí terasy na ploché části (u věže a nad SZ křídlem), ne pod valbovou střechou
  const G = F.sub(5.3, -4.1, -0.1455);                    // rámec u východního nároží, s' podél JV průčelí, t' k SZ
  const s0 = -6.2, s1 = 0.15, t0 = -0.05, t1 = 5.25, V = 2.6;
  const podValbou = (s, t) => { const [x, y] = F.xy(s, t), [a, b] = G.st(x, y); return a > s0 - 0.6 && a < s1 + 0.6 && b > t0 - 0.6 && b < t1 + 0.6; };
  for (const e of K.hrany(F, P)) {
    if (e.soused > 0.5) continue;                         // stěna u Zámecké věže
    const n = Math.max(1, Math.round(e.L / 0.5)), d = [(e.B[0] - e.A[0]) / n, (e.B[1] - e.A[1]) / n];
    let i0 = -1;
    for (let i = 0; i <= n; i++) {
      const ven = i < n && !podValbou(e.A[0] + d[0] * (i + 0.5), e.A[1] + d[1] * (i + 0.5));
      if (ven && i0 < 0) i0 = i;
      if (!ven && i0 >= 0) { K.balustrada(F, [e.A[0] + d[0] * i0, e.A[1] + d[1] * i0], [e.A[0] + d[0] * i, e.A[1] + d[1] * i], E, 0.9, ZEL, { krok: 0.35, sokl: false }); i0 = -1; }
    }
  }

  // ===== okna =====
  const ok = (A, B, poz, o) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sklo: SKLO, ram: DET, ramS: 0.12, pricle: '#f3efe2', ...o });
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.2 || e.soused > 0.5) continue;
    const n = Math.max(1, Math.round((e.L - 1.2) / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    ok(e.A, e.B, poz, { sirka: 0.75, rady: [[0.8, 1.9]] });                        // spodní podlaží: úzká okna
    const jv = e.n[1] < -0.8 && e.L > 8;                                            // JV průčelí ke kolonádě (fotky)
    if (jv) {
      // dvě velká okna s půlkruhovým záklenkem a oculus, pod nimi balkon se zábradlím
      ok(e.A, e.B, [e.L - 5.6, e.L - 3.6], { sirka: 1.3, rady: [[2.55, 3.85]], oblouk: 'pul', pricle: '#f3efe2' });
      K.okna(F, e.A, e.B, { pozice: [e.L - 1.6], pocet: 1, sirka: 0.7, rady: [[3.45, 3.5]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.1, parapet: false });
      K.okna(F, e.A, e.B, { pozice: [e.L - 1.6], pocet: 1, sirka: 0.7, rady: [[3.1, 3.45]], sklo: SKLO, ram: null, parapet: false });
      ok(e.A, e.B, [2.2, 4.6], { sirka: 0.9, rady: [[2.6, 4.1]] });
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], G = F.sub(e.A[0] + d[0] * (e.L - 4.6), e.A[1] + d[1] * (e.L - 4.6), Math.atan2(d[1], d[0]));
      K.box(G, -2.0, 2.0, -0.9, 0, 2.3, 2.45, DET);
      K.box(G, -2.0, 2.0, -0.9, -0.82, 2.45, 3.3, ZEL);
    } else ok(e.A, e.B, poz, { sirka: e.L < 6 ? 1.2 : 1.0, rady: [[2.6, 3.95]], oblouk: e.L < 6 ? 'pul' : 0 });
  }

  // ===== strmá valbová střecha nad SV částí s věžičkou =====
  K.valba(G, s0, s1, t0, t1, E, V, BRID, { presah: 0.35 });
  K.deska(G, [[s0 - 0.35, t0 - 0.35], [s1 + 0.35, t0 - 0.35], [s1 + 0.35, t1 + 0.35], [s0 - 0.35, t1 + 0.35]], E - 0.35 * V / ((t1 - t0) / 2) - 0.02, '#6d6658');
  K.vikyr(G, (s0 + s1) / 2, t0 + 0.4, Math.PI, 0.9, 1.2, E + 0.3, 0.9, DET, BRID2);
  // osmiboká věžička s lucernou a jehlanovou špičkou
  const cs = (s0 + s1) / 2, ct = (t0 + t1) / 2, h0 = E + V - 0.6, rot = Math.PI / 8;
  K.jehlan(G, cs, ct, 0.8, 0.75, h0, h0 + 0.5, 8, BRID2, { rot, buf: 'X' });
  K.jehlan(G, cs, ct, 0.62, 0.62, h0 + 0.5, h0 + 1.5, 8, DET, { rot, buf: 'X' });
  for (let i = 0; i < 8; i++) { const a = rot + (i + 0.5) / 8 * Math.PI * 2; K.okna(G.sub(cs + Math.cos(a) * 0.6, ct + Math.sin(a) * 0.6, a - Math.PI / 2), [0.2, 0], [-0.2, 0], { pocet: 1, sirka: 0.26, rady: [[h0 + 0.7, h0 + 1.3]], sklo: SKLO, ram: null, parapet: false, od: 0.03 }); }
  K.jehlan(G, cs, ct, 0.8, 0, h0 + 1.5, h0 + 3.4, 8, BRID, { rot });
  K.box(G.sub(cs, ct), -0.03, 0.03, -0.03, 0.03, h0 + 3.3, h0 + 4.2, ZEL);
  K.koule(G, cs, ct, h0 + 3.6, 0.08, '#c9a54a');
}
