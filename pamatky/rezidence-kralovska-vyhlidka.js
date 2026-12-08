// Rezidence Královská vyhlídka (Libušina 2127), Karlovy Vary – dva rovnoběžné bílé bytové domy na svahu, mezi nimi vnitřní dvůr
// se střešní zahradou nad garážemi a nízká prosklená spojovací stavba. Podle vlastních fotek Alexe (foto-13 a 14 ze dvora,
// foto-15 zdálky od JZ; vizualizace-12 jen pomocně), ortofota a laseru DMP 1G (mřížka po 1,5 m).
// Rámec F = rám z json: +s ≈ JJV (dolů ze svahu k ulici), +t ≈ VSV. Západní dům t −21..−6, východní dům t 6..21.
// Výšky píšu vůči mediánu terénu laseru (437,7 m n. m.) a převádím Z(h) = h + 437,7 − 392,6 (href mapy) − M.g.
// Terén klesá k severu (sever −9, ulice na jihu +3,5, dvůr +4). Laser vršků: západní dům ~21, východní dům sever ~20,
// střed ~24,5 (o patro vyšší), jih ~21; spojovací stavba ~7.
// Fasády: bílá omítka, okna s dřevěnými rámy, žluté lodžie se skleněným zábradlím, velké panely z dřevěných lamel na
// fasádách do dvora, nejvyšší podlaží obložené stříbrným plechem ustoupené pod nízkou plechovou valbou. Nápisy vynechány.
export default function (M, K) {
  const F = K.ramec(M.ram.x, M.ram.y, M.g, M.data.ram.a), D = K.dno;
  const Z = (h) => h + 437.7 - 392.6 - M.g;
  const BILA = '#e9e8e3', BILA2 = '#dcdbd6', PLECH = '#b9bdc1', PLECH2 = '#a7acb1', STRECHA = '#b3b8bd';
  const ZLUTA = '#d9a93e', DREVO = '#a8794a', DREVO2 = '#7f5a37', SKLO = '#3f4a56', RAM = '#a97c4e', ZABR = '#b3c9c8';
  const SOKL = '#9c9890';
  const PATRO = 3.0, F0 = 3.5 - 4 * PATRO;            // podlahy v laserových výškách: −8,5, −5,5 … (přízemí u ulice 3,5)
  const zem = (s, t) => K.vyskaF(F, s, t) + M.g - (437.7 - 392.6);   // terén v laserových výškách
  const edge = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return { A, B, L, d: [(B[0] - A[0]) / L, (B[1] - A[1]) / L], G: F.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0])) }; };
  const rady = (g, E) => { const r = []; for (let f = F0; f + 2.6 < E; f += PATRO) if (f >= g - 0.4) r.push([Z(f + 0.9), Z(f + 2.4)]); return r; };

  // fasáda A -> B (vnějšek vpravo): okna mezi lodžiemi a lamelami; lodzie = [u…] (střed, šířka 2,8), lamely = [[u0, u1]…]
  const fasada = (A, B, E, o = {}) => {
    const e = edge(A, B), um = e.L / 2, n = [e.d[1], -e.d[0]];
    const g = o.zem ?? zem(A[0] + e.d[0] * um + n[0] * 2, A[1] + e.d[1] * um + n[1] * 2);
    const R = rady(g, E), lod = o.lodzie || [], lam = o.lamely || [];
    const volno = (u) => !lod.some((c) => Math.abs(u - c) < 2.2) && !lam.some(([a, b]) => u > a - 1.0 && u < b + 1.0);
    const poz = []; for (let u = o.okraj ?? 1.6; u < e.L - 1.0; u += o.rozestup ?? 2.6) if (volno(u)) poz.push(u);
    if (poz.length && R.length) K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.1, rady: R, sklo: SKLO, ram: RAM, ramS: 0.08, parapet: false });
    for (const c of lod) for (const [z0, z1] of R) {
      const f = z0 - 0.9;
      K.box(e.G, c - 1.4, c + 1.4, -0.04, 0, f + 0.05, f + 2.85, ZLUTA);
      K.okna(F, A, B, { pozice: [c - 0.5], pocet: 1, sirka: 1.0, rady: [[f + 0.1, f + 2.4]], sklo: SKLO, ram: RAM, ramS: 0.06, parapet: false, od: 0.06 });
      K.box(e.G, c - 1.45, c + 1.45, -0.45, 0, f - 0.12, f + 0.05, BILA2);
      K.box(e.G, c - 1.4, c + 1.4, -0.45, -0.38, f + 0.05, f + 1.05, ZABR);
    }
    for (const [a, b] of lam) {
      const z0 = R.length ? R[0][0] - 0.9 : Z(g), z1 = Z(E) - 0.4;
      K.box(e.G, a, b, -0.3, 0, z0, z1, DREVO);
      const P0 = [A[0] + e.d[0] * a, A[1] + e.d[1] * a], P1 = [A[0] + e.d[0] * b, A[1] + e.d[1] * b];
      K.pasy(F, P0, P1, z0, z1, 0.42, DREVO2, { od: 0.32 });
    }
    return e;
  };
  // ustoupené nejvyšší podlaží z plechu + nízká plechová valba nad obdélníkem
  const vrsek = (s0, s1, t0, t1, E, hv) => {
    const k = 0.6, P = [[s0 + k, t0 + k], [s1 - k, t0 + k], [s1 - k, t1 - k], [s0 + k, t1 - k]];
    K.hranol(F, P, Z(E), Z(E) + 2.8, PLECH, { vicko: false });
    K.pasy(F, P[0], P[1], Z(E), Z(E) + 2.8, 10, PLECH2);
    for (let i = 0; i < 4; i++) {
      const A = P[i], B = P[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const n = Math.max(1, Math.floor((L - 1.5) / 2.8));
      K.okna(F, A, B, { pocet: n, sirka: 1.2, okraj: 1.2, rady: [[Z(E) + 0.5, Z(E) + 2.3]], sklo: SKLO, ram: PLECH2, ramS: 0.08, parapet: false });
    }
    K.box(F, s0, s1, t0, t1, Z(E) - 0.05, Z(E) + 0.12, BILA2);                                   // terasa / římsa
    K.valba(F, s0 + k, s1 - k, t0 + k, t1 - k, Z(E) + 2.8, hv, STRECHA, { presah: 0.35, tasky: false });
  };

  // ================= západní dům =================
  const EW = 17.0;
  const PW = [[-21.4, -19.0], [-19.4, -20.6], [18.6, -21.0], [18.8, -16.7], [20.6, -16.8], [21.0, -7.7], [5.8, -7.1], [1.7, -6.5], [-4.9, -6.3], [-20.7, -5.7]];
  K.hranol(F, PW, D, Z(EW), BILA, { vicko: false });
  K.hranol(F, PW, D, Z(-7.5), SOKL, { vicko: false });
  // polygon proti směru hodin: hrany A -> B mají vnějšek vpravo
  fasada([-19.4, -20.6], [18.6, -21.0], EW, { lodzie: [34.0, 16.0] });              // západní fasáda (k divákovi)
  fasada([18.6, -21.0], [18.8, -16.7], EW, { okraj: 1.0 });                           // jižní čelo (k ulici)
  fasada([18.8, -16.7], [20.6, -16.8], EW, { okraj: 0.9 });
  fasada([20.6, -16.8], [21.0, -7.7], EW, { lodzie: [4.6] });
  fasada([21.0, -7.7], [5.8, -7.1], EW, { lamely: [[3.0, 7.0]], lodzie: [11.5] });      // fasády do dvora: lamely a lodžie
  fasada([1.7, -6.5], [-4.9, -6.3], EW, {});
  fasada([-4.9, -6.3], [-20.7, -5.7], EW, { lamely: [[9.0, 13.0]], lodzie: [4.0] });
  fasada([-20.7, -5.7], [-21.4, -19.0], EW, {});                                     // severní čelo
  K.deska(F, PW, Z(EW), BILA2, { buf: 'R' });
  vrsek(-20.6, -1.0, -20.3, -6.2, EW, 1.6);
  vrsek(-1.0, 18.4, -20.6, -7.0, EW, 1.6);

  // ================= východní dům =================
  const PE = [[-23.6, 19.2], [-23.1, 5.8], [-13.7, 6.1], [-13.7, 4.5], [-6.8, 4.8], [-6.8, 6.5], [1.8, 6.9], [6.0, 7.1], [23.6, 7.7], [23.3, 16.2], [21.5, 16.1], [21.3, 21.0], [-16.9, 19.5], [-16.9, 21.0], [-21.9, 20.8], [-21.8, 19.3]];
  const EN = 15.5, ES = 16.5, EM = 18.5;
  // stěny po úsecích výšky (sever / střed / jih): hranol do nižší okapové výšky, střed dozděn
  K.hranol(F, PE, D, Z(EN), BILA, { vicko: false });
  K.hranol(F, PE, D, Z(-7.5), SOKL, { vicko: false });
  K.box(F, -6.5, 8.5, 6.9, 20.2, Z(EN), Z(EM), BILA, { top: BILA2 });
  K.box(F, 8.5, 23.4, 7.6, 16.1, Z(EN), Z(ES), BILA, { top: BILA2 });
  K.box(F, 8.5, 21.3, 16.1, 20.9, Z(EN), Z(ES), BILA, { top: BILA2 });
  K.deska(F, PE, Z(EN), BILA2, { buf: 'R' });
  // hrany proti směru hodin (vnějšek vpravo)
  fasada([-23.6, 19.2], [-23.1, 5.8], EN, { rozestup: 3.0 });                         // severní čelo
  fasada([-23.1, 5.8], [-13.7, 6.1], EN, { lamely: [[3.0, 6.6]] });                   // do dvora
  fasada([-13.7, 4.5], [-6.8, 4.8], EN, { lodzie: [3.4] });
  fasada([-6.8, 6.5], [1.8, 6.9], EM, { lamely: [[1.5, 5.5]] });
  fasada([6.0, 7.1], [23.6, 7.7], ES, { lodzie: [5.0], lamely: [[9.5, 13.5]] });
  fasada([23.6, 7.7], [23.3, 16.2], ES, { lodzie: [2.6, 6.0] });                      // jižní čela k ulici
  fasada([23.3, 16.2], [21.5, 16.1], ES, { okraj: 0.9 });
  fasada([21.5, 16.1], [21.3, 21.0], ES, { lodzie: [2.5] });
  fasada([21.3, 21.0], [8.5, 20.5], ES, { rozestup: 3.0 });                           // východní (odvrácená)
  fasada([8.5, 20.5], [-6.5, 19.9], EM, { rozestup: 3.0 });
  fasada([-6.5, 19.9], [-16.9, 19.5], EN, { rozestup: 3.0 });
  vrsek(-23.0, -6.5, 6.4, 20.4, EN, 1.6);
  vrsek(-6.5, 8.5, 6.9, 20.2, EM, 2.4);
  vrsek(8.5, 23.0, 7.6, 20.6, ES, 1.8);

  // ================= spojovací stavba ve dvoře (nízká, prosklená, se střešní zahradou) =================
  const PL = [[1.7, -6.5], [5.8, -7.1], [6.1, -2.5], [10.7, -2.6], [10.8, 2.5], [6.2, 2.6], [6.0, 7.1], [1.8, 6.9], [2.0, 2.6], [0.0, 2.6], [0.0, -2.6], [1.9, -2.6]];
  K.hranol(F, PL, D, Z(7.2), BILA, { vicko: '#8f9a7e' });
  for (const e of K.hrany(F, PL)) if (e.L > 1.5) K.okna(F, e.A, e.B, { pocet: 1, sirka: e.L - 0.6, rady: [[Z(4.4), Z(6.6)]], sklo: '#4b5a66', ram: BILA2, ramS: 0.08, parapet: false, sviti: 0.5 });
  K.rimsa(F, PL, Z(7.2) - 0.2, 0.3, 0.05, BILA2);
  // zábradlí střešní zahrady a mříže
  K.box(F, 0.2, 10.6, -2.4, -2.3, Z(7.2), Z(7.2) + 1.0, PLECH2);
  K.box(F, 0.2, 10.6, 2.3, 2.4, Z(7.2), Z(7.2) + 1.0, PLECH2);
}
