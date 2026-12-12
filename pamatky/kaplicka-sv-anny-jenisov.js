// Kaplička sv. Anny v Jenišově (Jenišov 1). Modelář: modelar-27b.
// Podle fotek z Commons (01–03, průčelí od silnice), ortofota ČÚZK (červené tašky, zaoblený závěr na západě) a laseru DMP 1G
// (max 5,5 m = hřeben, štíhlou vížku laser minul). Bílá omítka, šedomodrý sokl, štítové průčelí k silnici s žulovým portálem
// a červenými dvoukřídlými dveřmi, nad nimi výklenek s obrázkem a větrací okénko; na hřebeni nad průčelím břidlicově šedá
// otevřená osmiboká zvonička se zvoncovou stříškou, makovicí a křížem. Boky a závěr bez fotky (po jednom obloukovém okně).
// Rámec K.F: s podél lodi (−s = průčelí k silnici na VSV, +s = závěr na ZJZ), t napříč (+t = JJV).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const BI = '#ebe8e1', SOKL = '#8e98a0', TASKY = '#a5523a', ZULA = '#a39d92', DVERE = '#7a3a30', BRID = '#4f5961', SKLO = '#3b4450', ZEL = '#3a3b3e';
  const S0 = -3.7, SA = 1.3, R = 2.5, E = 3.4, V = 2.3, HS = 0.6;
  const ap = [];
  for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; ap.push([SA + Math.cos(a) * R, Math.sin(a) * R]); }
  const P = [[S0, -R], ...ap, [S0, R]];

  K.hranol(F, P, D, HS, SOKL, { vicko: false });
  K.hranol(F, P, HS, E, BI, { vicko: false });

  // střecha lodi (sedlo, štít do průčelí) a kuželová střecha závěru
  K.sedlo(F, S0, SA, -R, R, E, V, TASKY, { presah: 0.3, stit: BI });
  { const p = 0.3, hE = E - p * V / R, top = E + V, aw = [1, F.P(0, 0, top)[1], F.P(0, 0, hE)[1], 0];
    for (let i = 0; i < 5; i++) {
      const a0 = -Math.PI / 2 + i * Math.PI / 5, a1 = a0 + Math.PI / 5, r = R + p;
      K.tri('R', F, [SA + Math.cos(a0) * r, Math.sin(a0) * r, hE], [SA + Math.cos(a1) * r, Math.sin(a1) * r, hE], [SA, 0, top], TASKY, aw);
    } }

  // průčelí (hrana s = S0, od +t k −t, vnějšek −s)
  const A = [S0, R], B = [S0, -R];
  K.dvere(F, A, B, 2.45, 1.15, 2.35, { barva: DVERE, ram: ZULA, ramS: 0.28, oblouk: 0 });
  K.okna(F, A, B, { pozice: [2.45], pocet: 1, sirka: 0.42, rady: [[3.0, 3.45]], oblouk: 'pul', sklo: '#c9b48e', ram: '#2c3036', ramS: 0.07, parapet: false, sviti: 0, od: 0.05 });
  K.okna(F, A, B, { pozice: [2.45], pocet: 1, sirka: 0.32, rady: [[4.45, 4.8]], sklo: '#2a2c30', ram: null, parapet: false, sviti: 0, od: 0.03 });
  // boky a závěr: obloukové okénko
  const okno = (A_, B_, u) => K.okna(F, A_, B_, { pozice: [u], pocet: 1, sirka: 0.7, rady: [[1.5, 2.5]], oblouk: 'pul', sklo: SKLO, ram: K.sv(BI, 0.92), ramS: 0.1, parapet: false, sviti: 0.15, od: 0.04 });
  okno([S0, -R], [SA, -R], 3.0);
  okno([SA, R], [S0, R], 2.0);
  okno(ap[2], ap[3], Math.hypot(ap[3][0] - ap[2][0], ap[3][1] - ap[2][1]) / 2);

  // zvonička na hřebeni nad průčelím: patka, osm sloupků, zvon, zvoncová stříška, makovice, kříž
  const zs = S0 + 0.75, z0 = E + V - 0.35;
  K.jehlan(F, zs, 0, 0.62, 0.62, z0, z0 + 0.55, 8, BRID, { buf: 'X', vicko: true });
  const zp = z0 + 0.55, zh = zp + 1.25;
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; K.box(F.sub(zs + Math.cos(a) * 0.5, Math.sin(a) * 0.5, a), -0.07, 0.07, -0.07, 0.07, zp, zh, BRID); }
  K.rotace(F, zs, 0, zp + 0.35, [[0.12, 0], [0.24, 0.1], [0.3, 0.55], [0.08, 0.65]], 8, '#6d5a3c', { buf: 'X' });
  K.jehlan(F, zs, 0, 0.66, 0.66, zh, zh + 0.12, 8, BRID, { buf: 'X', vicko: true });
  K.rotace(F, zs, 0, zh + 0.12, [[0.6, 0], [0.56, 0.3], [0.45, 0.7], [0.25, 0.95], [0.06, 1.05]], 8, BRID, { buf: 'R' });
  K.koule(F, zs, 0, zh + 1.1, 0.17, '#5f6a72');
  K.kriz(F, zs, 0, zh + 1.42, 0.75, ZEL);
}
