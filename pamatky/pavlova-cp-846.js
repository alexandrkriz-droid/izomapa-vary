// Star Hotel, I. P. Pavlova 846: volně stojící okrově žlutý neorenesanční dům u bazénu Thermalu, průčelí k jihu, 7 os.
// Světlejší spárované přízemí se stříškou nad vchodem, 1. patro s frontony, pilastry mezi okny, těžká konzolová římsa, plechová
// mansarda s velkým středním segmentovým štítem a dvěma obloukovými vikýři. Podle fotek 176, 166, 105, 094, orta a laseru
// (hřeben ~399,3 m n. m., ulice ~376). Východní stěna je po zboření komisařství č. p. 1381 volná: hladká omítka (odhad).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const A0 = [1249.49, 1564.14], B0 = [1264.63, 1564.6], ang = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]);
  const zu = Math.min(K.vyska(1250 - OX, 1562.5 - OY), K.vyska(1257 - OX, 1562.5 - OY), K.vyska(1264 - OX, 1562.5 - OY));
  // rámec: s podél průčelí k V, t dozadu do svahu, h nad chodníkem
  const G = K.ramec(A0[0] - OX, A0[1] - OY, zu, ang), DNO = Math.min(M.b - zu, -0.8);
  const L = 15.15, E = 16.4, HM = 20.2, HR = 23.2, TR = 6.0, D = 10.6;
  const ZED = '#e3c48c', LEM = '#f0ddb0', PRIZ = '#ecdbab', SOKL = '#a99b80', SKLO = '#3e4a57', BILA = '#f3f0e6', PLECH = '#80878d', ZADNI = '#d8c49a', TMAVA = '#2c2628';

  const P = K.pudorys(0, G, 0.3);
  const st = (x, y) => G.st(x - OX, y - OY), ZR = st(1248.85, 1575.25), VR = st(1265.41, 1576.53);   // zadní rohy: boční stěny se dozadu rozšiřují
  const sz = (t) => ZR[0] * t / ZR[1], sv = (t) => L + (VR[0] - L) * t / VR[1];
  K.hranol(G, P, DNO, E, ZED, { vicko: PLECH, vickoBuf: 'R' });
  const okna = (H, len, poz, w, rady, o = {}) => K.okna(H, [0, 0], [len, 0], { pozice: poz, pocet: poz.length, sirka: w, rady, sklo: SKLO, ram: BILA, ramS: 0.13, pricle: BILA, parapet: false, ...o });
  const fronton = (H, u, h, w, typ) => K.profil(H, [u - w, 0], [u + w, 0], typ ? [[0, h], [2 * w, h], [1.6 * w, h + 0.3], [w, h + 0.42], [0.4 * w, h + 0.3]] : [[0, h], [2 * w, h], [w, h + 0.5]], 0.26, LEM);
  const rimsy = (H, len) => {
    const pas = (h0, h1, p, c = LEM) => K.box(H, 0, len, -p, 0.02, h0, h1, c);
    pas(DNO, 0.6, 0.12, SOKL); pas(0.6, 4.1, 0.06, PRIZ); K.pasy(H, [0, -0.06], [len, -0.06], 0.6, 4.1, 0.55, K.sv(PRIZ, 0.9));
    pas(4.1, 4.45, 0.28); pas(8.15, 8.35, 0.16); pas(11.75, 11.95, 0.14); pas(12.25, 12.55, 0.32);
    pas(15.35, 15.55, 0.18); pas(16.0, E + 0.02, 0.7);
    for (let u = 0.4; u < len; u += 0.8) K.box(H, u - 0.13, u + 0.13, -0.55, 0, 15.55, 16.0, LEM);
  };

  // ===== jižní průčelí
  const OSY = Array.from({ length: 7 }, (_, i) => 1.35 + (L - 2.7) * i / 6), stred = OSY[3];
  rimsy(G, L);
  okna(G, L, OSY.filter((_, i) => i !== 3), 1.05, [[1.4, 3.2]], { od: 0.1 });
  okna(G, L, OSY, 1.1, [[5.3, 7.3], [9.0, 11.0], [13.0, 14.7]]);
  OSY.forEach((u, i) => fronton(G, u, 7.6, 0.85, i === 1 || i === 5 || i === 0 || i === 6));
  for (const u of OSY) { K.box(G, u - 0.6, u + 0.6, -0.14, 0, 8.5, 8.85, LEM); K.box(G, u - 0.7, u + 0.7, -0.2, 0, 11.2, 11.4, LEM); K.box(G, u - 0.65, u + 0.65, -0.12, 0, 4.6, 5.1, LEM); }
  const pil = [0.3, ...OSY.slice(1).map((u, i) => (u + OSY[i]) / 2), L - 0.3];
  K.pilastry(G, [0, 0], [L, 0], pil, 0.42, 0.14, 4.45, 8.15, LEM);
  K.pilastry(G, [0, 0], [L, 0], pil, 0.42, 0.14, 8.35, 12.25, LEM);
  K.pilastry(G, [0, 0], [L, 0], pil, 0.36, 0.14, 12.55, 15.35, LEM);
  for (const u of [pil[1], pil[6]]) K.socha(G, u, -0.32, 5.0, 2.4, K.sv(ZED, 0.93));   // karyatidy v 1. patře
  K.dvere(G, [0, 0], [L, 0], stred, 1.4, 3.1, { h0: DNO, barva: TMAVA, ram: LEM, ramS: 0.2, od: 0.1 });
  K.box(G, stred - 1.75, stred + 1.75, -1.6, 0, 3.55, 4.25, TMAVA); K.box(G, stred - 1.35, stred + 1.35, -1.66, -1.6, 3.68, 4.1, '#7c2f33');   // stříška (bez nápisu)

  // ===== západní bok (počet os odhad) a hladká východní stěna
  const DZ = Math.hypot(...ZR), HZ = G.sub(...ZR, Math.atan2(-ZR[1], -ZR[0]));
  rimsy(HZ, DZ);
  okna(HZ, DZ, [2.3, 5.5, 8.7], 1.05, [[1.5, 3.2]], { od: 0.1 }); okna(HZ, DZ, [2.3, 5.5, 8.7], 1.05, [[5.3, 7.3], [9.0, 11.0], [13.0, 14.7]]);
  for (const u of [2.3, 5.5, 8.7]) fronton(HZ, u, 7.6, 0.85, 0);
  K.pilastry(HZ, [0, 0], [DZ, 0], [0.3, 3.9, 7.1, DZ - 0.3], 0.42, 0.14, 4.45, 15.35, LEM);
  K.quad('X', G, [L + 0.05, 0, DNO], [VR[0] + 0.05, VR[1], DNO], [VR[0] + 0.05, VR[1], E], [L + 0.05, 0, E], ZADNI);
  // zadní strana jen s prostými okny nad svahem
  for (const e of K.hrany(G, P)) if (e.n[1] > 0.8 && e.L > 2) K.okna(G, e.A, e.B, { pocet: Math.max(1, Math.round(e.L / 2.8)), sirka: 1.0, okraj: 0.8, rady: [[6.2, 7.8], [9.6, 11.2], [13.0, 14.5], [16.6, 18.0]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });

  // ===== střecha: strmý spodek vpředu a na Z, k V rovná štítová zeď, vzadu mírný spád
  const o = 0.55, k = 1.1, HB = 19.4, T1 = 10.6, w1 = sz(T1), e1 = sv(T1);
  const orez = (Q, f) => { const out = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const q = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); } }); return out; };
  K.hranol(G, orez(orez(P, (q) => q[1] - 7), (q) => q[0] - w1 - k), E - 0.1, HB, ZADNI, { vicko: '#6b7075', vickoBuf: 'R' });   // zadní část s plochou střechou
  K.quad('R', G, [-o, -o, E], [L, -o, E], [L, k, HM], [k, k, HM], PLECH);
  K.quad('R', G, [w1 - o, T1, E], [-o, -o, E], [k, k, HM], [w1 + k, T1, HB], PLECH);
  K.tri('X', G, [w1 + k, T1, E], [w1 - o, T1, E], [w1 + k, T1, HB], ZADNI);
  const r0 = [4.4, TR, HR], r1 = [sv(TR), TR, HR], SVP = '#9299a0';
  K.quad('R', G, [k, k, HM], [sv(k), k, HM], r1, r0, SVP); K.tri('R', G, [w1 + k, T1, HB], [k, k, HM], r0, SVP);
  K.quad('R', G, [e1, T1, HB + 0.05], [w1 + k, T1, HB + 0.05], r0, r1, '#6b7075');
  K.profil(G, [L, 0], [e1, T1], [[0, E], [T1, E], [T1, HB + 0.15], [TR, HR + 0.2], [k, HM + 0.15], [0, E + 0.4]], 0.12, ZADNI, { od: 0 });
  for (let s = 2.4; s < L - 0.4; s += 1.5) K.tram(G, [s, k, HM + 0.04], [Math.max(s, r0[0] - 0.3 + (s - 2.4) * 0.3), TR, HR + 0.03], 0.1, 0.08, '#858c93');
  // střední segmentový štít se třemi okny a jeho stříška sbíhající do hřebene; menší obloukové vikýře po stranách
  const vikyr = (u, w, v, r, t0, t1, n, wo) => {
    const p = Array.from({ length: 9 }, (_, i) => [w / 2 - Math.cos(Math.PI * i / 8) * w / 2, E + v + Math.sin(Math.PI * i / 8) * r]);
    K.box(G, u - w / 2, u + w / 2, t0, t0 + 1.8, E, E + v, ZED);
    K.profil(G, [u - w / 2, t0], [u + w / 2, t0], [...p, [w, E], [0, E]], 0.12, ZED, { od: 0 });
    K.lem(G, [u - w / 2, t0], [u + w / 2, t0], p, LEM, 0.22, 0.55, -0.15);
    for (let i = 0; i < 8; i++) K.quad('R', G, [u - w / 2 + p[i][0], t0, p[i][1] + 0.1], [u - w / 2 + p[i + 1][0], t0, p[i + 1][1] + 0.1], [u + (p[i + 1][0] - w / 2) * 0.35, t1, E + v + r + 0.1], [u + (p[i][0] - w / 2) * 0.35, t1, E + v + r + 0.1], PLECH);
    const st = (w - 0.6) / n, poz = Array.from({ length: n }, (_, i) => 0.3 + st * (i + 0.5));
    K.okna(G, [u - w / 2, t0], [u + w / 2, t0], { pozice: poz, pocet: n, sirka: wo, rady: [[E + 0.7, E + v - 0.35]], od: 0.16, sklo: SKLO, ram: LEM, ramS: 0.12, parapet: false });
    K.box(G, u - w / 2, u + w / 2, t0 - 0.24, t0, E + v - 0.15, E + v + 0.05, LEM);
  };
  vikyr(stred, 6.6, 3.0, 1.7, 0.1, 4.6, 4, 0.8);
  vikyr(2.35, 2.5, 2.7, 0.75, 0.15, 3.2, 2, 0.7); vikyr(L - 2.35, 2.5, 2.7, 0.75, 0.15, 3.2, 2, 0.7);
  for (const s of [2.0, 6.8, 11.5]) K.box(G, s - 0.45, s + 0.45, 8.4, 9.0, HB, HR + 0.1, '#c9b68e', { top: '#4b4845' });
}
