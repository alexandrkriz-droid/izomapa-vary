// Dolní stanice lanové dráhy Diana, Mariánská 1218, Karlovy Vary (provoz od 1912). Modelář: modelar-r.
// Dvoupodlažní budova v klasicizujícím duchu: šedookrová omítka, světlé římsy, travertinový sokl, valbová střecha z plechu
// (na ortofotu šedozelená). K V (k cestě od Grandhotelu Pupp) průčelí s trojúhelníkovým tympanonem se zubořezem a lunetovým
// oknem, pod ním předstupující obloukový (segmentový) přístavek se vstupem a schodištěm; na J menší půlkruhový přístavek.
// Kolejiště přichází svahem ze Z do zastřešené haly za budovou (soused 3908dc79 a mimo půdorys – nekresleno).
// Rámec K.F: +s ≈ V, +t ≈ S, −t ≈ J (k divákovi), −s ≈ Z (k divákovi). Laser chybí: výšky z fotek (01 vstup, 02 kolejiště)
// a z dat (top − base 11,5 m na svahu).
export default function (M, K) {
  const F = K.F;
  const ZED = '#c9b996', ZED2 = '#bcab88', RIMSA = '#e0d5bb', SOKL = '#cdc0a3', PLECH = '#7e918a', PLECH2 = '#71847d';
  const SKLO = '#3e4852', DVERE = '#4a3a2c', RAM = '#ece6d8';
  const D = K.dno, HS = 1.1, E = 8.0, V = 3.2;
  const R1 = [1.7, 3.7], R2 = [5.0, 6.9];

  // stromy mapy v půdorysu a těsně u zdí pryč (stanice stojí v lese)
  {
    const PO = K.odsad(K.ccw(M.budovy[0].p), 2.0);
    for (let x = M.ram.x - 14; x <= M.ram.x + 14; x += 1.5) for (let y = M.ram.y - 14; y <= M.ram.y + 14; y += 1.5)
      if (K.vPolygonu(x, y, PO)) K.stromyPryc(K.svet, x, y, 1.2);
  }
  const P = K.pudorys(0, F, 0.15);
  K.hranol(F, P, D, HS, SOKL, { vicko: false });
  K.hranol(F, P, HS, E, ZED, { vicko: false });
  K.rimsa(F, P, 4.2, 0.3, 0.12, RIMSA);
  K.rimsa(F, P, E - 0.45, 0.45, 0.4, RIMSA);

  // okna na rovných hranách (oblouky přístavků zvlášť)
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.2) continue;
    const vid = e.divak > -0.3;
    const o = { sirka: 1.2, okraj: 0.9, sklo: SKLO, ram: RAM, ramS: 0.12, pricle: vid ? RAM : false, parapet: vid, sviti: 0.3 };
    if (e.L < 3.6) { o.pocet = 1; o.okraj = 0.3; } else o.rozestup = 2.7;
    K.okna(F, e.A, e.B, { ...o, rady: [R1, R2] });
  }

  // ===== střechy =====
  K.sedlo(F, -8.15, 6.0, -5.45, 5.14, E, V, PLECH, { valba: [5.3, 3.0], presah: 0.45, tasky: false });
  K.sedlo(F, -8.15, 1.95, 5.0, 7.5, E, 1.4, PLECH2, { valba: [1.3, 1.3], presah: 0.45, tasky: false });
  K.sedlo(F, 1.95, 4.9, -6.8, -5.2, E, 1.0, PLECH2, { osa: 's', valba: [0, 1.0], presah: 0.4, tasky: false, stit: ZED });

  // ===== východní průčelí s tympanonem =====
  {
    const t0 = -1.6, t1 = 5.6, sE = 6.05, tm = (t0 + t1) / 2, L = t1 - t0, vT = 2.8;
    K.box(F, 5.4, sE, t0, t1, HS, E, ZED);                           // průčelní rizalit
    K.rimsa(F, [[5.4, t0], [sE, t0], [sE, t1], [5.4, t1]], E - 0.45, 0.45, 0.45, RIMSA);
    K.sedlo(F, 0.5, sE, t0, t1, E, vT, PLECH, { osa: 's', valba: [2.5, 0], presah: 0.5, tasky: false, stit: ZED });
    const A = [sE, t0], B = [sE, t1];                               // vnějšek +s
    K.stit(F, A, B, E, vT, ZED, 'troj', { tl: 0.3, od: -0.05, lem: RIMSA });
    // zubořez pod šikmými římsami tympanonu
    for (let u = 0.4; u < L - 0.3; u += 0.4) {
      const h = E + vT * (1 - Math.abs(u - L / 2) / (L / 2)) - 0.35;
      K.box(F, sE + 0.2, sE + 0.36, t0 + u - 0.08, t0 + u + 0.08, h - 0.18, h, RIMSA);
    }
    // lunetové (půlkruhové) okno v tympanonu
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: 1.8, rady: [[E + 0.35, E + 0.4]], oblouk: 'pul', sklo: SKLO, ram: RAM, ramS: 0.14, parapet: false, od: 0.3 });
    // obloukový přístavek se vstupem (segment přes čelo)
    const N = 9, cs = 5.0, ct = tm, rr = Math.hypot(8.16 - cs, 0) ;
    const half = Math.asin(Math.min(1, 3.15 / rr));
    const AR = [[sE - 0.2, ct - 3.15]];
    for (let i = 0; i <= N; i++) { const a = -half + 2 * half * i / N; AR.push([cs + Math.cos(a) * rr, ct + Math.sin(a) * rr]); }
    AR.push([sE - 0.2, ct + 3.15]);
    K.hranol(F, AR, D, HS, SOKL, { vicko: false });
    K.hranol(F, AR, HS, 6.4, ZED, { vicko: false });
    K.rimsa(F, AR, 6.1, 0.3, 0.2, RIMSA);
    K.deska(F, K.odsad(AR, 0.25), 6.45, PLECH2, { buf: 'R' });
    // vstup a okno ve střední ose oblouku, vlevo a vpravo menší okna
    for (let i = 1; i < N + 1; i++) {
      const a = AR[i], b = AR[i + 1], mid = i - (N + 1) / 2;
      if (Math.abs(mid) < 0.6) K.dvere(F, a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 1.5, 3.2, { h0: HS, barva: DVERE, ram: RAM, ramS: 0.12 });
      else if (Math.abs(mid) > 1.4 && Math.abs(mid) < 3.6 && i % 2 === 0) K.okna(F, a, b, { pocet: 1, sirka: 1.0, rady: [[HS + 0.9, HS + 3.0]], sklo: SKLO, ram: RAM, ramS: 0.1, okraj: 0.1 });
    }
    // schodiště před vstupem
    K.schody(F, 9.6, 8.1, ct - 2.0, ct + 2.0, D, HS, 5, SOKL);
  }

  // ===== jižní půlkruhový přístavek (schodišťová věžička) =====
  {
    const cs = 0.32, ct = -5.4, r = 1.75, N = 8, O = [[cs - r, ct + 0.1]];
    for (let i = 0; i <= N; i++) { const a = Math.PI + Math.PI * i / N; O.push([cs + Math.cos(a) * r, ct + Math.sin(a) * r * 1.2]); }
    O.push([cs + r, ct + 0.1]);
    K.hranol(F, O, D, HS, SOKL, { vicko: false });
    K.hranol(F, O, HS, E, ZED, { vicko: false });
    K.rimsa(F, O, E - 0.45, 0.45, 0.35, RIMSA);
    for (let i = 2; i < N; i += 2) K.okna(F, O[i], O[i + 1], { pocet: 1, sirka: 0.6, rady: [[2.4, 3.6], [5.4, 6.6]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false, okraj: 0.05 });
    const top = [cs, ct, E + 1.6], AO = K.odsad(O, 0.3);
    for (let i = 0; i + 1 < AO.length; i++) K.tri('R', F, [...AO[i], E - 0.1], [...AO[i + 1], E - 0.1], top, PLECH);
  }
  // komín
  K.box(F, -3.2, -2.5, 1.2, 1.9, E + 1.5, E + V + 0.7, '#a89a84');
}
