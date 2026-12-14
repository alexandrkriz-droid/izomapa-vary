// Obecní úřad Kolová (Kolová 16, s poštou), celý blok budovy z dat. Modelář: modelar-b.
// Žlutě omítnutý dlouhý dům podél silnice ve třech částech: jihozápadní křídlo (vysoké přízemí, okap ~5,3 m, velká sedlová
// střecha se štítem na JZ), uprostřed vyšší blok s křížovou střechou (štít k parkovišti, k silnici obloukový štít
// s okny podkroví), severovýchodní křídlo o dvou podlažích; podél strany k parkovišti nízké podloubí s pultovou stříškou
// na sloupcích. Kamenný sokl, bílá okna, tašky červenohnědé se světlejšími záplatami.
// Podle fotek z Commons 01 (strana k parkovišti) a 02 (uliční průčelí od JZ), ortofota a laseru DMP 1G (mřížka 2 m:
// JZ hřeben 10,3, střed 11,9, SV hřeben 10,5, podloubí ~4 m). Cedule, znaky, vlajky a poštovní stojan vynechány.
// Rámec K.F: s podél ulice (+s = SV), t napříč (+t = SZ k parkovišti, −t = ulice).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#e3c47c', ZED2 = '#d9b86e', SOKL = '#8b8781', STR = '#94473a', STR2 = '#8a4f43', ZAPLATA = '#a84b3d';
  const RAM = '#f1efe9', SKLO = '#3a4550', SKLO2 = '#2e3640';

  // ---------- části (obdélníky v s, t) ----------
  const A = { s0: -21.0, s1: -3.8, t0: -6.8, t1: 7.6, h: 5.3, v: 5.0 };    // JZ křídlo
  const B = { s0: -3.8, s1: 7.8, t0: -7.7, t1: 4.8, h: 6.5, v: 5.4 };      // střední vyšší blok
  const C = { s0: 7.8, s1: 20.8, t0: -7.2, t1: 5.4, h: 6.3, v: 4.2 };      // SV křídlo
  const obd = (q) => [[q.s0, q.t0], [q.s1, q.t0], [q.s1, q.t1], [q.s0, q.t1]];
  for (const q of [A, B, C]) {
    const P = obd(q);
    K.hranol(F, P, D, 0.8, SOKL, { vicko: false });
    K.hranol(F, P, 0.8, q.h, ZED, { vicko: false });
    K.rimsa(F, P, 0.75, 0.08, 0.06, K.sv(SOKL, 1.1));
  }

  // ---------- okna ----------
  const okna = (Aa, Bb, poz, rady, o = {}) => K.okna(F, Aa, Bb, { pozice: poz, pocet: poz.length, rady, sirka: o.w ?? 1.15, sklo: o.sklo ?? SKLO, ram: RAM, ramS: 0.08, pricle: o.pricle === false ? null : RAM, parapet: true, sviti: 0.3, od: 0.04 });
  const RP = [[1.4, 2.9]], R1 = [[3.9, 5.3]];
  // JZ křídlo – uliční strana: jen přízemí (podle fotky 02), dveře u středního bloku
  { const a = [A.s0, A.t0], b = [A.s1, A.t0], L = A.s1 - A.s0;
    okna(a, b, [1.8, 5.2, 8.6, 12.0], RP);
    K.dvere(F, a, b, L - 2.3, 1.0, 2.3, { barva: '#ece9e2', ram: ZED2, ramS: 0.12, h0: 0.8 });
    K.box(F.sub(A.s0 + L - 2.3, A.t0, 0), -0.7, 0.7, -0.9, 0, K.vyskaF(F, A.s0 + L - 2.3, A.t0 - 0.5) - 0.3, 0.8, '#a29f98'); }
  // JZ štít (vidět z mapy): okna přízemí, patra a podkroví – odhad ve stylu uličního průčelí
  { const a = [A.s0, A.t1], b = [A.s0, A.t0];
    okna(a, b, [3.2, 7.2, 11.2], RP);
    okna(a, b, [4.2, 10.2], [[3.6, 4.9]], { w: 1.0 });
    okna(a, b, [7.2], [[6.6, 7.8]], { w: 0.8 }); }
  // JZ křídlo – strana k parkovišti
  okna([A.s1, A.t1], [A.s0, A.t1], [2.5, 9.0, 13.5], RP);
  // střední blok – ulice: 4 osy, přízemí, patro, podkroví v obloukovém štítu
  { const a = [B.s0, B.t0], b = [B.s1, B.t0], poz = [2.6, 4.9, 7.0, 9.1];
    okna(a, b, poz, RP); okna(a, b, poz, R1); okna(a, b, poz.slice(0, 4), [[7.2, 8.6]], { w: 0.9 }); }
  // střední blok – parkoviště: štít s okny (fotka 01)
  { const a = [B.s1, B.t1], b = [B.s0, B.t1], L = B.s1 - B.s0;
    okna(a, b, [L / 2 - 1.6, L / 2 + 1.6], R1, { w: 1.0 });
    okna(a, b, [L / 2 - 1.1, L / 2 + 1.1], [[7.1, 8.3]], { w: 0.85 });
    okna(a, b, [L / 2], [[9.7, 10.3]], { w: 0.6, pricle: false }); }
  // SV křídlo – ulice: 2 podlaží, přízemí s mřížemi
  { const a = [C.s0, C.t0], b = [C.s1, C.t0], poz = [1.6, 4.0, 6.4, 8.8, 11.2];
    okna(a, b, poz, RP, { w: 0.9, sklo: SKLO2 }); okna(a, b, poz, R1, { w: 0.9 });
  }
  // SV štít a strana k parkovišti
  { const a = [C.s1, C.t0], b = [C.s1, C.t1]; okna(a, b, [3.0, 6.3, 9.6], RP); okna(a, b, [3.0, 6.3, 9.6], R1); }
  { const a = [C.s1, C.t1], b = [C.s0, C.t1]; okna(a, b, [2.5, 5.5, 9.0], R1, { w: 1.0 }); }

  // ---------- střechy ----------
  K.sedlo(F, A.s0, A.s1 + 0.4, A.t0, A.t1, A.h, A.v, STR, { presah: 0.45, stit: ZED });
  K.sedlo(F, C.s0 - 0.4, C.s1, C.t0, C.t1, C.h, C.v, STR2, { presah: 0.45, stit: ZED, valba: [0, 2.2] });
  // střední blok: křížová střecha – sedlo napříč (štíty k parkovišti a k ulici) + valba podél
  K.sedlo(F, B.s0, B.s1, B.t0, B.t1, B.h, B.v, STR, { osa: 't', presah: 0.45, stit: false });
  K.valba(F, B.s0 + 0.2, B.s1 - 0.2, B.t0 + 1.4, B.t1 - 1.4, B.h, B.v, STR, { presah: 0.3 });
  // štít k parkovišti (trojúhelník) a obloukový štít k ulici
  K.stit(F, [B.s1, B.t1], [B.s0, B.t1], B.h, B.v - 0.1, ZED, 'troj', { tl: 0.4, od: -0.4, rimsa: false });
  { const L = B.s1 - B.s0 - 1.2, a = [B.s0 + 0.6, B.t0], b = [B.s1 - 0.6, B.t0], p = [[0, B.h - 0.2]];
    p.push([0, B.h + 2.6]);
    for (let i = 1; i < 12; i++) { const f = i / 12, ang = Math.PI * (1 - f); p.push([L / 2 + Math.cos(ang) * L / 2, B.h + 2.6 + Math.sin(ang) * 2.6]); }
    p.push([L, B.h + 2.6], [L, B.h - 0.2]);
    K.profil(F, a, b, p, 0.45, ZED, { od: -0.45 });
    K.lem(F, a, b, p.slice(1, -1), '#9aa0a5', 0.12, 0.7, -0.5); }     // plechové oplechování koruny
  // záplaty světlejších tašek (fotka 01, ortofoto)
  const zaplata = (G, s0, s1, t0, t1, h) => K.quad('X', G, [s0, t0, h], [s1, t0, h], [s1, t1, h], [s0, t1, h], ZAPLATA);
  { const k = A.v / ((A.t1 - A.t0) / 2), tm = (A.t0 + A.t1) / 2, hh = (t) => A.h + (((A.t1 - A.t0) / 2) - Math.abs(t - tm)) * k + 0.06;
    for (const [s0, s1, t] of [[-19.5, -16.8, 4.2], [-11.0, -8.0, 5.0], [-14.5, -12.5, -3.5]]) {
      const G = F, dt = 0.9; K.quad('X', G, [s0, t - dt, hh(t - dt)], [s1, t - dt, hh(t - dt)], [s1, t + dt, hh(t + dt)], [s0, t + dt, hh(t + dt)], ZAPLATA); } }
  { const k = C.v / ((C.t1 - C.t0) / 2), tm = (C.t0 + C.t1) / 2, hh = (t) => C.h + (((C.t1 - C.t0) / 2) - Math.abs(t - tm)) * k + 0.06;
    for (const [s0, s1, t] of [[9.5, 13.5, 3.0], [14.0, 16.5, -4.0]]) {
      const dt = 1.0; K.quad('X', F, [s0, t - dt, hh(t - dt)], [s1, t - dt, hh(t - dt)], [s1, t + dt, hh(t + dt)], [s0, t + dt, hh(t + dt)], ZAPLATA); } }
  // komíny
  K.box(F, -9.6, -9.0, 1.2, 1.8, 8.5, 11.0, '#a2533f', { top: '#3f3532' });
  K.box(F, 13.0, 13.6, -2.0, -1.4, 8.6, 11.2, '#a2533f', { top: '#3f3532' });

  // ---------- podloubí s pultovou stříškou podél strany k parkovišti ----------
  { const t1 = 7.6, h1 = 3.5;
    const kus = (s0, s1, t0, col) => {
      const h0 = 4.1;
      K.quad('R', F, [s0, t0, h0], [s0, t1 + 0.3, h1], [s1, t1 + 0.3, h1], [s1, t0, h0], col);
      K.box(F, s0, s1, t1 + 0.2, t1 + 0.38, h1 - 0.35, h1 + 0.02, '#7a3a2f');            // čelo stříšky
      for (let s = s0 + 0.3; s < s1 - 0.1; s += 3.6) K.box(F, s, s + 0.45, t1 - 0.25, t1 + 0.2, D, h1 - 0.3, ZED2);   // sloupky
    };
    kus(B.s0, B.s1, B.t1, '#a9553f');
    kus(C.s0, 12.2, C.t1, '#a9553f');
    kus(12.2, 16.0, C.t1, '#9aa0a4');
    kus(16.0, 20.2, C.t1, '#a9553f');
    K.box(F, -2.9, -0.6, B.t1, t1 - 0.3, 0.0, 3.0, '#3b3a36'); }                     // vrata průjezdu (fotka 01)
}
