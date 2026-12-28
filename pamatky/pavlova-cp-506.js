// Hotel Růže, I. P. Pavlova 506: volné jižní čelo bloku mezi ulicemi Karla IV. a I. P. Pavlova, dnes krémový (fotka 151, 2022).
// Přízemí + 5 pater, 4 osy na jih (ve 4. patře uprostřed trojice, po stranách sdružená oblouková okna), výrazné průběžné
// římsy nad 3., 4. a 5. patrem, nároží s pilastry a stupňovitá atika. Západní strana 5 os ve stejném stylu.
// Podle fotek 151, 083, 004, orta (tmavá plechová střecha) a laseru (atika ~397,3 m n. m.). Nápis hotelu vynechán.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1304.15, 1486.25], B0 = [1315.99, 1491.32], C0 = [1311.69, 1502.59], D0 = [1299.8, 1497.58];
  // rámec: s podél jižního čela, t do bloku, h nad chodníkem před průčelím
  const ang = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), zc = Math.min(K.vyska(1303 - OX, 1484 - OY), K.vyska(1309 - OX, 1486 - OY));
  const G = K.ramec(A0[0] - OX, A0[1] - OY, zc, ang), st = ([x, y]) => G.st(x - OX, y - OY), DNO = Math.min(M.b - zc, -0.8);
  const ZED = '#e6dac1', LEM = '#cdb698', SV = '#f1e8d4', SOKL = '#a5937c', SKLO = '#3b4652', PLECH = '#565a5e', BILA = '#f2efe7';
  const A = [0, 0], B = st(B0), C = st(C0), D = st(D0), P = [A, B, C, D], L = B[0], HA = 21.2, HS = 22.4;

  K.hranol(G, P, DNO, 20.6, ZED, { vicko: PLECH, vickoBuf: 'R' });
  // mírná plechová střecha za atikou
  { const q = K.odsad(P, -0.5), v = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2, 21.5]; for (let i = 0; i < 4; i++) K.tri('R', G, [...q[i], 20.65], [...q[(i + 1) % 4], 20.65], v, PLECH); }

  // tři volné strany: osy = pozice oken 1.–3. patra
  const strana = (a, b, osy, jih) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), H = G.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    const pas = (h0, h1, p, c = LEM) => K.box(H, -p * 0.9, len + p * 0.9, -p, 0.02, h0, h1, c);
    const ok = (poz, w, rady, o = {}) => K.okna(H, [0, 0], [len, 0], { pozice: poz, pocet: poz.length, sirka: w, rady, sklo: SKLO, ram: SV, ramS: 0.17, pricle: BILA, parapet: false, ...o });
    pas(DNO, 0.6, 0.08, SOKL);
    K.pasy(H, [0, 0], [len, 0], 0.6, 3.2, 0.55, K.sv(ZED, 0.92));
    pas(3.2, 3.5, 0.16); pas(7.1, 7.28, 0.1); pas(10.75, 10.93, 0.1);
    pas(13.85, 14.05, 0.25); pas(14.05, 14.4, 0.5); pas(16.95, 17.1, 0.14); pas(17.2, 17.4, 0.3); pas(17.4, 17.7, 0.5); pas(18.35, 18.55, 0.14);
    const pil = jih ? [0.42, 3.35, len - 3.35, len - 0.42] : [0.42, len - 0.42];
    K.pilastry(H, [0, 0], [len, 0], pil, 0.75, 0.13, 3.5, 13.85, LEM);
    K.pilastry(H, [0, 0], [len, 0], pil, 0.5, 0.13, 14.4, 17.2, LEM);
    K.pilastry(H, [0, 0], [len, 0], pil, 0.5, 0.13, 18.55, HA - 0.35, LEM);
    ok(osy, 1.15, [[4.2, 6.1], [7.8, 9.6], [11.3, 13.0]]);
    for (const u of osy) {
      for (const h of [6.35, 9.85, 13.25]) K.box(H, u - 0.9, u + 0.9, -0.24, 0, h, h + 0.18, LEM);   // nadokenní římsy
      if (jih) for (const h of [4.05, 7.62, 11.12]) K.box(H, u - 0.6, u + 0.6, -0.34, 0, h - 0.1, h + 0.16, '#8f4a4e');   // truhlíky
    }
    if (jih) {
      ok([1.75, 11.13], 1.5, [[0.7, 2.0]], { oblouk: 'pul', sviti: 0.8 });
      ok([5.0, 6.44, 7.88], 0.95, [[15.0, 16.4]]);
      ok([1.35, 2.35, len - 2.35, len - 1.35], 0.62, [[15.0, 16.05]], { oblouk: 'pul', pricle: undefined, ramS: 0.12 });
      ok([5.0, 7.88], 1.0, [[18.85, 20.3]]);
      ok([1.8, len - 1.8], 0.65, [[18.85, 20.05]], { oblouk: 'pul', pricle: undefined, ramS: 0.13 });
      const n = Array.from({ length: 7 }, (_, i) => [0.62 + Math.cos(Math.PI * (1 - i / 6)) * 0.62, 21.05 + Math.sin(Math.PI * i / 6) * 0.6]);
      K.profil(H, [5.82, 0], [7.06, 0], [[0, 19.0], ...n, [1.24, 19.0]].reverse(), 0.1, SV);        // slepá nika uprostřed
    } else {
      ok(osy, 0.95, [[0.8, 2.1]], { oblouk: 'pul', sviti: 0.7 });
      ok(osy, 0.8, [[15.0, 16.05]], { oblouk: 'pul', pricle: undefined });
      ok(osy, 0.8, [[18.85, 20.05]], { oblouk: 'pul', pricle: undefined });
    }
    // atika
    K.box(H, 0, len, -0.02, 0.4, 20.4, HA, ZED); K.box(H, -0.2, len + 0.2, -0.25, 0.45, HA - 0.05, HA + 0.2, LEM);
    if (jih) { K.box(H, 3.05, len - 3.05, -0.06, 0.45, HA - 0.3, HS, ZED); K.box(H, 2.85, len - 2.85, -0.3, 0.5, HS, HS + 0.25, LEM); }
  };
  const os5 = (a, b, n) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return Array.from({ length: n }, (_, i) => 1.5 + (l - 3) * i / (n - 1)); };
  strana(A, B, [1.8, 5.0, 7.88, L - 1.8], true);
  strana(D, A, os5(D, A, 5), false);
  strana(B, C, os5(B, C, 4), false);
  // komíny u souseda č. p. 70
  K.box(G, 3.0, 4.2, 10.6, 11.3, 20.5, 22.8, '#a3917d', { top: '#4b4845' }); K.box(G, 9.0, 9.9, 10.6, 11.3, 20.5, 22.6, '#a3917d', { top: '#4b4845' });
}
