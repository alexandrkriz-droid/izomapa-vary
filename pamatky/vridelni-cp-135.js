// Dům Vřídelní 135, úzký novorenesanční dům mezi béžovým domem čp. 134 (S) a domem Pasha čp. 136 (J). Světle žlutá omítka
// s bílými šambránami, parter s restaurací pod tmavou markýzou (navazuje na sousední čp. 134), 3 patra po 4 osách:
// v 1. patře okna s trojúhelníkovými frontony, ve 2. patře se segmentovými frontony, 1. a 2. patro s pásovou bosáží,
// ve 3. patře okna se šambránami, hlavní římsa s konzolami, nízká hnědočervená střecha se dvěma vikýři se štítky.
// Model podle fotky z Commons 137/01 (šikmo z protějšího nábřeží; osy a výšky pater), 01–03, ortofota (hnědočervená
// střecha) a laseru DMP 1G (medián 18,6, p90 20,2 m). Zadní strana je odhad.
// Rámec G: s podél ulice od S rohu (čp. 134) k J (Pasha), t od uliční čáry dovnitř bloku (k V), h nad M.g.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const A0 = [1592.18, 1088.71], B0 = [1594.16, 1080.19];
  const O = w(...A0), G = K.svet.sub(O[0], O[1], Math.atan2(B0[1] - A0[1], B0[0] - A0[0]));
  const L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));

  const ZED = '#e0cf8e', STUK = '#f1ecdf', BOS = '#cdbb7a', SOKL = '#8f877a', SKLO = '#3e4854', STRECHA = '#7d4a3e';
  const MARKYZA = '#3f3936';
  const E = 18.4, D = 11.0;

  // ===== hmota
  K.hranol(G, P, K.dno, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E, ZED, { vicko: STRECHA });
  K.rimsa(G, P, E - 0.6, 0.6, 0.5, STUK);
  K.rimsa(G, P, 4.4, 0.35, 0.15, STUK);
  K.sedlo(G, 0, L, 0, D, E, 2.6, STRECHA, { presah: 0.3, stit: ZED });

  // zadní volné stěny (odhad)
  const RADY = [[4.9, 7.4], [9.3, 11.5], [13.8, 16.0]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || (Math.abs(e.A[1]) < 0.3 && Math.abs(e.B[1]) < 0.3)) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.6, 3.4], ...RADY], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí (vnějšek vpravo = −t)
  const F0 = [0, 0], F1 = [L, 0], POZ = [1.4, 3.5, 5.55, 7.5];
  K.okna(G, F0, F1, { pozice: [2.1, 6.7], pocet: 2, sirka: 3.0, rady: [[0.4, 3.8]], sklo: SKLO, ram: '#5d4b3c', ramS: 0.1, parapet: false, sviti: 0.8 });
  K.dvere(G, F0, F1, 4.4, 1.1, 2.9, { barva: '#4a3a2e', ram: STUK, ramS: 0.12 });
  K.quad('X', G, [0, -0.05, 4.4], [L, -0.05, 4.4], [L, -2.6, 3.7], [0, -2.6, 3.7], MARKYZA);
  K.quad('X', G, [0, -2.6, 3.7], [L, -2.6, 3.7], [L, -2.6, 3.35], [0, -2.6, 3.35], K.sv(MARKYZA, 0.8));
  K.pasy(G, F0, F1, 4.75, 13.0, 0.55, BOS);
  K.okna(G, F0, F1, { pozice: POZ, pocet: 4, sirka: 1.0, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.15, parapet: true, pricle: STUK });
  for (const s of POZ) {
    K.profil(G, [s - 0.75, 0], [s + 0.75, 0], [[0, 7.7], [1.5, 7.7], [0.75, 8.3]], 0.25, STUK, { od: -0.05 });        // trojúhelníkový fronton
    const seg = []; for (let i = 0; i <= 8; i++) { const k = i / 8; seg.push([1.5 * k, 11.8 + Math.sin(Math.PI * k) * 0.45]); }
    K.profil(G, [s - 0.75, 0], [s + 0.75, 0], [[0, 11.8], ...seg.slice(1, -1), [1.5, 11.8]], 0.25, STUK, { od: -0.05 });   // segmentový fronton
  }
  K.box(G, 0, L, -0.15, 0, 13.2, 13.45, STUK);
  for (let s = 0.4; s < L - 0.2; s += 0.7) K.box(G, s - 0.08, s + 0.08, -0.4, 0, E - 1.1, E - 0.6, STUK);
  // ===== dva vikýře se štítky (každý nad dvěma osami)
  for (const s of [(POZ[0] + POZ[1]) / 2, (POZ[2] + POZ[3]) / 2]) {
    const W = 2.4, Gv = G.sub(s, 0.4, Math.PI);
    K.box(Gv, -W / 2, W / 2, -1.6, 0, E + 0.2, E + 2.0, STUK);
    K.okna(Gv, [W / 2, 0], [-W / 2, 0], { pozice: [W / 2 - 0.55, W / 2 + 0.55], pocet: 2, sirka: 0.7, rady: [[E + 0.5, E + 1.8]], sklo: SKLO, ram: STUK, ramS: 0.08, parapet: false });
    K.profil(Gv, [W / 2 + 0.1, 0], [-W / 2 - 0.1, 0], [[0, E + 2.0], [W + 0.2, E + 2.0], [W / 2 + 0.1, E + 2.7]], 0.25, STUK, { od: -0.2 });
    K.sedlo(Gv, -W / 2, W / 2, -2.0, 0.05, E + 2.0, 0.7, STRECHA, { osa: 't', presah: 0.12, stit: false });
  }
  K.box(G, 4.0, 4.6, 6.0, 6.6, E + 1.5, E + 3.6, '#c9bfae', { top: '#4e4a45' });
}
