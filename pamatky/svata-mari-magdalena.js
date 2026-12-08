// Kostel sv. Máří Magdalény, Karlovy Vary (K. I. Dientzenhofer 1732–36). Modelář: modelar-f.
// Rámec K.F: +s = severozápad (průčelí s dvojvěžím k Vřídelní kolonádě), −s = jihovýchod (presbytář),
// +t = jihozápad (boční fasáda k divákovi mapy), −t = severovýchod.
// Podle fotek z Commons (hlavně letecký pohled od JZ 05.jpg a průčelí 04.jpg), ortofota a laseru DMP 1G.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e7e4d9', RIMSA = '#f3f0e6', LIZ = '#efece3', SOKL = '#9e988b';
  const MED = '#8ea89c', MEDT = '#5f8a79', SKLO = '#3f4a57', ZLATO = '#c9a54a';
  const H = 16.5;                       // hlavní římsa nad M.g (průčelí ~18 m nad prahem, terén před průčelím níž)
  const HV = 27.2;                      // římsa věží

  // ---------- pomocné: oválná / zaoblená obdélná kupole (superelipsa) ----------
  // střed (cs, ct), poloosy as × at, profil [[k (zmenšení poloos), dh]…] od h0, ex = exponent (2 elipsa, 4 skoro obdélník)
  const superKupole = (G, cs, ct, as, at, h0, prof, col, ex = 3, n = 32, buf = 'R') => {
    const pt = (k, i) => {
      const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / ex;
      return [cs + as * k * Math.sign(c) * Math.pow(Math.abs(c), e), ct + at * k * Math.sign(s) * Math.pow(Math.abs(s), e)];
    };
    for (let j = 0; j + 1 < prof.length; j++) {
      const [k0, d0] = prof[j], [k1, d1] = prof[j + 1];
      for (let i = 0; i < n; i++) {
        const a0 = pt(k0, i), b0 = pt(k0, i + 1), a1 = pt(k1, i), b1 = pt(k1, i + 1);
        K.quad(buf, G, [...a0, h0 + d0], [...b0, h0 + d0], [...b1, h0 + d1], [...a1, h0 + d1], col);
      }
    }
  };
  // vlastní profil báně kolem osy (r, dh) – n stěn
  const ban = (s, t, h0, prof, col, n = 10) => K.rotace(F, s, t, h0, prof, n, col, { buf: 'X' });

  // ---------- hmota podle půdorysu z dat ----------
  const P = K.pudorys(0, F, 0.4);
  K.hranol(F, P, K.dno, 1.3, SOKL, { vicko: false });
  K.hranol(F, P, 1.3, H, ZED, { vicko: MED, vickoBuf: 'R' });
  K.rimsa(F, P, 1.2, 0.2, 0.12, K.sv(SOKL, 1.1));
  K.rimsa(F, P, H - 0.7, 0.7, 0.55, RIMSA);
  K.rimsa(F, P, 6.2, 0.3, 0.15, RIMSA);              // kordonová římsa nad přízemím

  // okna lodi a presbytáře (vysoká s půlkruhovým záklenkem, pod nimi menší segmentová)
  for (const e of K.hrany(F, P)) {
    const ms = (e.A[0] + e.B[0]) / 2;
    if (ms > 14.6 || e.L < 2.4) continue;            // průčelí a věže zvlášť
    const vid = e.divak > -0.2;
    if (e.L > 3.2) {
      K.okna(F, e.A, e.B, { rady: [[8.0, 12.6]], rozestup: 4.6, sirka: 1.9, okraj: 1.2, oblouk: 'pul', sklo: SKLO, ram: vid ? RIMSA : null, ramS: 0.22, sviti: 0.15 });
      K.okna(F, e.A, e.B, { rady: [[3.0, 4.6]], rozestup: 4.6, sirka: 1.2, okraj: 1.2, oblouk: 'seg', sklo: SKLO, ram: vid ? RIMSA : null, sviti: 0.1 });
    } else K.okna(F, e.A, e.B, { pocet: 1, rady: [[8.5, 12.0]], sirka: 1.3, oblouk: 'pul', sklo: SKLO, ram: vid ? RIMSA : null });
    if (vid && e.L > 3) K.pilastry(F, e.A, e.B, [0.45, e.L - 0.45], 0.7, 0.18, 1.3, H - 0.7, LIZ);
  }

  // ---------- průčelí (+s) mezi věžemi ----------
  const AF = [22.85, -2.6], BF = [22.85, 2.6];
  K.dvere(F, AF, BF, 2.6, 2.0, 4.4, { oblouk: 'seg', barva: '#3c3128', ram: RIMSA, ramS: 0.4 });
  K.okna(F, AF, BF, { pocet: 1, pozice: [2.6], sirka: 2.4, rady: [[8.2, 12.8]], oblouk: 'pul', sklo: SKLO, ram: RIMSA, ramS: 0.3, sviti: 0.2 });
  K.pilastry(F, AF, BF, [0.4, 4.8], 0.8, 0.25, 1.3, H - 0.7, LIZ);
  // ustupující boky průčelí (s ≈ 21.1, |t| 2.9..4.5)
  for (const sg of [-1, 1]) {
    const A = sg > 0 ? [21.15, 2.9] : [21.15, -4.5], B = sg > 0 ? [21.15, 4.5] : [21.15, -2.9];
    K.okna(F, A, B, { pocet: 1, sirka: 0.9, rady: [[8.8, 11.4]], oblouk: 'pul', sklo: SKLO, ram: RIMSA });
  }
  // štít nad průčelím + nástavec s lucernou
  K.box(F, 19.5, 22.9, -4.6, 4.6, H, H + 1.2, ZED);
  K.stit(F, [22.4, -4.6], [22.4, 4.6], H + 1.2, 2.8, ZED, 'troj', { tl: 0.6, lem: RIMSA });
  K.sedlo(F, 13.0, 22.0, -4.6, 4.6, H + 1.2, 3.0, MED, { presah: 0.2, valba: [3, 0], stit: ZED, tasky: false });
  K.valec(F, 20.4, 0, 1.3, H + 3.0, H + 5.0, 10, ZED);
  K.kupole(F, 20.4, 0, 1.45, H + 5.0, 1.6, MEDT, { n: 10, m: 4 });
  K.kriz(F, 20.4, 0, H + 6.6, 1.6, ZLATO);
  // paprsčitá svatozář nad nástavcem (tenký zlatý kruh)
  {
    const G = F.sub(20.4, 0, 0), R0 = 1.35, hc = H + 9.0;
    for (let i = 0; i < 12; i++) {
      const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2;
      K.tram(G, [0, Math.cos(a0) * R0, hc + Math.sin(a0) * R0], [0, Math.cos(a1) * R0, hc + Math.sin(a1) * R0], 0.12, 0.12, ZLATO);
    }
  }

  // ---------- věže (s 15..21.1, |t| 4.5..10.2) ----------
  for (const sg of [1, -1]) {
    const cs = 18.05, ct = sg * 7.35, w = 6.1, d = 5.8;
    const G = F.sub(cs, ct, 0), hw = w / 2, hd = d / 2;
    const Q = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
    // horní patro věže (od hlavní římsy) mírně užší, zkosené rohy jen naznačené lizénami
    const hw2 = hw - 0.35, hd2 = hd - 0.35, Q2 = [[-hw2, -hd2], [hw2, -hd2], [hw2, hd2], [-hw2, hd2]];
    K.hranol(G, Q, K.dno, H, ZED, { vicko: false });
    K.hranol(G, Q2, H, HV, ZED, { vicko: ZED });
    K.rimsa(G, Q2, H + 2.0, 0.35, 0.2, RIMSA);
    K.rimsa(G, Q2, HV - 0.8, 0.8, 0.5, RIMSA);
    K.rimsa(G, Q, H - 0.7, 0.7, 0.55, RIMSA);
    for (let i = 0; i < 4; i++) {
      const A = Q2[i], B = Q2[(i + 1) % 4], A1 = Q[i], B1 = Q[(i + 1) % 4];
      const n = [B[1] - A[1], -(B[0] - A[0])], vnitrni = !(i === 1 || (sg > 0 ? i === 2 : i === 0));   // jen čelo a vnější bok mají okna dole
      K.okna(G, A, B, { pocet: 1, sirka: 1.6, rady: [[19.6, 23.4]], oblouk: 'pul', sklo: '#2d343c', ram: RIMSA, ramS: 0.25, sviti: 0 });
      K.hodiny(G, A, B, Math.hypot(n[0], n[1]) / 2, 25.6, 0.95, { cifernik: '#2b2b2b', ram: ZLATO, od: 0.1 });
      K.pilastry(G, A, B, [0.3, Math.hypot(n[0], n[1]) - 0.3], 0.6, 0.15, H, HV - 0.8, LIZ);
      if (!vnitrni) {
        K.okna(G, A1, B1, { pocet: 1, sirka: 1.3, rady: [[8.6, 11.6]], oblouk: 'pul', sklo: SKLO, ram: RIMSA });
        K.okna(G, A1, B1, { pocet: 1, sirka: 0.9, rady: [[3.2, 4.6]], oblouk: 'seg', sklo: SKLO, ram: RIMSA });
        K.pilastry(G, A1, B1, [0.4, Math.hypot(B1[0] - A1[0], B1[1] - A1[1]) - 0.4], 0.8, 0.2, 1.3, H - 0.7, LIZ);
      }
    }
    // zvoncovitá báň (patinovaná měď), lucerna, malá cibulka, špice, makovice a kříž
    const h0 = HV;
    K.box(G, -hw2 + 0.2, hw2 - 0.2, -hd2 + 0.2, hd2 - 0.2, h0, h0 + 0.6, MEDT);
    ban(cs, ct, h0 + 0.6, [[2.9, 0], [3.15, 0.6], [3.2, 1.5], [2.9, 2.7], [2.2, 3.7], [1.4, 4.4], [0.95, 4.9], [0.9, 5.3]], MEDT, 12);
    K.valec(F, cs, ct, 1.0, h0 + 5.9, h0 + 8.4, 8, '#3e4a45');       // otevřená lucerna (tmavá)
    K.valec(F, cs, ct, 0.55, h0 + 5.9, h0 + 8.4, 8, MEDT);
    ban(cs, ct, h0 + 8.4, [[1.15, 0], [1.3, 0.35], [1.25, 0.8], [0.8, 1.4], [0.35, 1.9], [0.22, 2.2], [0.06, 4.0]], MEDT, 10);
    K.koule(F, cs, ct, h0 + 12.1, 0.28, ZLATO);
    K.kriz(F, cs, ct, h0 + 12.6, 1.3, ZLATO);
  }

  // ---------- loď: oválný prostor, kopulovitá střecha s lucernou ----------
  const NS = 2.6;                                     // střed oválu (laser: lucerna ~ s +2.8)
  superKupole(F, NS, 0, 10.8, 8.9, H - 0.1, [[1.03, 0], [0.96, 2.9], [0.84, 5.2], [0.64, 7.2], [0.42, 8.8], [0.28, 9.6]], MED, 4, 40);
  K.deska(F, Array.from({ length: 16 }, (_, i) => [NS + Math.cos(i / 16 * Math.PI * 2) * 3.3, Math.sin(i / 16 * Math.PI * 2) * 2.8]), H + 9.55, MED, { buf: 'R' });
  // lucerna (bílý válec s okny) a stříška
  K.valec(F, NS, 0, 2.3, H + 9.4, H + 13.4, 12, ZED);
  {
    const G = F.sub(NS, 0, 0);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + 0.3, a1 = a + 0.42;
      K.okna(G, [Math.cos(a) * 2.32, Math.sin(a) * 2.32], [Math.cos(a1) * 2.32, Math.sin(a1) * 2.32], { pocet: 1, sirka: 0.6, okraj: 0.1, rady: [[H + 10.3, H + 12.1]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
    }
  }
  K.rimsa(F, Array.from({ length: 12 }, (_, i) => [NS + Math.cos(i / 12 * Math.PI * 2) * 2.3, Math.sin(i / 12 * Math.PI * 2) * 2.3]), H + 13.2, 0.35, 0.3, RIMSA);
  ban(NS, 0, H + 13.55, [[2.6, 0], [2.0, 1.2], [1.0, 2.4], [0.35, 3.1], [0.2, 3.4]], MED, 12);
  K.koule(F, NS, 0, H + 16.9, 0.3, ZLATO);
  K.kriz(F, NS, 0, H + 17.4, 1.3, ZLATO);

  // boční rizality s portály (s −2..8.8, |t| 8.1..11.9): příčné střechy s valbou ven
  K.sedlo(F, -1.6, 8.4, 7.0, 12.1, H, 3.6, MED, { osa: 't', valba: [0, 2.4], presah: 0.3, tasky: false });
  K.sedlo(F, -1.6, 8.4, -12.1, -7.0, H, 3.6, MED, { osa: 't', valba: [2.4, 0], presah: 0.3, tasky: false });
  for (const sg of [1, -1]) {
    const A = sg > 0 ? [7.2, 11.95] : [-1.2, -11.95], B = sg > 0 ? [-1.2, 11.95] : [7.2, -11.95];
    K.dvere(F, A, B, 4.2, 1.8, 4.2, { oblouk: 'seg', barva: '#3c3128', ram: RIMSA, ramS: 0.35 });
    K.stit(F, A, B, H, 2.2, ZED, 'pul', { tl: 0.45, lem: RIMSA, od: -0.3 });
    // půlkruhové schodiště před bočním portálem
    for (let k = 0; k < 4; k++) K.valec(F, 3.0, sg * (11.95 + 0.2), 3.2 - k * 0.55, K.vyskaF(F, 3, sg * 13) - 0.5, K.vyskaF(F, 3, sg * 13) + 0.25 * (k + 1), 14, '#a7a196');
  }

  // ---------- presbytář (−s) ----------
  K.sedlo(F, -21.8, -8.0, -6.5, 6.5, H - 0.1, 5.2, MED, { valba: [5.5, 0], presah: 0.35, tasky: false });
  // sanktusník na hřebeni
  {
    const sk = -9.2, h0 = H + 4.6;
    K.valec(F, sk, 0, 0.95, h0, h0 + 2.6, 8, '#4b5a53');
    ban(sk, 0, h0 + 2.6, [[1.15, 0], [1.3, 0.5], [1.15, 1.2], [0.6, 1.9], [0.25, 2.3], [0.06, 4.3]], MEDT, 10);
    K.koule(F, sk, 0, h0 + 6.0, 0.22, ZLATO);
    K.kriz(F, sk, 0, h0 + 6.4, 1.1, ZLATO);
  }
}
