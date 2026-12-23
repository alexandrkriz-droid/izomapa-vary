// Zámecký vrch 871: řadový dům na východním konci jižní fronty ulice, vlevo (Z) Olympic Palace (618), vpravo menší čp. 674.
// Do ulice (SSV) světle růžová fasáda s bílými pilastry, šambránami a trojúhelníkovými frontony, bosované bílo-růžové přízemí,
// 3 patra a atikové patro s nízkými obloukovými nástavci, při čp. 618 jednoosý rizalit; vpředu plochá šedá plechová střecha,
// vzadu vyšší nástavba. Z mapy (JZ) je vidět hlavně střecha a zadní stěna. Podle fotek z Commons (01 řada z východu, 02/03 západní
// okraj u čp. 618), ortofota a laseru DMP 1G (vpředu 37,5, vzadu 39,7 m mapy = 21 a 23,3 m nad ulicí). Dokončení atikového patra
// (na fotkách pod modrou sítí), počet os a zadní stěna jsou odhad. Rámec G: s podél průčelí od V k Z (618), t dovnitř, h nad ulicí.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1357.5 - OX, 1164.1 - OY], ANG = Math.atan2(1167.7 - 1164.1, 1346.2 - 1357.5);
  const Z0 = 21.0, G = K.ramec(O[0], O[1], Z0, ANG), DNO = Math.min(M.b - Z0, -4), L = 11.86;
  const ZED = '#e3bcb1', BILA = '#f1ece6', ZADNI = '#ddcbc0', SOKL = '#bdb2a8', SKLO = '#46525f', PLECH = '#868b90', PLECH2 = '#787d83', KOM = '#cbbfb4';
  const EP = 4.6, E = 17.2, H = 21.0, HN = 23.3;
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.25);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false }); K.hranol(G, P, 0.5, H, ZADNI, { vicko: PLECH, vickoBuf: 'R' });
  K.rimsa(G, P, H - 0.25, 0.25, 0.3, PLECH2);
  const N = [[1.2, 5.4], [12.55, 5.4], [13.7, 14.2], [4.2, 14.9], [4.2, 10.8], [0.9, 10.8]];
  K.hranol(G, N, H - 0.05, HN, ZADNI, { vicko: PLECH, vickoBuf: 'R' }); K.rimsa(G, N, HN - 0.2, 0.22, 0.2, PLECH2);
  K.box(G, 8.6, 9.0, 8.0, 14.0, HN, HN + 0.12, PLECH2); K.box(G, 6.2, 8.2, 9.6, 12.8, HN, HN + 0.3, PLECH2);
  for (const [s, t] of [[12.0, 6.6], [12.9, 11.8], [5.0, 6.3]]) K.box(G, s - 0.35, s + 0.35, t - 0.5, t + 0.5, HN, HN + 1.2, KOM, { top: '#6b665f' });
  K.box(G, 5.6, 6.2, 2.4, 3.0, H, H + 0.8, KOM, { top: '#6b665f' });

  const o = { sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.18, pricle: BILA };
  // zadní a boční stěny (odhad): okna ve volných úsecích
  const RZ = [[1.4, 3.2], [5.6, 7.5], [9.4, 11.4], [13.3, 15.2], [17.6, 19.4]];
  for (const e of K.hrany(G, P)) {
    if (e.L < 4 || e.n[1] < -0.5 || e.n[0] > 0.6) continue;          // průčelí a štít k čp. 618 bez oken
    if (e.n[1] > 0.6) { K.okna(G, e.A, e.B, { ...o, pocet: 5, okraj: 1.1, rady: RZ, ramS: 0.13 }); K.okna(G, [13.7, 14.25], [4.2, 14.95], { ...o, pocet: 4, okraj: 1.0, sirka: 0.9, rady: [[H + 0.5, H + 1.7]], ramS: 0.1, parapet: false }); }
    else if (e.A[1] > 10) K.okna(G, e.A, e.B, { ...o, pocet: 2, okraj: 1.4, rady: [[17.6, 19.4]], ramS: 0.13 });
  }
  // ===== průčelí
  const A = [0, 0], B = [L, 0], OSY = [1.4, 3.6, 5.8, 8.0, 10.5], R = [[5.6, 7.9], [9.8, 11.9], [13.8, 15.7]];
  K.box(G, 0.02, L - 0.02, -0.05, 0, EP, H - 0.3, ZED); K.box(G, 0.02, L - 0.02, -0.08, 0, 0.5, EP, BILA);
  K.pasy(G, [0, -0.08], [L, -0.08], 0.6, EP - 0.3, 0.5, '#dcc4ba');
  K.box(G, 9.15, L - 0.02, -0.3, 0, 0.5, E, ZED);                    // rizalit u čp. 618
  for (const [h, v, p] of [[EP - 0.3, 0.35, 0.2], [8.9, 0.2, 0.15], [12.8, 0.2, 0.15], [E - 0.9, 0.25, 0.15], [E - 0.4, 0.4, 0.5], [H - 0.35, 0.35, 0.35]]) { K.box(G, 0.02, L - 0.02, -p, 0, h, h + v, BILA); if (h < E) K.box(G, 9.05, L - 0.02, -p - 0.3, 0, h, h + v, BILA); }
  for (const [a, b, us, od] of [[A, B, OSY.slice(0, 4), 0.1], [[0, -0.3], [L, -0.3], [OSY[4]], 0.04]]) {
    K.okna(G, a, b, { ...o, pozice: us, pocet: us.length, rady: R, od }); K.okna(G, a, b, { ...o, pozice: us, pocet: us.length, rady: [[1.3, 3.4]], oblouk: 'seg', od });
    for (const u of us) { const t = a[1]; K.profil(G, [u - 0.85, t], [u + 0.85, t], [[0, 8.15], [1.7, 8.15], [0.85, 8.7]], 0.25, BILA, { od: 0 }); K.profil(G, [u - 0.85, t], [u + 0.85, t], [[0, 12.1], [1.7, 12.1], [0.85, 12.65]], 0.25, BILA, { od: 0 }); }
  }
  K.pilastry(G, A, B, [0.25, 2.5, 4.7, 6.9, 8.95], 0.32, 0.14, EP, E - 0.4, BILA); K.pilastry(G, [0, -0.3], [L, -0.3], [9.35, L - 0.25], 0.35, 0.1, EP, E - 0.4, BILA);
  K.okna(G, A, B, { ...o, pozice: OSY, pocet: 5, rady: [[18.0, 19.5]], oblouk: 'seg', od: 0.08 });
  for (const c of [3.6, 10.5]) { const p = [[0, H - 0.1]]; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8); p.push([1.3 + Math.cos(a) * 1.3, H + Math.sin(a) * 0.7]); } p.push([2.6, H - 0.1]); K.profil(G, [c - 1.3, 0], [c + 1.3, 0], p, 0.35, BILA, { od: -0.1 }); }
}
