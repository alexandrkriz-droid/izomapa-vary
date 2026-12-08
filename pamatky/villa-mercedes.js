// Villa Mercedes (U Imperiálu 1316/15). Modelář: modelar-z.
// Dvoupodlažní vila s vysokým soklem (terén klesá k J), světle krémová omítka, bílé lizény, šambrány a římsy; v přízemí
// obloukem zakončená okna. Červená tašková mansardová / valbová střecha s vikýři s obloukovým štítkem, na S střední rizalit
// s velkým trojúhelníkovým štítem s lunetou a balkonem v patře; na J vypouklý střední arkýř, na V dva mělké rizality.
// Podle jediné fotky z Commons (panoramio 57, „U Imperiálu 1316/15“, pohled od S/SZ přes most), ortofota (tvar střechy,
// vikýře, štít na S) a laseru (medián 13,1, p90 14,6, max 15,3 m = hřeben). J a Z fasáda bez fotek (odhad podle S).
// Rámec G: s = východ, t = sever, střed rámu z dat.
export default function (M, K) {
  const ox = M.data.ram.x - M.ram.x, oy = M.data.ram.y - M.ram.y;
  const G = K.ramec(2035.74 - ox, 534.36 - oy, M.g, -0.15);
  const ZED = '#ece2c6', BILA = '#f5f2ea', SOKL = '#bab09c', TASKY = '#a8553c', SKLO = '#3d4752', RAM = '#f7f5ef', ZABR = '#3f4a47';
  const H0 = 1.0, h = (x) => H0 + x, E = h(8.6);
  // půdorys z dat (rámec G)
  const P = [[-10.1, -6.08], [-3.58, -6.1], [-3.4, -7.1], [-2.67, -7.6], [1.62, -7.56], [2.5, -6.66], [2.5, -5.95], [9.0, -5.95], [9.0, -4.78],
    [10.0, -4.77], [10.0, -1.35], [9.05, -1.36], [9.1, 2.55], [10.1, 2.57], [10.05, 5.97], [9.0, 6.0], [9.0, 7.1], [3.0, 7.05], [3.0, 7.53],
    [-4.15, 7.54], [-4.15, 7.05], [-10.15, 7.05]];

  // ===== 1) hmota =====
  K.hranol(G, P, K.dno, h(0.3), SOKL, { vicko: false });
  K.hranol(G, P, h(0.3), E, ZED, { vicko: false });
  K.rimsa(G, P, h(0.15), 0.2, 0.08, K.sv(SOKL, 1.08));
  K.rimsa(G, P, h(4.1), 0.25, 0.1, BILA);
  K.rimsa(G, P, E - 0.45, 0.45, 0.4, BILA);
  // bílé lizény na nárožích a hranách rizalitů
  for (const e of K.hrany(G, P)) {
    if (e.L < 0.8) continue;
    const ang = Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0]);
    K.box(G.sub(e.A[0], e.A[1], ang), 0, 0.55, -0.06, 0.02, h(0.3), E - 0.45, BILA);
  }
  // okna: přízemí obloukové, patro obdélné se šambránou
  const okna = (A, B, poz, o = {}) => {
    const c = { pozice: poz, pocet: poz.length, sklo: SKLO, pricle: RAM, ram: BILA, ramS: 0.15, od: 0.05 };
    K.okna(G, A, B, { ...c, sirka: o.w ?? 1.15, rady: [[h(0.9), h(2.8)]], oblouk: 'pul' });
    K.okna(G, A, B, { ...c, sirka: o.w ?? 1.15, rady: [[h(5.0), h(7.3)]] });
  };
  okna([-10.1, -6.08], [-3.58, -6.1], [1.7, 4.6]);                    // jih, západní část
  okna([2.5, -5.95], [9.0, -5.95], [1.9, 4.7]);                       // jih, východní část
  okna([-2.67, -7.6], [1.62, -7.56], [2.15], { w: 1.6 });             // jižní arkýř
  okna([-3.4, -7.1], [-2.67, -7.6], [0.45], { w: 0.5 }); okna([1.62, -7.56], [2.5, -6.66], [0.62], { w: 0.5 });
  okna([-10.15, 7.05], [-10.1, -6.08], [2.0, 5.0, 8.1, 11.1]);        // západ
  okna([9.0, 7.1], [3.0, 7.05], [1.6, 4.4]);                          // sever, východní část
  okna([-4.15, 7.05], [-10.15, 7.05], [1.6, 4.4]);                    // sever, západní část
  okna([3.0, 7.53], [-4.15, 7.54], [1.4, 3.57, 5.75]);                // severní rizalit
  okna([10.0, -4.77], [10.0, -1.35], [1.7]); okna([10.1, 2.57], [10.05, 5.97], [1.7]);   // východní rizality
  okna([9.05, -1.36], [9.1, 2.55], [1.95]);
  // balkon v patře severního rizalitu
  K.box(G, -2.4, 1.3, 7.54, 8.6, h(4.35), h(4.6), BILA);
  K.balustrada(G, [1.25, 8.5], [-2.35, 8.5], h(4.6), 0.9, ZABR, { krok: 0.3, sokl: false });

  // ===== 2) střecha: mansarda z tašek + valba, štít nad severním rizalitem, střecha arkýře =====
  const s0 = -10.15, s1 = 10.05, t0 = -6.1, t1 = 7.1;
  K.mansarda(G, s0, s1, t0, t1, E, 2.9, 1.0, 3.6, TASKY, { presah: 0.45 });
  K.deska(G, [[s0 - 0.45, t1 + 0.45], [s1 + 0.45, t1 + 0.45], [s1 + 0.45, t0 - 0.45], [s0 - 0.45, t0 - 0.45]], E, K.sv(BILA, 0.85));   // podhled
  // severní štít: hmota rizalitu vytažená do podkroví, sedlová střecha s osou k S, trojúhelníkový štít s lunetou
  K.box(G, -4.15, 3.0, 4.0, 7.54, E - 0.4, E + 0.6, ZED);
  K.sedlo(G, -4.5, 3.35, 3.0, 7.54, E + 0.6, 3.4, TASKY, { osa: 't', presah: 0.35, stit: false });
  K.stit(G, [3.0, 7.54], [-4.15, 7.54], E + 0.4, 3.4, BILA, 'troj', { tl: 0.3, od: -0.1 });
  K.profil(G, [3.0, 7.5], [-4.15, 7.5], [[0, E - 0.4], [7.15, E - 0.4], [7.15, E + 0.6], [0, E + 0.6]], 0.15, ZED, { od: 0 });
  K.okna(G, [3.0, 7.54], [-4.15, 7.54], { pocet: 1, sirka: 1.3, rady: [[E + 0.9, E + 1.6]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.15, parapet: false, od: 0.18 });
  // jižní arkýř: nízká mansardová stříška
  {
    const B = [[-3.4, -6.1], [-3.4, -7.1], [-2.67, -7.6], [1.62, -7.56], [2.5, -6.66], [2.5, -6.1]], C = [-0.45, -4.8], z1 = E + 2.6;
    const aw = [1, G.P(0, 0, z1)[1], G.P(0, 0, E)[1], 0];
    for (let i = 0; i + 1 < B.length; i++) {
      const a = K.odsad(B, 0.35)[i], b = K.odsad(B, 0.35)[i + 1];
      K.tri('R', G, [...a, E], [...b, E], [...C, z1], TASKY, aw);
    }
  }
  // vikýře s obloukovým štítkem
  const vikyr = (s, t, a) => {
    const Gv = G.sub(s, t, a), z = E + 0.2;
    K.box(Gv, -0.6, 0.6, 0, 1.5, z, z + 1.5, BILA);
    K.okna(Gv, [0.6, 0], [-0.6, 0], { pocet: 1, sirka: 0.7, rady: [[z + 0.2, z + 1.15]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.06, parapet: false });
    K.stit(Gv, [0.7, -0.02], [-0.7, -0.02], z + 1.5, 0.55, BILA, 'pul', { tl: 0.2, od: 0, rimsa: false });
    K.sedlo(Gv, -0.65, 0.65, 0, 1.4, z + 1.5, 0.55, TASKY, { osa: 't', presah: 0.08, stit: false });
  };
  for (const t of [-2.5, 3.2]) vikyr(s0 + 0.15, t, -Math.PI / 2);      // západ
  for (const t of [-3.0, 4.0]) vikyr(s1 - 0.15, t, Math.PI / 2);       // východ
  for (const s of [-7.0, 6.0]) vikyr(s, t0 + 0.15, Math.PI);           // jih
  for (const s of [-7.4, 6.4]) vikyr(s, t1 - 0.15, 0);                 // sever
  // komíny
  for (const [s, t] of [[-3.2, 0.6], [4.2, 0.6]]) K.box(G.sub(s, t), -0.4, 0.4, -0.5, 0.5, E + 4.0, h(15.6), BILA, { top: '#5b5956' });
}
