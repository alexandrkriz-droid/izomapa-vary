// Vřídelní kolonáda (1975): brutalistní stavba z pohledového betonu, žulových bloků a skla.
// Rám: +s = JZ (k divákovi mapy), +t = JV (k Teplé), −t = SZ (do svahu).
// Části podle ortofota: A = velká hala na SZ (t < 8), B = osmiboká hala Vřídla s proskleným jehlanem (s < −22),
// C = dlouhé křídlo s černými pilíři a vyloženou světlou atikou, D = žulový koncový blok na JZ se dvěma patry atik
// (foto 10), před ním venkovní mísa s párou.
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F);
  const SKLO = '#4b5967', PILIR = '#24282d', ATIKA = '#d8d2c4', ATIKA2 = '#c9c2b2', STRECHA = '#bdb8ad';
  const ZULA = '#78797b', ZULA2 = '#6a6b6e', JEHLAN = '#93a7b6', ZEBRO = '#4a5560', PARA = '#e9edf0';

  const clip = (Q, f) => {
    if (!Q) return null;
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa <= 0) out.push(a);
      if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out.length >= 3 ? out : null;
  };
  // dlouhé křídlo je o ~6,8° pootočené: dělicí čára mezi vyšším pásem a nižší halou na JV straně
  const kl = 0.1192, osa = (s) => 9.5 + kl * (s + 14.3);
  const A = clip(P, ([, t]) => t - 8);
  const ost = clip(P, ([, t]) => 8 - t);
  const B = clip(ost, ([s]) => s + 22);
  const Cc = clip(clip(ost, ([s]) => -22 - s), ([s]) => s - 29);
  const D = clip(P, ([s]) => 29 - s);
  const C1 = clip(Cc, ([s, t]) => t - osa(s) - 9.6), C2 = clip(Cc, ([s, t]) => osa(s) + 9.6 - t);

  // prosklená hala s černými pilíři po obvodu
  function hala(Q, h, krok = 2.2) {
    if (!Q) return;
    K.hranol(F, Q, K.dno, h, SKLO, { vicko: false, aw: [0.35, 1, 0, 0] });
    for (const e of K.hrany(F, Q)) {
      if (e.L < 1.5) continue;
      const n = Math.max(1, Math.round(e.L / krok)), ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]);
      for (let i = 0; i <= n; i++) {
        const u = e.L * i / n, G = F.sub(e.A[0] + Math.cos(ang) * u, e.A[1] + Math.sin(ang) * u, ang);
        K.box(G, -0.22, 0.22, -0.45, 0.05, K.dno, h, PILIR);
      }
      // příčle (vodorovné rámy skla)
      K.pasy(F, e.A, e.B, 0, h, 2.6, '#1c2025', { od: 0.04 });
    }
  }
  // vyložená atika z pohledového betonu (deska přesahuje líc o p), světlé vodorovné spáry
  function atika(Q, h0, h1, p, col = ATIKA) {
    if (!Q) return;
    const O = K.odsad(Q, p);
    K.hranol(F, O, h0, h1, col, { vicko: STRECHA });
    K.deska(F, O, h0 - 0.01, K.sv(col, 0.55));                 // podhled
    for (const e of K.hrany(F, O)) if (e.L > 2) K.pasy(F, e.A, e.B, h0, h1, (h1 - h0) / 2, K.sv(col, 0.9), { od: 0.02 });
    K.rimsa(F, O, h1 - 0.05, 0.12, 0.02, K.sv(col, 1.04));      // ostrá horní hrana
    const I = K.odsad(O, -0.7); K.deska(F, I, h1 + 0.02, '#aea89c');   // plochá střecha uvnitř světlého lemu atiky
  }

  // --- A: velká hala na SZ ---
  hala(A, 9.6);
  atika(A, 9.6, 13.6, 1.0);
  // --- B: hala Vřídla (žulové pilíře na rozích, sklo) + prosklený jehlan ---
  if (B) {
    hala(B, 10.0, 3.0);
    atika(B, 10.0, 14.0, 1.0);
  }
  // --- C: dlouhé křídlo (vyšší pás + nižší hala k řece) ---
  hala(C1, 8.4);
  atika(C1, 8.4, 12.0, 1.4);
  hala(C2, 5.4);
  atika(C2, 5.4, 7.6, 0.9, ATIKA2);
  // --- D: koncový žulový blok se dvěma patry vyložených atik ---
  if (D) {
    K.hranol(F, D, K.dno, 8.8, ZULA, { vicko: false });
    const hD = K.hrany(F, D), vstup = hD.reduce((a, e) => (e.L > 6 && e.divak > (a ? a.divak : -9) ? e : a), null);
    for (const e of hD) {
      if (e.L < 2) continue;
      K.pasy(F, e.A, e.B, K.dno, 8.8, 0.8, ZULA2);
      // čtvercová okénka v řadě pod atikou a mřížka 3 × 3 (foto 10)
      if (e.L > 6) {
        K.okna(F, e.A, e.B, { rady: [[6.9, 7.7]], pocet: Math.min(5, Math.floor(e.L / 2.6)), sirka: 0.8, okraj: 1.6, sklo: '#2a2e33', ram: '#cfc9bb', ramS: 0.12, parapet: false, sviti: 0.3 });
        K.okna(F, e.A, e.B, { rady: [[3.2, 4.0], [4.4, 5.2], [5.6, 6.4]], pozice: [e.L - 3.6, e.L - 2.4, e.L - 1.2], pocet: 3, sirka: 0.8, sklo: '#2a2e33', ram: '#cfc9bb', ramS: 0.12, parapet: false, sviti: 0.3 });
      }
      if (e === vstup) {                          // vstup se světlým balkonem a nápisem
        K.dvere(F, e.A, e.B, e.L * 0.42, 3.2, 3.6, { barva: '#1d2125', ram: null });
        const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), u = e.L * 0.42;
        K.box(F.sub(e.A[0] + Math.cos(ang) * u, e.A[1] + Math.sin(ang) * u, ang), -1.9, 1.9, -1.0, 0.05, 3.7, 5.0, ATIKA);
      }
    }
    atika(D, 8.8, 11.3, 1.6);
    const D2 = K.odsad(D, -2.6);
    K.hranol(F, D2, 11.3, 11.6, ZULA2, { vicko: false });
    atika(D2, 11.6, 13.5, 0.9);
  }

  // --- prosklený jehlanový stan nad halou Vřídla (podle ortofota nad osmibokou halou B) ---
  const J = [-34.8, 17.5], j0 = 14.0, j1 = 26.5, r0 = 6.2, r1 = 2.4;
  K.box(F.sub(...J), -r0 - 0.3, r0 + 0.3, -r0 - 0.3, r0 + 0.3, j0, j0 + 0.5, ATIKA2);
  K.jehlan(F, J[0], J[1], r0 * Math.SQRT2, r1 * Math.SQRT2, j0 + 0.5, j1, 4, JEHLAN, { buf: 'X', vicko: '#7f93a2', aw: [0.45, 1, 0, 0] });
  const roh = (i, r) => [[-r, -r], [r, -r], [r, r], [-r, r]][i % 4];
  for (let i = 0; i < 4; i++) for (const f of [0, 1 / 3, 2 / 3]) {           // nosná žebra: nároží + 2 na každé stěně
    const L = (r) => { const a = roh(i, r), b = roh(i + 1, r); return [J[0] + a[0] + (b[0] - a[0]) * f, J[1] + a[1] + (b[1] - a[1]) * f]; };
    K.tram(F, [...L(r0 + 0.05), j0 + 0.5], [...L(r1 + 0.05), j1], 0.22, 0.22, ZEBRO);
  }
  // vodorovné rámy jehlanu
  for (const q of [0.25, 0.5, 0.75]) {
    const r = (r0 + (r1 - r0) * q) + 0.04, h = j0 + 0.5 + (j1 - j0 - 0.5) * q;
    const c4 = [[-r, -r], [r, -r], [r, r], [-r, r]];
    for (let i = 0; i < 4; i++) { const a = c4[i], b = c4[(i + 1) % 4]; K.tram(F, [J[0] + a[0], J[1] + a[1], h], [J[0] + b[0], J[1] + b[1], h], 0.16, 0.16, ZEBRO); }
  }

  // --- venkovní mísa s vřídelní vodou a párou před vstupem (foto 10) ---
  const MS = [47.2, 23.2], hm = K.vyskaF(F, MS[0], MS[1]);
  K.valec(F, MS[0], MS[1], 0.55, hm - 0.3, hm + 0.7, 8, '#5d6064');
  K.rotace(F, MS[0], MS[1], hm + 0.7, [[0.55, 0], [2.3, 0.22], [2.6, 0.32], [2.5, 0.38]], 12, '#8a7a5c', { buf: 'X' });
  K.jehlan(F, MS[0], MS[1], 2.45, 2.45, hm + 0.95, hm + 0.97, 12, '#7d9aa4', { buf: 'X', vicko: true });
  K.rotace(F, MS[0], MS[1], hm + 0.95, [[0.18, 0], [0.12, 1.6], [0.02, 1.7]], 6, '#dfe9ee', { buf: 'X' });          // pramínek
  K.rotace(F, MS[0], MS[1], hm + 1.1, [[0.5, 0], [1.0, 0.5], [1.1, 1.0], [0.7, 1.5], [0.05, 1.7]], 7, PARA, { buf: 'X', aw: [0.15, 1, 0, 0] });   // pára
  K.rotace(F, MS[0] - 0.5, MS[1] + 0.4, hm + 2.2, [[0.4, 0], [0.8, 0.4], [0.75, 0.9], [0.05, 1.2]], 7, K.sv(PARA, 0.97), { buf: 'X', aw: [0.15, 1, 0, 0] });
}
