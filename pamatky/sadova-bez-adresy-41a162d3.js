// Nízká dvorní přístavba za domem Sadová 836 (bez adresy, bez fotky). Podle ortofota severní dvě třetiny s pískově oranžovou plochou
// střechou a dvěma velkými světlíky, jižní konec s malou tmavou jehlancovou střechou; podle laseru (397,2 m n. m.) dvě nízká
// podlaží. Stěny jsou odhad: krémová omítka jako 836, okna do dvora.
export default function (M, K) {
  // ---------- souřadnice a rámec: h = absolutní výška mapy (rámec má z = 0), s podél průčelí A -> B (vnějšek vpravo), t dovnitř ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ramec = (a, b) => K.ramec(a[0] - OX, a[1] - OY, 0, Math.atan2(b[1] - a[1], b[0] - a[0]));
  const DNO = M.b - 1.5, SKLO = '#3b4552', SKLO2 = '#2c343e', BILA = '#f1ece1', ZAB = '#3a3d40', CIHLA = '#9a5a44';
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const naHrane = (G, A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  // vodorovný pás (římsa, kordon) po hraně A -> B
  const pas = (G, A, B, h, v, p, col, ext = 0) => K.box(naHrane(G, A, B), -ext, delka(A, B) + ext, -p, 0.02, h, h + v, col);
  // okna, která nejsou pod terénem mapy
  const okna = (G, A, B, poz, rady, o = {}) => {
    const H = naHrane(G, A, B);
    for (const r of rady) { const p = poz.filter((u) => K.vyskaF(H, u, -0.6) < r[0] + 0.15); if (p.length) K.okna(G, A, B, { pozice: p, pocet: p.length, sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, ...o, rady: [r] }); }
  };

  // ===== dům
  const G = ramec([1077.8, 1245.95], [1077.16, 1235.44]), H = 25.2, SB = 7.0;                              // plochá střecha, začátek jižního dílu
  const P = [[0, 0], [10.5, 0], [10.35, 5.0], [-0.1, 5.15]], ZED = '#e6d8ba';
  K.hranol(G, P, DNO, H, ZED, { vicko: '#cf9763', vickoBuf: 'R' });
  K.rimsa(G, P, H - 0.1, 0.35, 0.1, '#c98a58');
  for (const s of [2.2, 5.2]) { K.box(G, s - 1.0, s + 1.0, 1.3, 3.5, H, H + 0.45, '#8f9698', { top: '#b9cad0' }); K.box(G, s - 0.04, s + 0.04, 1.3, 3.5, H + 0.45, H + 0.5, '#8f9698'); }
  K.box(G, SB, 10.45, 0.02, 4.95, H, H + 0.5, ZED);
  K.valba(G, SB, 10.45, 0, 5.0, H + 0.5, 1.5, '#4c4f53', { presah: 0.25, valba: [1.7, 1.7] });
  const A = [0, 0], B = [10.5, 0], C = [10.35, 5.0];
  okna(G, A, B, [1.4, 3.7, 6.0, 8.8], [[19.9, 21.4], [22.8, 24.3]], { sirka: 1.1, ramS: 0.1, pricle: BILA });
  okna(G, B, C, [2.5], [[22.8, 24.3]], { sirka: 1.2, ramS: 0.1, pricle: BILA });
  pas(G, A, B, 22.1, 0.15, 0.08, '#d2c19f');
}
