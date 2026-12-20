// Dům Vřídelní 588, řadový dům na SZ konci řady mezi nízkým domem bez adresy (2b78e4ac, SZ) a hotelem čp. 79 (JV).
// Bílá omítka, 3 osy, přízemí s obchody, 3 patra, hlavní římsa, nad ní strmá přední střecha se třemi štítovými vikýři
// v líci průčelí, za ní plochá terasa podkrovního patra a vzadu (do svahu) nízká valbová střecha.
// Podle: fotka 070 (OD Baťa 04, jen šikmo zdálky, nízká jistota), ortofoto (tři vikýře na přední ploše, terasa, šedá zadní
// střecha), laser DMP 1G přepočtený absolutně (hřeben ~398 m n. m., o ~2 m níž než hotel čp. 79; výška v datech mapy je
// podhodnocená, protože terén laseru se bral ze svahu za domem). Počet os, barva a parter jsou odhad podle stylu řady.
// Rámec G: s podél ulice od SZ rohu k JV (čp. 79), t od uliční čáry dovnitř bloku (k SV), h nad chodníkem před domem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1400.83, 1331.32), ang = Math.atan2(1323.21 - 1331.32, 1405.89 - 1400.83);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(4.8, -1.5)) - M.g;   // h = 0 na chodníku před domem
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));
  // ořez polygonu polorovinou t >= t0 (k > 0) nebo t <= t0 (k < 0)
  const orez = (Q, t0, k) => {
    const out = [], ins = (p) => (p[1] - t0) * k >= 0;
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (ins(a)) out.push(a);
      if (ins(a) !== ins(b)) { const u = (t0 - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * u, t0]); }
    }
    return out;
  };

  const ZED = '#e6e5e0', STUK = '#f2f1ec', SOKL = '#9d9a93', SKLO = '#3c4652', SKLO2 = '#2e3640';
  const STRECHA = '#7f8a84', ZADNI = '#6c6f73', TERASA = '#b59a8f', DVERE = '#4a4440';
  const L = 9.56, E = 16.0, HR = 21.7, TF = 5.0, HT = 19.6, TZ = 12.5;   // šířka průčelí, římsa, hřeben, hloubka přední střechy, terasa

  // ===== hmota
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  const PB = orez(P, TF - 0.3, 1);                                 // zadní část: podkrovní patro pod terasou
  K.hranol(G, PB, E, HT, ZED, { vicko: TERASA });
  K.rimsa(G, P, E - 0.5, 0.5, 0.35, STUK);
  K.rimsa(G, P, 4.4, 0.4, 0.15, STUK);

  // okna na volných bočních a zadních stěnách (do svahu, jednoduše)
  for (const e of K.hrany(G, P)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[5.4, 7.2], [8.9, 10.7], [12.4, 14.2]], sklo: SKLO, ram: null, parapet: false });
  }
  for (const e of K.hrany(G, PB)) {
    if (e.L < 2.5 || e.soused > 0.5 || e.n[1] < -0.9) continue;
    const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[16.8, 18.6]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== průčelí k řece (vnějšek vpravo = −t)
  const A = [0, 0], B = [L, 0], POZ = [1.7, 4.78, 7.86];
  // parter: výlohy mezi pilíři, vstup vpravo
  for (const s of [0.25, 3.25, 6.3, 9.3]) K.box(G, s - 0.25, s + 0.25, -0.15, 0, 0.5, 4.4, STUK);
  K.okna(G, A, B, { pozice: [1.75, 4.78], pocet: 2, sirka: 2.4, rady: [[0.6, 3.6]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.7 });
  K.dvere(G, A, B, 7.8, 1.4, 3.2, { barva: DVERE, ram: STUK, ramS: 0.12 });
  // patra: 3 osy, okna se šambránou, v 1. patře s římsovou suprafenestrou
  const okna = (rady, o = {}) => K.okna(G, A, B, { pozice: POZ, pocet: 3, sirka: 1.1, rady, sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: '#f6f6f2', ...o });
  okna([[5.4, 7.3]]); okna([[8.9, 10.8], [12.4, 14.3]]);
  for (const u of POZ) K.box(G, u - 0.8, u + 0.8, -0.2, 0, 7.55, 7.75, STUK);
  K.box(G, 0, 0.35, -0.08, 0, 4.4, E - 0.5, STUK); K.box(G, L - 0.35, L, -0.08, 0, 4.4, E - 0.5, STUK);   // nárožní lizény

  // ===== přední střecha (sedlo s hřebenem v hloubce TF, zadní plocha mizí v podkrovní hmotě)
  K.sedlo(G, 0, L, 0, 2 * TF, E, HR - E, STRECHA, { presah: 0.3, stit: ZED });
  // tři štítové vikýře v líci průčelí
  for (const u of POZ) {
    const W = 1.9, u0 = u - W / 2, hS = E + 2.4;
    K.box(G, u0, u0 + W, 0, 2.2, E - 0.2, hS, ZED);
    K.profil(G, [u0, 0], [u0 + W, 0], [[0, E - 0.2], [W, E - 0.2], [W, hS], [W / 2, hS + 1.2], [0, hS]], 0.25, ZED, { od: -0.2 });
    K.lem(G, [u0, 0], [u0 + W, 0], [[0, hS], [W / 2, hS + 1.2], [W, hS]], STUK, 0.12, 0.25, -0.05);
    K.okna(G, [u0, 0], [u0 + W, 0], { pozice: [W / 2], pocet: 1, sirka: 0.9, rady: [[E + 0.4, E + 1.9]], oblouk: 'seg', sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, od: 0.25 });
    K.sedlo(G, u0, u0 + W, -0.2, 2.4, hS, 1.2, STRECHA, { osa: 't', presah: 0.1, stit: false });
  }

  // ===== zadní část do svahu: valbová střecha nad podkrovím
  const PZ = orez(PB, TZ, 1);
  if (PZ.length >= 3) {
    const ss = PZ.map((p) => p[0]), ts = PZ.map((p) => p[1]);
    const s0 = Math.min(...ss) + 0.4, s1 = Math.max(...ss) - 0.4, t0 = Math.min(...ts) + 0.2, t1 = Math.max(...ts) - 0.6;
    K.valba(G, s0, s1, t0, t1, HT, 1.1, ZADNI, { presah: 0.2 });
  }
  // komíny
  K.box(G, 1.2, 1.8, 7.0, 7.6, HT, HT + 1.4, '#c9c6bf', { top: '#4e4a45' });
  K.box(G, 7.6, 8.2, 9.5, 10.1, HT, HT + 1.2, '#c9c6bf', { top: '#4e4a45' });
}
