// Grandhotel Pupp (Mírové náměstí 310), Fellner & Helmer 1896–1907. Model podle fotek z Commons, ortofota a laseru DMP 1G.
// Rámec G = hlavní rámec natočený o 20° podél os hotelu: u podél (+u = k JJV, k mostu), v napříč (+v = k řece, −v = do svahu).
// Mapa (od JZ) vidí hlavně zadní fasády do svahu (−v), jižní konec a střechy; průčelí k řece je vidět z JV/SV.
// Výšky nad M.g podle laseru (podlahu hotelu bere mapa jako M.g): okap ~20–22 m, hřebeny mansard ~25–27 m.
export default function (M, K) {
  const ZED = '#e8e0c7', RIMSA = '#f3eddc', SOKL = '#b8ad95', RUST = '#cfc4a8';
  const STRECHA = '#87a79a', STRECHA_T = '#7d9d90', KUPOLE = '#5f7178', PLOCHA = '#a3aaa3', TERASA = '#946250';
  const SKLO = '#4a5868', SKLO_ST = '#3d4853', ZLATO = '#cdb26a';
  const G = K.F.sub(0, 0, 0.352);
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];

  // nejnižší terén podél hrany (kousek před zdí), relativně k M.g
  const terHrana = (F, A, B, n) => {
    let m = 1e9;
    for (let k = 0; k < 5; k++) { const q = (k + 0.5) / 5; m = Math.min(m, K.vyskaF(F, A[0] + (B[0] - A[0]) * q + n[0] * 1.2, A[1] + (B[1] - A[1]) * q + n[1] * 1.2)); }
    return m;
  };

  // vodorovný pás (kordon) na jedné zdi A -> B: výška h, tloušťka v, výstupek od
  const pas = (F, A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', F, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', F, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
  };
  // křídlo: zdi z polygonu (sokl + omítka), hlavní římsa, kordon nad přízemím, okna po patrech podle terénu
  function kridlo(F, P0, E, o = {}) {
    // Mapa má pod hotelem svah (u řeky je terén o ~18 m níž než M.g), proto patra pokračují dolů až k terénu u každé hrany:
    // nahoře okna pater, dole vždy přízemí s bosáží a obloukovými okny/výlohami na skutečném terénu.
    const P = K.ccw(P0);
    K.hranol(F, P, K.dno, E, o.zed || ZED, { vicko: false });
    K.rimsa(F, P, E - 0.6, 0.6, 0.5, RIMSA);
    for (const e of K.hrany(F, P)) {
      if (e.L < 2.4 || e.soused > 0.5 || (o.bez && o.bez(e))) continue;
      const tm = Math.max(K.dno, terHrana(F, e.A, e.B, e.n)), vid = e.divak > 0.05 || o.vsude, kr = tm + 4.6;
      const rady = [];
      for (let i = 0; i < 12; i++) { const h1 = E - 1.25 - i * 3.55, h0 = h1 - 2.0; if (h0 > kr + 0.5) rady.push([h0, h1]); }
      const zp = { rozestup: o.rozestup ?? 3.3, sirka: 1.25, okraj: 1.3, sklo: SKLO, parapet: false };
      if (rady.length) K.okna(F, e.A, e.B, { ...zp, rady, ram: vid ? RIMSA : null, ramS: 0.15 });
      if (kr < E - 3) {
        K.okna(F, e.A, e.B, { ...zp, rady: [[tm + 0.9, tm + 3.4]], sirka: 1.6, oblouk: 'seg', ram: vid ? RIMSA : null, ramS: 0.15 });
        pas(F, e.A, e.B, kr - 0.35, 0.4, 0.12, RIMSA);                                           // kordon nad přízemím
        if (vid) K.pasy(F, e.A, e.B, tm, kr - 0.4, 0.75, RUST);                                // bosáž přízemí
      }
    }
  }

  // mansardová střecha nad obdélníkem (v rámci F): strmé dolní plochy s vikýři, nahoře nízká valba; volitelně dvůr (světlík)
  function mans(F, s0, s1, t0, t1, h, v1, k, v2, o = {}) {
    const p = 0.35, col = o.col || STRECHA, top = h + v1;
    const aw = [1, F.P(0, 0, top)[1], F.P(0, 0, h)[1], 0];
    const A = [[s0 - p, t0 - p], [s1 + p, t0 - p], [s1 + p, t1 + p], [s0 - p, t1 + p]], I = [[s0 + k, t0 + k], [s1 - k, t0 + k], [s1 - k, t1 - k], [s0 + k, t1 - k]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (!(o.bezStrany || []).includes(i)) K.quad('R', F, [...A[i], h], [...A[j], h], [...I[j], top], [...I[i], top], col, aw); }
    if (o.dvur) {
      const [a0, a1, b0, b1] = o.dvur, C = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]], Co = [[a0 - k, b0 - k], [a1 + k, b0 - k], [a1 + k, b1 + k], [a0 - k, b1 + k]];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        K.quad('R', F, [...C[j], h], [...C[i], h], [...Co[i], top], [...Co[j], top], col, aw);              // do dvora
        const Mi = [(I[i][0] + Co[i][0]) / 2, (I[i][1] + Co[i][1]) / 2], Mj = [(I[j][0] + Co[j][0]) / 2, (I[j][1] + Co[j][1]) / 2], hr = top + (o.hreben ?? 1.6);
        K.quad('R', F, [...I[i], top], [...I[j], top], [...Mj, hr], [...Mi, hr], o.horni || STRECHA_T, aw);        // nízký hřeben kolem dvora
        K.quad('R', F, [...Mi, hr], [...Mj, hr], [...Co[j], top], [...Co[i], top], o.horni || STRECHA_T, aw);
        K.zed(F, C[j], C[i], o.dvurDno ?? 2, h, ZED, 11);                                                     // zdi dvora (dovnitř)
      }
      K.deska(F, C, o.dvurDno ?? 2, '#55575a');
    } else if (v2 > 0) K.valba(F, s0 + k, s1 - k, t0 + k, t1 - k, top, v2, o.horni || STRECHA_T, { presah: 0.05 });
    else K.deska(F, I, top, o.horni || STRECHA_T, { buf: 'R' });
    // komíny na horní hraně mansardy (na ortofotu řady drobných komínů)
    if (o.kominy !== false) for (let i = 0; i < 4; i++) {
      const a = I[i], b = I[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / 9);
      for (let q = 1; q <= n; q++) {
        if (K.hash(a[0] + q * 1.7, a[1] + i) < 0.35) continue;
        const u = q / (n + 1), s = a[0] + (b[0] - a[0]) * u, t = a[1] + (b[1] - a[1]) * u, cs = (s0 + s1) / 2 - s, ct = (t0 + t1) / 2 - t, cl = Math.hypot(cs, ct) || 1;
        K.box(F.sub(s + cs / cl * 0.9, t + ct / cl * 0.9), -0.45, 0.45, -0.45, 0.45, top - 0.3, top + 1.4, '#c3b59c', { top: '#5a554e' });
      }
    }
    // vikýře na dolních plochách
    if (o.vikyre) {
      const ed = [[[s0, t0], [s1, t0], [0, -1]], [[s1, t0], [s1, t1], [1, 0]], [[s1, t1], [s0, t1], [0, 1]], [[s0, t1], [s0, t0], [-1, 0]]];
      ed.forEach(([a, b, n], i) => {
        if ((o.bezVikyru || []).includes(i) || (o.bezStrany || []).includes(i)) return;
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), krok = o.vikyre, nn = Math.floor((L - 2 * k - 1.5) / krok);
        if (nn < 1) return;
        const ang = Math.atan2(n[1], n[0]) - Math.PI / 2, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
        for (let q = 0; q < nn; q++) {
          const u = L / 2 + (q - (nn - 1) / 2) * krok, s = a[0] + d[0] * u - n[0] * k * 0.45, t = a[1] + d[1] * u - n[1] * k * 0.45;
          K.vikyr(F, s, t, ang, 1.6, 1.6, h + v1 * 0.25, 1.9, RIMSA, o.vikyrStr || STRECHA_T, { ram: RIMSA });
        }
      });
    }
  }

  // kupole na válcovém tamburu s lucernou a špicí
  function kupole(F, s, t, h, r, o = {}) {
    const n = o.n ?? 12, tv = o.tambur ?? 1.6;
    K.valec(F, s, t, r * 0.92, h, h + tv, n, o.zed || ZED);
    K.rimsa(F.sub(s, t), Array.from({ length: 8 }, (_, i) => [Math.cos(i / 8 * Math.PI * 2) * r * 0.92, Math.sin(i / 8 * Math.PI * 2) * r * 0.92]), h + tv - 0.3, 0.3, 0.2, RIMSA);
    K.rotace(F, s, t, h + tv, [[r, 0], [r * 0.97, r * 0.35], [r * 0.85, r * 0.7], [r * 0.6, r * 1.0], [r * 0.3, r * 1.18], [r * 0.18, r * 1.22]], n, o.col || KUPOLE, { buf: 'R' });
    const hl = h + tv + r * 1.22;
    K.valec(F, s, t, r * 0.2, hl, hl + r * 0.35, 8, RIMSA);
    K.jehlan(F, s, t, r * 0.24, 0.02, hl + r * 0.35, hl + r * 0.7, 8, o.col || KUPOLE);
    K.box(F.sub(s, t), -0.06, 0.06, -0.06, 0.06, hl + r * 0.7, hl + r * 0.7 + (o.spice ?? 1.4), ZLATO);
  }
  // zaoblené nároží: válec od dna po okap, nad ním kupole
  function narozi(F, s, t, r, E, o = {}) {
    K.valec(F, s, t, r, Math.max(K.dno, o.od ?? K.dno), E, 12, ZED);
    K.rimsa(F.sub(s, t), Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * Math.PI * 2) * r, Math.sin(i / 12 * Math.PI * 2) * r]), E - 0.6, 0.6, 0.5, RIMSA);
    kupole(F, s, t, E, r * (o.k ?? 0.9), o);
  }
  // atika s balustrádou (plná deska s pilířky – v základním rozlišení stačí)
  function atika(F, A, B, h, v = 1.0) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.profil(F, A, B, [[0, h], [L, h], [L, h + v], [0, h + v]], 0.35, RIMSA, { od: -0.5 });
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), n = Math.max(1, Math.round(L / 3.3));
    for (let i = 0; i <= n; i++) { const u = L * i / n, G2 = F.sub(A[0] + Math.cos(ang) * u, A[1] + Math.sin(ang) * u, ang); K.box(G2, -0.3, 0.3, -0.25, 0.25, h, h + v + 0.25, RIMSA); }
  }

  // ===== 1) severní cíp (6a7ff048) a severní křídlo do svahu =====
  const ENW = 21;
  kridlo(G, [[-95.6, 4.7], [-93.8, 1.7], [-91.2, -1.0], [-83.1, -1.1], [-82.9, 4.2], [-79.6, 4.4], [-79.6, 21.0], [-95.5, 21.2]], ENW - 0.5);
  mans(G, -95.6, -79.6, -1.0, 21.1, ENW - 0.5, 3.6, 1.6, 2.4, { vikyre: 3.4, bezStrany: [1] });
  kridlo(G, rect(-79.6, -48.4, 3.5, 21.4), ENW, { bez: (e) => e.n[0] > 0.9 });
  mans(G, -79.6, -48.4, 3.5, 21.4, ENW, 3.8, 1.6, 2.2, { vikyre: 3.3, bezStrany: [1, 3] });

  // terasa restaurace v úrovni svahu (laser: bez budovy) – podezdívka, dlažba, zábradlí, slunečníky
  {
    const P = [[-74.5, -10.3], [-70.7, -13.5], [-48.2, -13.8], [-48.2, 3.5], [-79.6, 4.6], [-74.0, 1.6]];
    let hm = -1e9; for (const [u, v] of P) hm = Math.max(hm, K.vyskaF(G, u, v));
    const ht = Math.min(hm + 0.4, 8);
    K.hranol(G, P, K.dno, ht, SOKL, { vicko: '#cfc8b8' });
    K.balustrada(G, [-70.7, -13.5], [-48.6, -13.8], ht, 1.0, RIMSA, { krok: 1.2, sokl: false });
    K.balustrada(G, [-74.5, -10.3], [-70.7, -13.5], ht, 1.0, RIMSA, { krok: 1.2, sokl: false });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
      const u = -70 + i * 3.8, v = -9.5 + j * 6.5;
      K.box(G.sub(u, v), -0.05, 0.05, -0.05, 0.05, ht, ht + 2.2, '#8a8a86');
      K.jehlan(G, u, v, 1.5, 0.05, ht + 2.0, ht + 2.6, 6, '#f2efe6', { buf: 'X' });
    }
  }

  // ===== 2) hlavní blok u řeky (T), dvůr se světlíkem =====
  const ET = 21.8;
  kridlo(G, rect(-48.4, -15.0, -10.0, 49.9), ET, { bez: (e) => e.n[1] < -0.9 && false });
  mans(G, -48.4, -15.0, -10.0, 49.9, ET, 4.0, 1.7, 0, { vikyre: 3.3, dvur: [-33.0, -22.5, 20.8, 31.7], dvurDno: 5 });
  narozi(G, -46.2, 47.7, 3.4, ET + 0.4, { od: K.dno });                   // severovýchodní nároží k řece (foto 05)
  narozi(G, -17.2, 47.7, 3.2, ET + 0.4, { od: K.dno });                   // jihovýchodní nároží do dvora (foto 08)
  atika(G, [-44, 50.3], [-19.6, 50.3], ET, 0.9);
  K.profil(G, [-36.4, 50.6], [-27.0, 50.6], [[0, ET], [9.4, ET], [9.4, ET + 1.6], [6.5, ET + 2.4], [2.9, ET + 2.4], [0, ET + 1.6]], 0.5, RIMSA, { od: -0.3 });   // štítek s nápisem
  // zadní nízké křídlo do svahu (laser 9–14 m)
  {
    const P = rect(-48.2, -15.8, -27.4, -10.0), H = 11.5;
    K.hranol(G, P, K.dno, H, ZED, { vicko: '#8f8a80' });
    K.rimsa(G, P, H - 0.5, 0.5, 0.35, RIMSA);
    K.okna(G, [-48.2, -27.4], [-15.8, -27.4], { rady: [[H - 3.2, H - 1.2]], rozestup: 3.3, sirka: 1.2, sklo: SKLO, ram: RIMSA, parapet: false });
    K.deska(G, rect(-33, -16.5, -26.5, -11), H + 0.05, TERASA);
  }

  // ===== 3) střední trakt (velký sál, plochá střecha se světlíkem) a nízké přízemní přístavky do čestného dvora =====
  const EC = 19.8;
  kridlo(G, rect(-15.0, 22.4, -28.0, -3.0), EC, { bez: (e) => e.n[0] < -0.9 || e.n[0] > 0.9 });
  mans(G, -15.0, 22.4, -28.0, -3.0, EC, 1.3, 1.0, 0, { horni: STRECHA_T, bezStrany: [1, 3] });
  atika(G, [-15, -28.4], [10.8, -28.4], EC - 0.2, 1.1);
  atika(G, [22.4, -2.6], [-15, -2.6], EC - 0.2, 1.1);
  K.sedlo(G, -6.0, 13.0, -22.0, -9.0, EC + 1.3, 1.8, SKLO_ST, { osa: 's', valba: [1.5, 1.5], presah: 0.1, tasky: false });
  // přízemní přístavky (terasa nad přízemím, foto 09) – před středním traktem a podél jižní fasády T
  {
    const P = [[-15.0, -3.0], [22.4, -3.0], [22.4, 0.4], [23.5, 1.6], [43.6, 1.0], [43.8, 9.1], [39.5, 9.6], [-6.4, 9.9], [-6.5, 26.8], [-7.8, 26.8], [-7.8, 30.3], [-5.3, 30.3], [-5.3, 42.6], [-15.0, 42.6]];
    const H = 5.0;
    K.hranol(G, P, K.dno, H, ZED, { vicko: TERASA });
    for (const e of K.hrany(G, P)) if (e.L > 6) K.okna(G, e.A, e.B, { rady: [[H - 3.6, H - 1.0]], rozestup: 3.4, sirka: 1.8, oblouk: 'seg', sklo: SKLO, ram: RIMSA, parapet: false });
    K.rimsa(G, P, H - 0.4, 0.4, 0.3, RIMSA);
    atika(G, [43.8, 9.3], [-6.2, 10.1], H, 0.9);
    atika(G, [-5.1, 26.8], [-5.1, 42.6], H, 0.9);
    K.dvere(G, [43.8, 9.6], [-6.4, 10.0], 26, 3.6, H - 1.2, { barva: '#5a4632', ram: RIMSA });
  }

  // ===== 4) jižní blok (Goethova stezka 47 + zadní část), dvůr, zadní nižší křídlo =====
  const ES = 20.6;
  kridlo(G, rect(22.4, 75.0, -36.4, 1.0), ES, { bez: (e) => e.n[0] > 0.9 });
  mans(G, 22.4, 75.0, -36.4, 1.0, ES, 3.8, 1.6, 0, { vikyre: 3.3, dvur: [53.0, 64.0, -26.0, -15.0], dvurDno: 5, bezVikyru: [1] });
  K.deska(G, rect(25.5, 31.5, -27.5, -18.5), ES + 3.85, SKLO_ST, { buf: 'R' });       // zasklený světlík
  // zadní nižší křídlo (laser 16–20 m)
  {
    const P = [[10.8, -39.6], [34.9, -39.6], [34.9, -36.4], [22.4, -36.4], [22.4, -28.0], [10.8, -28.0]], H = 17.8;
    kridlo(G, P, H, { patra: 4, bez: (e) => e.n[1] > 0.9 });
    K.sedlo(G, 11.1, 34.6, -39.3, -28.3, H, 2.2, STRECHA, { osa: 's', valba: true, presah: 0.3 });
  }
  // jižní cíp nad řekou (d081d539) – natočený podle nábřeží, zaoblené nároží s kupolí (foto 07)
  {
    const P = [[74.8, 0.6], [75.0, -14.6], [78.2, -15.1], [85.9, -12.7], [99.7, -8.3], [100.8, -6.9], [100.8, 3.6], [96.4, 7.6], [94.6, 6.3]];
    kridlo(G, P, ES, { bez: (e) => e.n[0] < -0.9 });
    const T = G.sub(88.0, -3.2, 0.29);
    mans(T, -12.5, 12.0, -9.5, 7.2, ES, 3.8, 1.6, 2.2, { vikyre: 3.3, bezStrany: [3] });
    narozi(G, 97.8, 4.6, 3.4, ES + 0.6, { spice: 1.8 });
  }
  // nárožní pavilon jižního bloku do čestného dvora: vyšší, štít a velká kupole (foto 01, 08)
  {
    const P = rect(22.4, 31.0, -6.0, 1.6), H = ES + 2.6;
    K.hranol(G, P, ES - 1, H, ZED, { vicko: false });
    K.rimsa(G, P, H - 0.6, 0.6, 0.5, RIMSA);
    K.okna(G, [31.0, 1.6], [22.4, 1.6], { rady: [[H - 2.4, H - 0.9]], pocet: 2, sirka: 1.2, sklo: SKLO, ram: RIMSA, parapet: false });
    K.stit(G, [31.0, 1.9], [22.4, 1.9], H, 2.8, RIMSA, 'vlna', { tl: 0.5 });
    K.jehlan(G, 26.7, -2.2, 5.3, 3.2, H, H + 1.8, 4, KUPOLE);
    kupole(G, 26.7, -2.2, H + 1.8, 2.9, { tambur: 1.2, spice: 1.8 });
  }
  // střed průčelí jižního bloku k řece: štít s nápisem GRANDHOTEL PUPP (foto 07)
  K.profil(G, [55.0, 1.3], [44.0, 1.3], [[0, ES], [11, ES], [11, ES + 1.9], [8.2, ES + 3.0], [2.8, ES + 3.0], [0, ES + 1.9]], 0.5, RIMSA, { od: -0.2 });
  atika(G, [74.6, 1.4], [56.0, 1.4], ES, 0.9);
  atika(G, [43.0, 1.4], [31.5, 1.4], ES, 0.9);
  kupole(G, 74.0, 0.0, ES + 0.2, 1.4, { tambur: 1.0, spice: 1.0 });       // malá kupolka na nároží u cípu
}
