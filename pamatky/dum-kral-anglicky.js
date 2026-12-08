// Dům Král anglický (Zámecký vrch 463/22): klasicistní řadový dům, k ulici (JZ) přízemí + 2 patra, do svahu k SV o podlaží víc.
// Model podle fotek z Commons (uliční průčelí 04–08, nároží JV 02–03, zadní SV fasáda 01), ortofota a laseru (medián 11.9 / p90 12.8 m).
// Rámec K.F: +t = JZ uliční průčelí (7 os, portál u souseda, 4 bílé lizény mezi 2.–6. osou), −t = SV zadní fasáda do zahrady (4 řady oken),
// +s = SZ štítová zeď k sousedovi č. p. 2140, −s = JV čelo (5 os; dnes zakryté plachtou s malovanou fasádou – modelováno jako fasáda).
// Lososová omítka, bílé lizény, kordony a šambrány, téměř plochá plechová střecha za korunní římsou (provizorní dřevěná stříška nad
// rozpadlou římsou vynechána).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e3c0a4', ZED2 = '#cfab90', BILA = '#ebe6dc', BILA2 = '#d9d3c7', SOKL = '#b9ab98', STRECHA = '#a3a4a2';
  const SKLO = '#4a5562', DVERE = '#3b2b22';
  const E = 13.0;                                         // okap (korunní římsa) nad M.g
  const RG = [3.5, 5.4], R1 = [7.0, 9.0], R2 = [10.3, 12.1], RS = [0.1, 1.9];   // řady oken (spodní RS jen tam, kde je terén nízko)
  const P = K.pudorys(0, F, 0.2), hrany = K.hrany(F, P);
  const bod = (e, u) => [e.A[0] + (e.B[0] - e.A[0]) * u / e.L, e.A[1] + (e.B[1] - e.A[1]) * u / e.L];
  const terU = (e, u) => { const [s, t] = bod(e, u); return K.vyskaF(F, s + e.n[0] * 1.2, t + e.n[1] * 1.2); };

  // okna jedné fasády: pozice os, řady; okno se vynechá, když by bylo pod terénem
  const radaOken = (e, poz, rada, o = {}) => {
    const p = poz.filter((u) => terU(e, u) < rada[0] - 0.4);
    if (p.length) K.okna(F, e.A, e.B, { pozice: p, pocet: p.length, sirka: 1.15, rady: [rada], sklo: SKLO, ram: BILA, ramS: 0.12, pricle: BILA, sviti: 0.25, ...o });
  };

  // ===== 1) hmota =====
  K.hranol(F, P, K.dno, 1.0, SOKL, { vicko: false });
  K.hranol(F, P, 1.0, E, ZED, { vicko: false });
  K.rimsa(F, P, 6.15, 0.3, 0.12, BILA);                   // kordon nad přízemím (uliční)
  K.rimsa(F, P, 9.55, 0.18, 0.08, BILA2);                 // parapetní římsa 2. patra
  K.rimsa(F, P, E - 0.55, 0.55, 0.55, BILA, { top: BILA2 });   // korunní římsa

  const pred = hrany.find((e) => e.n[1] > 0.9 && e.L > 12);
  const zad = hrany.find((e) => e.n[1] < -0.9 && e.L > 12);
  const celo = hrany.find((e) => e.n[0] < -0.9 && e.L > 8);

  // ===== 2) uliční průčelí JZ: 7 os, portál v 1. ose u souseda, lizény mezi 2.–6. osou =====
  {
    const e = pred, L = e.L, k = L / 18.5;
    const osy = [2.0, 4.6, 7.1, 9.5, 11.9, 14.5, 16.8].map((u) => u * k);
    const liz = [5.85, 8.3, 10.7, 13.2].map((u) => u * k);
    K.pilastry(F, e.A, e.B, liz, 0.75, 0.12, 1.0, E - 0.55, BILA);
    K.pilastry(F, e.A, e.B, [L - 0.35], 0.6, 0.08, 1.0, E - 0.55, BILA2);          // nárožní lizéna u JV nároží
    radaOken(e, osy.slice(1).filter((u, i) => i !== 4), RG, { sirka: 1.05, ram: null, pricle: '#e9e4da' });   // přízemí (6. osa slepá)
    radaOken(e, [osy[5]], [RG[0] - 0.6, RG[1] + 0.3], { sirka: 1.15, sklo: ZED2, ram: null, pricle: false, parapet: false, sviti: 0 });   // slepé pole
    radaOken(e, osy, R1);
    radaOken(e, osy, R2, { sirka: 1.1 });
    // portál: kamenné ostění, nad ním bílý segmentový nástavec s ornamentem (kartuší)
    const u = osy[0], ter = terU(e, u);
    K.dvere(F, e.A, e.B, u, 1.35, ter + 3.0, { h0: ter, barva: DVERE, ram: BILA, ramS: 0.35 });
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]), G = F.sub(...bod(e, u), ang);
    for (const x of [-1.05, 1.05]) K.box(G, x - 0.2, x + 0.2, -0.3, 0.02, ter, ter + 3.4, BILA);
    K.box(G, -1.35, 1.35, -0.35, 0.02, ter + 3.4, ter + 3.65, BILA);
    K.profil(F, e.A, e.B, Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 - i / 8); return [u + Math.cos(a) * 1.3, ter + 3.65 + Math.sin(a) * 0.75]; }), 0.3, BILA, { od: 0.0 });
    K.box(G, -0.3, 0.3, -0.45, 0.02, ter + 3.7, ter + 4.45, BILA2);               // kartuš
  }
  // ===== 3) zadní SV fasáda: 4 řady, lizény =====
  {
    const e = zad, L = e.L, osy = Array.from({ length: 7 }, (_, i) => 1.8 + (L - 3.6) * i / 6);
    K.pilastry(F, e.A, e.B, [osy[1], osy[2], osy[3], osy[4]].map((u, i) => u + (osy[i + 2] - u) / 2), 0.7, 0.1, 1.0, E - 0.55, BILA);
    for (const r of [RS, RG, R1, R2]) radaOken(e, osy, r);
  }
  // ===== 4) JV čelo: 5 os =====
  {
    const e = celo, L = e.L, osy = Array.from({ length: 5 }, (_, i) => 1.9 + (L - 3.8) * i / 4);
    K.pilastry(F, e.A, e.B, [L / 2 - 1.6, L / 2 + 1.6], 0.6, 0.08, 1.0, E - 0.55, BILA2);
    for (const r of [RS, RG, R1, R2]) radaOken(e, osy, r);
  }

  // ===== 5) střecha: nízká plechová valba za římsou, komíny =====
  const Pi = K.odsad(P, -0.3), A0 = K.ccw(P), n = A0.length;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad('X', F, [...A0[i], E], [...A0[j], E], [...Pi[j], E + 0.35], [...Pi[i], E + 0.35], BILA2); }
  K.valba(F, -M.ram.L / 2 + 0.6, M.ram.L / 2 - 0.6, -M.ram.W / 2 + 0.6, M.ram.W / 2 - 0.6, E + 0.3, 1.3, STRECHA, { presah: 0, tasky: false });
  for (const [s, t] of [[-5.5, 1.2], [1.0, -2.0], [6.0, 1.5]]) K.box(F.sub(s, t), -0.35, 0.35, -0.45, 0.45, E + 0.6, E + 2.0, '#c9b29c', { top: '#4e4a45' });
}
