// Vila Schmidt (Křižíkova 1306), secesně-klasicistní vila na svahu. Modelář: modelar-q.
// Okrová omítka, šedý sokl (na zahradní jižní straně vysoký suterén), přízemí + 2 patra, kordonové římsy pod okny pater,
// okna s bílými křížovými rámy, v přízemí a 1. patře s půlkruhovými slepými lunetami. Široká přečnívající valbová
// břidlicová střecha s vikýři. Jih (zahrada): vlevo úzký pilíř, trojpodlažní lodžie s balkony a zeleným zábradlím, vpravo
// arkýř se 2 osami a zkoseným nárožím. Západ: dlouhá fasáda se 4 osami (vpravo trojdílné okno), na jihu předsunuté křídlo
// se zkoseným rohem (zinková stříška), na severu vstup se stříškou. Východ: středový rizalit s vlastní valbou.
// Podle fotek z Commons 01–07 (Zorka Sojka; 02, 06 zahradní strana, 03, 05 západ, 01, 04 sever a nároží, 07 vstup) a
// ortofota; laser bez bodů, výšky podle fotek (3 podlaží + suterén) a dat (vršek 17,7 m nad spodkem).
// Rámec G: s = východ, t = sever (natočeno o 3,7° podle severní fasády), střed = rám z dat.
export default function (M, K) {
  const OX = M.ram.x - M.data.ram.x, OY = M.ram.y - M.data.ram.y;
  const G = K.ramec(M.data.ram.x + OX, M.data.ram.y + OY, M.g, 0.064);
  const ZED = '#d8c49a', DET = '#c9b48b', LUN = '#cdb78d', SOKL = '#a9a59b', SOKL2 = '#bdb8ac';
  const BRID = '#535a63', ZINEK = '#8d9399', SKLO = '#36414d', RAM = '#f3f0e8', ZABR = '#3f5249', PODHLED = '#bfa87e';
  const PL = 1.7, B1 = 5.35, B2 = 8.95, E = 12.4;               // sokl, kordon 1. a 2. patra, okap
  const R0 = [1.95, 4.05], R1 = [5.55, 7.65], R2 = [9.15, 11.2];  // okna přízemí, 1. a 2. patra
  const V = 4.4;                                                  // výška valby hlavní střechy

  // půdorys (proti směru hodin): lodžie zapuštěná v jižní fasádě, arkýr se zkoseným JV nárožím, západní křídlo, východní rizalit
  const LS0 = -4.8, LS1 = 0.2, LT = -6.15, TJ = -7.97;
  const P = [[-6.07, TJ], [LS0, TJ], [LS0, LT], [LS1, LT], [LS1, -8.7], [4.2, -8.7], [6.53, -6.39], [6.52, -2.19], [7.65, -2.18],
    [7.65, 3.15], [6.5, 3.19], [6.44, 8.72], [-5.76, 8.72], [-5.73, -0.64], [-7.64, -0.67], [-7.64, -6.4]];

  // ===== 1) hmota, sokl, římsy =====
  K.hranol(G, P, K.dno, PL, SOKL, { vicko: false });
  K.hranol(G, P, PL, E, ZED, { vicko: false });
  K.rimsa(G, P, PL - 0.15, 0.18, 0.1, SOKL2);
  K.rimsa(G, P, B1 - 0.2, 0.2, 0.14, DET);
  K.rimsa(G, P, B2 - 0.2, 0.2, 0.14, DET);

  const L = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  // okno (u = vzdálenost od A na zdi A -> B), luneta = půlkruhové slepé pole nad oknem
  const okno = (A, B, u, r, o = {}) => {
    const w = o.w ?? 1.25;
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [r], sklo: SKLO, ram: o.ram === undefined ? DET : o.ram, ramS: 0.13, pricle: RAM, parapet: true, od: 0.05 });
    if (o.luneta) K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w + 0.1, rady: [[r[1] + 0.12, r[1] + 0.14]], oblouk: 'pul', sklo: LUN, ram: DET, ramS: 0.11, parapet: false, sviti: 0, od: 0.05 });
  };
  const osa = (A, B, u, o = {}) => {                              // celá svislá osa: přízemí, 1. a 2. patro, okénko suterénu
    okno(A, B, u, R0, { w: o.w, luneta: o.luneta });
    okno(A, B, u, R1, { w: o.w, luneta: o.luneta });
    okno(A, B, u, R2, { w: (o.w ?? 1.25) - 0.1 });
    if (o.suteren !== false) K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 0.8, rady: [[0.15, 1.0]], sklo: '#2c3239', ram: null, parapet: false, od: 0.04 });
  };
  const Q = (i) => P[i], E_ = (i) => [Q(i), Q((i + 1) % P.length)];

  // ===== 2) jih: pilíř vlevo, lodžie, arkýr, zkosené JV nároží =====
  { const [A, B] = E_(0); osa(A, B, L(A, B) / 2, { w: 0.85 }); }
  { const [A, B] = E_(4); osa(A, B, 1.0, { luneta: true }); osa(A, B, 3.0, { luneta: true }); }
  { const [A, B] = E_(5); osa(A, B, L(A, B) / 2, { w: 1.0, luneta: true }); }
  // lodžie: zadní stěna s dveřmi (v přízemí s lunetou), podlahy pater, zábradlí, sloupek uprostřed v přízemí
  {
    const A = Q(2), B = Q(3);
    for (const u of [1.4, 3.6]) {
      okno(A, B, u, [PL + 0.1, R0[1] + 0.2], { w: 1.3, luneta: true, ram: null });
      okno(A, B, u, [B1 + 0.1, R1[1] + 0.2], { w: 1.3, luneta: true, ram: null });
      okno(A, B, u, [B2 + 0.1, R2[1]], { w: 1.2, ram: null });
    }
    K.box(G, LS0, LS1, TJ - 0.1, LT, K.dno, PL, SOKL);                  // terasa přízemní lodžie na soklu
    K.box(G, LS0 + 0.05, LS1 - 0.05, TJ - 0.12, TJ + 0.15, PL, PL + 0.55, ZED);   // nízká zídka s truhlíky
    for (const [h, pr] of [[B1, 0.45], [B2, 0.35]]) {
      K.box(G, LS0, LS1, TJ - pr, LT, h - 0.3, h, DET);                // deska balkonu (mírně předstupuje)
      K.balustrada(G, [LS0 + 0.1, TJ - pr + 0.08], [LS1 - 0.1, TJ - pr + 0.08], h, 1.0, ZABR, { krok: 0.22, sokl: false });
    }
    K.box(G, LS0, LS1, TJ - 0.05, LT, E - 0.35, E, PODHLED);            // nadpraží pod okapem
  }

  // ===== 3) západ: severní část se vstupem, hlavní fasáda se 4 osami, křídlo se zkoseným rohem =====
  {
    const [A, B] = E_(12);                                          // (-5.76, 8.72) -> (-5.73, -0.64), u od severu
    for (const [u, o] of [[1.2, { w: 1.0 }], [2.3, { w: 1.0 }], [4.2, {}], [5.6, { luneta: true }], [7.0, {}]]) {
      if (u < 3) { okno(A, B, u, R1, o); okno(A, B, u, R2, { w: 0.9 }); } else osa(A, B, u, o);
    }
    // trojdílné okno u křídla: široké prostřední s lunetou, úzká boční
    const u3 = 8.4;
    for (const r of [R0, R1]) { okno(A, B, u3, r, { w: 1.2, luneta: true }); okno(A, B, u3 - 0.95, [r[0] + 0.2, r[1]], { w: 0.5, ram: null }); okno(A, B, u3 + 0.95, [r[0] + 0.2, r[1]], { w: 0.5, ram: null }); }
    okno(A, B, u3, R2, { w: 1.2 }); okno(A, B, u3 - 0.95, R2, { w: 0.5, ram: null }); okno(A, B, u3 + 0.95, R2, { w: 0.5, ram: null });
    // vstup: stříška na dvou pilířích, schody podél fasády
    const t0 = 6.4, t1 = 8.4, sv = -5.73, s1 = sv - 1.6;
    K.dvere(G, A, B, 1.7, 1.2, PL + 2.4, { h0: PL, barva: '#5a4532', ram: DET, ramS: 0.15 });
    K.box(G, s1, sv, t0, t1, PL + 2.75, PL + 3.0, '#e9e6de');
    for (const t of [t0 + 0.2, t1 - 0.2]) K.box(G, s1 - 0.02, s1 + 0.3, t - 0.15, t + 0.15, K.dno, PL + 2.75, '#b9b2a2');
    K.box(G, s1, sv, t0, t1, K.dno, PL, SOKL2);
    K.schody(G.sub(0, 0, Math.PI / 2), t0 - 3.0, t0, -sv, -s1, K.dno + 0.3, PL, 7, SOKL2);
  }
  { const [A, B] = E_(14); osa(A, B, 2.6, {}); }                    // křídlo, západní líc
  { const [A, B] = E_(15); osa(A, B, L(A, B) / 2, { w: 0.85 }); }    // zkosený JZ roh

  // ===== 4) východ a sever (od diváka odvrácené, zjednodušeně) =====
  { const [A, B] = E_(6); osa(A, B, 2.1, { luneta: true }); }
  { const [A, B] = E_(8); osa(A, B, L(A, B) / 2, { luneta: true }); }
  { const [A, B] = E_(10); osa(A, B, 1.6, {}); osa(A, B, 3.9, {}); }
  { const [A, B] = E_(11); for (const u of [1.6, 3.6, 6.4, 8.2, 10.4]) osa(A, B, u, { w: 1.1 }); }

  // ===== 5) střecha: přečnívající valba, podhled, valby křídla a rizalitu, vikýře, komíny =====
  const PR = 0.95;
  K.valba(G, -5.75, 6.5, TJ, 8.72, E, V, BRID, { presah: PR, osa: 't' });
  K.rimsa(G, [[-5.75, TJ], [6.5, TJ], [6.5, 8.72], [-5.75, 8.72]], E - PR * V / 6.125 - 0.17, 0.16, PR - 0.05, PODHLED);
  K.valba(G, -7.64, -5.2, -7.97, -0.67, E, 0.9, BRID, { presah: PR, osa: 't' });
  K.valba(G, 6.4, 7.65, -2.18, 3.15, E, 0.47, BRID, { presah: PR, osa: 't' });
  K.jehlan(G, -6.95, -7.3, 1.45, 0.15, E - 0.6, E + 0.5, 4, ZINEK, { rot: Math.PI / 4 });   // zinková stříška nad zkoseným rohem
  const vik = (s, t, a, w = 1.4) => K.vikyr(G, s, t, a, w, 2.6, E + 0.35, 1.9, '#4f555d', BRID, { ram: RAM });
  for (const t of [-2.4, 1.4, 5.2]) vik(-4.3, t, Math.PI / 2);         // západ
  for (const s of [-1.4, 2.6]) vik(s, TJ + 1.35, Math.PI);             // jih
  for (const s of [-2.0, 3.0]) vik(s, 7.4, 0);                         // sever
  vik(5.1, 5.6, -Math.PI / 2, 1.2);                                    // východ
  for (const [s, t] of [[-1.2, 2.2], [1.6, -2.6], [2.4, 4.2]]) K.box(G.sub(s, t), -0.4, 0.4, -0.35, 0.35, E + 3.4, E + 5.4, '#bcae92', { top: '#55524e' });
}
