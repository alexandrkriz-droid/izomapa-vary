// Přízemní krámek ve Vřídelní mezi hotelem Kolonáda (I. P. Pavlova 78, SZ) a domem čp. 588 (JV), bez adresy.
// Podle fotek Commons (mlynske-nabrezi/022 a 040, vridelni/159): růžová omítka s rovnou atikou, vlevo hnědá výloha s dveřmi
// a tmavou tabulkou, vpravo hnědá vrata s hladkým polem nad nimi; za atikou nízká červená plechová střecha do hloubky dvora (ortofoto).
// Odhad: výška a sklon střechy vzadu, zadní stěna. Nahrazuje starší odhad (třípatrový dům) z 33. várky.
// Rámec G: s podél ulice od SZ rohu k JV rohu (čp. 588), t od uliční čáry dovnitř bloku, h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1397.57, 1337.32), ang = Math.atan2(1331.32 - 1337.32, 1400.83 - 1397.57);
  const G0 = K.svet.sub(O[0], O[1], ang), ZU = K.vyska(...G0.xy(3.4, -1.5)) - M.g;   // h = 0 na chodníku před krámkem
  const G = K.svet.sub(O[0], O[1], ang, ZU), DNO = K.dno - ZU - 0.5;
  const P = K.ccw(M.data.budovy[0].ring.map(([x, y]) => G.st(...w(x, y))));
  const ZED = '#ecc9b4', RIMSA = '#f3dccb', SOKL = '#b3a08c', DREVO = '#9a5a2c', SKLO = '#39434c', STRECHA = '#9a3b34', SEDA = '#77777a';
  const L = 6.83, H = 5.3, TER = Math.max(...P.map(([s, t]) => K.vyskaF(G, s, t))), Z = Math.max(4.7, TER + 1.2);  // atika; střecha vzadu nad svahem

  // zadní trakt (celý půdorys) a uliční zeď s atikou
  K.hranol(G, P, DNO, 4.3, ZED, { vicko: SEDA });
  K.box(G, 0, L, 0, 0.45, DNO, H, ZED, { top: RIMSA });
  K.box(G, 0, L, -0.12, 0, DNO, 0.55, SOKL);
  K.box(G, 0, L, -0.2, 0.5, H - 0.12, H + 0.1, RIMSA);
  K.box(G, 0, L, -0.12, 0, 4.25, 4.42, RIMSA);

  // průčelí: výloha s dveřmi, tabulka bez nápisu, vrata
  const A = [0, 0], B = [L, 0];
  K.box(G, 0.7, 4.3, -0.1, 0, 0.55, 3.75, DREVO);
  K.okna(G, [0, -0.1], [L, -0.1], { pozice: [1.25, 3.1], pocet: 2, sirka: 0.85, rady: [[0.7, 3.55]], sklo: SKLO, ram: null, parapet: false, sviti: 0.7 });
  K.okna(G, [0, -0.1], [L, -0.1], { pozice: [2.95], pocet: 1, sirka: 2.3, rady: [[0.95, 3.55]], sklo: SKLO, ram: null, parapet: false, sviti: 0.7 });
  K.box(G, 1.7, 2.9, -0.25, -0.1, 3.45, 4.2, '#2f2a28');
  K.box(G, 5.3, 6.65, -0.08, 0, 0, 3.1, DREVO);
  K.box(G, 5.3, 6.65, -0.05, 0, 3.25, 4.15, RIMSA);

  // červená plechová střecha za atikou: pultová, vyšší u hotelu (SZ), klesá k 588
  const T0 = 2.2, T1 = 19.5, S1 = 4.7, V = Z + 0.9;
  K.box(G, 0.1, S1, T0, T1, 4.3, Z, '#d9c3b2', { top: STRECHA });
  K.quad('R', G, [0.1, T0, V], [S1, T0, Z + 0.05], [S1, T1, Z + 0.05], [0.1, T1, V], STRECHA);
  K.tri('X', G, [0.1, T0, Z], [S1, T0, Z], [0.1, T0, V], '#d9c3b2');
  K.box(G, 1.4, 3.2, 5.0, 7.6, Z, V + 0.05, '#c3c2bd');                 // světlík
}
