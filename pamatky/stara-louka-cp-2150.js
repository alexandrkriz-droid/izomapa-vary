// Stará louka 2150 (Goethe's Beer House), novostavba na místě domů Goldene Krone (348) a Goldener Strauss (349), volná replika.
// Průčelí k řece: dva bílé štítové domy vedle sebe (vlevo 5 os, vpravo 4 osy), tmavý parter s obchody, dvě patra oken, nad
// hlavní římsou štíty s prohnutými rameny, podkrovní řadou oken a jedním okénkem ve vrcholu. Za štíty velmi strmá vínově
// červená střecha s plochým vrškem a drobnými vikýřky, SV boční stěna a zadní nižší křídla hnědorůžová s plochými střechami.
// Podle fotek z Commons (01–04 čelně, 05 a 07 šikmo s oběma sousedy), ortofota (červená střecha s plochým vrškem) a laseru
// DMP 1G (vršek ~14,6 m nad mediánem terénu svahu; data top − base 18,8 m). Rámec G: s podél ulice od JZ rohu u čp. 346
// k SV (Bílý zajíc), t dovnitř bloku (SZ, do svahu), h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1391.99, 848.71), ANG = Math.atan2(861.06 - 848.71, 1404.29 - 1391.99);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(2), ul(9), ul(16)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 17.43, SM = 8.75;                                       // šířka průčelí, rozhraní dvou štítových domů

  const BILA = '#ecebe6', STUK = '#f6f5f0', SEDA = '#8e9094', PARTER = '#2b2d30', SKLO = '#323a44', SKLO2 = '#262b31';
  const STRECHA = '#7e3a2e', RUZ = '#b48c80', RUZ2 = '#a98276', PLOCHA = '#5c5650', SOKL = '#7d7a75';
  const EP = 4.3, E = 11.3, HR = 13.9, TOP = 18.9;                 // parter, hlavní římsa, ramena štítů, plochý vršek střechy

  // půdorys z dat (oid a699d467) v rámci G
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3).map(([a, b]) => [a, Math.max(b, 0.05)]);   // drobný výstupek v čáře průčelí z dat pryč
  // zadní nižší křídla (SV křídlo za Bílým zajícem a zadní trakt do svahu) jen jako hmota s plochou střechou
  K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
  K.hranol(G, P, 0.3, E - 0.4, RUZ, { vicko: PLOCHA });
  for (const e of K.hrany(G, P)) {                                  // okna na zadních a bočních stěnách do dvorů
    if (e.L < 3 || Math.abs(e.n[1]) > 0.9 && e.A[1] < 0.5) continue;
    if (e.sv === 'JZ' || e.sv === 'SV' && e.A[1] < 10) continue;    // štítové zdi k sousedům (čp. 346 a Bílý zajíc)
    const n = Math.max(1, Math.round(e.L / 3)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[5.3, 6.9], [8.3, 9.9]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== hlavní blok s průčelím a strmou střechou
  const T1 = 20.1, S0 = -1.93, S1 = 19.2;
  K.box(G, 0, L, -0.04, 3.2, 0.3, E, BILA);                              // bílé průčelí (přední trakt)
  K.box(G, 0, L, -0.06, 0, DNO, 0.3, SOKL);
  K.mansarda(G, S0 + 0.1, S1 - 0.1, 0.2, T1 - 0.2, E, TOP - E - 0.3, 4.3, 0.3, STRECHA, { presah: 0.35 });
  K.rimsa(G, [[0, 0], [L, 0], [L, 0.6], [0, 0.6]], EP - 0.35, 0.35, 0.12, SEDA);
  K.box(G, 0.05, L - 0.05, -0.3, 0, E - 0.45, E, STUK);             // hlavní římsa
  K.box(G, 0.05, L - 0.05, -0.12, 0, E - 0.75, E - 0.6, SEDA);

  // parter: tmavé výlohy a vstupy (nápisy vynechány)
  K.box(G, 0.1, L - 0.1, -0.1, 0, 0.3, EP - 0.4, PARTER);
  K.okna(G, [0, 0], [L, 0], { pozice: [1.6, 4.4, 7.2, 10.2, 13.0, 15.8], pocet: 6, sirka: 2.2, rady: [[0.6, 3.3]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.13 });
  // patra: vlevo 5 os, vpravo 4 osy
  const osyA = [1.0, 2.6, 4.3, 6.0, 7.6].map((u) => u * SM / 8.6), osyB = [1.2, 3.1, 5.0, 6.9].map((u) => SM + u * (L - SM) / 8.1);
  const RADY = [[5.1, 7.0], [8.5, 10.3]];
  for (const poz of [osyA, osyB]) K.okna(G, [0, 0], [L, 0], { pozice: poz, pocet: poz.length, sirka: 1.0, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.13, parapet: true, pricle: STUK, od: 0.06 });
  for (const h of [EP + 0.2, 7.6]) K.box(G, 0.05, L - 0.05, -0.1, 0, h, h + 0.16, STUK);   // kordony
  K.box(G, SM - 0.12, SM + 0.12, -0.14, 0, EP, E, STUK);            // lizéna mezi domy

  // dva štíty s prohnutými rameny: podkrovní řada oken, vrcholové okénko
  const stit = (u0, u1, osy) => {
    const Wd = u1 - u0, c = Wd / 2, p = [[0, E], [Wd, E], [Wd, E + 0.4]];
    for (let i = 1; i <= 5; i++) { const k = i / 5; p.push([Wd - 0.15 - 0.85 * Math.sin(k * Math.PI / 2), E + 0.4 + (HR - E - 0.4) * k]); }
    p.push([c, TOP - 1.3]);
    for (let i = 5; i >= 1; i--) { const k = i / 5; p.push([0.15 + 0.85 * Math.sin(k * Math.PI / 2), E + 0.4 + (HR - E - 0.4) * k]); }
    p.push([0, E + 0.4]);
    K.profil(G, [u0, 0], [u1, 0], p, 0.4, BILA, { od: -0.35 });
    K.lem(G, [u0, 0], [u1, 0], p.slice(2, -1), STUK, 0.16, 0.45, -0.35);
    K.box(G, u0 + 1.0, u1 - 1.0, 0.3, 4.6, E, HR, BILA);             // hmota podkroví za štítem
    K.sedlo(G, u0 + 0.6, u1 - 0.6, 0.3, 5.2, HR - 0.3, TOP - 1.3 - HR + 0.3, STRECHA, { osa: 't', presah: 0.25, stit: false });
    K.okna(G, [u0, 0], [u1, 0], { pozice: osy.map((u) => u - u0), pocet: osy.length, sirka: 0.75, rady: [[12.0, 13.2]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, od: 0.08 });
    K.okna(G, [u0, 0], [u1, 0], { pozice: [c], pocet: 1, sirka: 0.7, rady: [[14.9, 15.9]], sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false, od: 0.08 });
    K.box(G, u0 + 1.1, u1 - 1.1, -0.2, 0, 13.6, 13.75, STUK);      // římska nad podkrovními okny
  };
  stit(0, SM, [1.3, 2.7, 4.35, 6.0, 7.4]);
  stit(SM, L, [SM + 1.6, SM + 3.3, SM + 5.0, SM + 6.8]);

  // drobné vikýřky (volská oka) v horní části přední a JZ plochy střechy
  const sklon = (TOP - 0.3 - E) / 4.3;
  const vk = (s, t, a, h) => { const H = G.sub(s, t, a, h - 0.35); K.box(H, -0.35, 0.35, -0.3, 0.3, 0, 0.65, STRECHA); K.box(H, -0.25, 0.25, -0.32, -0.3, 0.15, 0.55, SKLO2); };
  for (const s of [2.4, 6.6, 10.8, 15.0]) vk(s, 4.0, 0, E + 3.8 * sklon);
  for (const t of [8.5, 13.0]) vk(S0 + 3.6, t, -Math.PI / 2, E + 3.4 * sklon);
  // komíny
  K.box(G, 6.0, 6.7, 12.0, 12.7, TOP - 0.4, TOP + 1.3, RUZ2, { top: '#4e4a45' });
  K.box(G, 12.5, 13.2, 9.0, 9.7, TOP - 0.4, TOP + 1.1, RUZ2, { top: '#4e4a45' });
}
