// Dům Vřídelní 87, vysoký řadový dům mezi hotelem Petr čp. 86 (SZ) a průchodem k modrošedému čp. 89 (JV). Světle krémově
// žlutá omítka s bílými šambránami, 5 os s dvojicemi obloukových oken, přízemí s obchody, 4 patra, hlavní římsa, nad ní
// tmavá mansardová střecha s plochým vrchem a tmavými obloukovými vikýři; uprostřed průčelí vyšší štítová nástavba
// (dvě oblouková okna, volutový štít). Železné balkony uprostřed v 1. a 2. patře. Bok do průchodu (JV) s okny.
// Podle: fotky 01 (šikmo od kolonády), 02 (čelně, se sousedy), 03, 04, ortofoto (plochý vrch střechy přes celou hloubku
// ~21 m), laser DMP 1G (vrch rovně ~23 m nad terénem, 401 m n. m.).
// Rámec G: s podél ulice od SZ rohu (čp. 86) k JV (průchod), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1450.37, 1262.5), ang = Math.atan2(1251.9 - 1262.5, 1459.26 - 1450.37);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(6.9, -1.5)) - M.g;
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#efe3bf', STUK = '#f8f3e4', SOKL = '#9a958a', SKLO = '#3c4652', SKLO2 = '#2e3640', ZAB = '#2f3134';
  const STRECHA = '#555d5c', VIK = '#3a3e41', DVERE = '#4a4038';
  const L = 13.85, TD = 21.5, E = 19.4, V1 = 3.0, K1 = 1.3, V2 = 1.4;   // průčelí, hloubka, římsa, mansarda

  // ===== hmota
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(G, P, E - 0.6, 0.6, 0.45, STUK);
  K.rimsa(G, P, 4.4, 0.45, 0.2, STUK);
  const RADY = [[5.2, 7.2], [8.8, 10.8], [12.4, 14.4], [15.8, 17.6]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.95, rady: RADY, sklo: SKLO, ram: e.divak > -0.3 ? STUK : null, ramS: 0.1, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], OSY = [1.8, 4.9, 7.8, 10.4, 12.6];
  const dvo = (osy) => osy.flatMap((u) => [u - 0.45, u + 0.45]);  // dvojice oken v každé ose
  K.okna(G, A, B, { pozice: [1.8, 4.9, 10.4, 12.6], pocet: 4, sirka: 2.0, rady: [[0.6, 3.6]], sklo: SKLO2, ram: STUK, ramS: 0.12, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 7.8, 1.5, 3.4, { barva: DVERE, ram: STUK, ramS: 0.18, oblouk: 'seg' });
  const okna = (rady, oblouk) => {
    for (const [osy, od] of [[[1.8, 10.4, 12.6], 0.04], [[4.9, 7.8], 0.29]]) {
      const poz = dvo(osy);
      K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka: 0.7, rady, oblouk, sklo: SKLO, ram: STUK, ramS: 0.1, parapet: true, pricle: STUK, od });
    }
  };
  okna([[5.2, 7.0], [12.4, 14.2]], 'pul'); okna([[8.8, 10.8], [15.8, 17.6]], 0);
  // střední rizalit s balkony
  K.box(G, 3.6, 9.1, -0.25, 0, 4.85, E - 0.6, ZED);
  for (const s of [3.7, 9.0]) K.box(G, s - 0.15, s + 0.15, -0.32, 0, 4.85, E - 0.6, STUK);
  for (const h of [5.05, 8.65]) {
    K.box(G, 4.0, 8.7, -1.0, 0, h - 0.2, h, STUK, { top: K.sv(STUK, 0.95) });
    K.box(G, 4.0, 8.7, -0.98, -0.93, h + 0.92, h + 1.0, ZAB);
    for (let s = 4.05; s < 8.7; s += 0.28) K.box(G, s - 0.015, s + 0.015, -0.97, -0.94, h, h + 0.92, ZAB);
  }

  // ===== mansardová střecha (plochý vrch) přes celý půdorys
  K.mansarda(G, 0, L + 0.1, 0, TD, E, V1, K1, V2, STRECHA);
  for (const u of [1.8, 10.4, 12.6]) {                             // tmavé obloukové vikýře
    const G2 = G.sub(u, 0.35, Math.PI);
    K.box(G2, -0.65, 0.65, -1.4, 0, E + 0.2, E + 2.1, VIK, { top: VIK });
    K.okna(G2, [0.65, 0], [-0.65, 0], { pocet: 1, sirka: 0.8, rady: [[E + 0.45, E + 1.6]], oblouk: 'pul', ram: STUK, ramS: 0.08, parapet: false, sklo: SKLO });
  }
  // štítová nástavba nad rizalitem
  {
    const s0 = 3.6, s1 = 9.1, Wn = s1 - s0, H1 = E + 3.0;
    K.box(G, s0, s1, -0.25, 2.0, E - 0.6, H1, ZED, { top: STRECHA });
    K.okna(G, [s0, -0.25], [s1, -0.25], { pozice: [1.95, 3.55], pocet: 2, sirka: 0.8, rady: [[E + 0.3, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
    K.rimsa(G, [[s0, -0.25], [s1, -0.25], [s1, 2.0], [s0, 2.0]], H1 - 0.3, 0.3, 0.15, STUK);
    K.stit(G, [s0, -0.25], [s1, -0.25], H1, 1.9, ZED, 'vlna', { tl: 0.4 });
    K.sedlo(G, s0, s1, -0.25, 2.0, H1, 1.0, STRECHA, { presah: 0.1, stit: false, osa: 't' });
  }
  K.box(G, 2.0, 2.7, 12.0, 12.7, E + V1 + V2 - 0.2, E + V1 + V2 + 1.2, '#cfc6b0', { top: '#4e4a45' });
}
