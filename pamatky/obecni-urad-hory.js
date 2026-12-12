// Obecní úřad Hory (Hory 47). Modelář: modelar-27a.
// Dvoupodlažní dům s valbovou střechou z červenohnědých tašek a západním křídlem (valba na západě), přízemí světle žluté,
// patro okrové s oprýskanou omítkou, kordonová a hlavní římsa, šedý sokl (terén klesá k severu), bílá okna.
// Jižní průčelí: 3 osy v patře, vstup s plechovou stříškou; východní bok k parkovišti se 7 osami (dvě okna v patře
// zaslepená), na východní straně střechy dva velké vikýře obložené tmavými šablonami.
// Podle fotky z Commons 01 (jih a východ, červen 2026), ortofota (vikýře, křídlo) a laseru (max 12,7 m, medián 10,5 m).
// Nápis OBECNÍ ÚŘAD, znaky a cedule vynechány. Rámec K.F: s k jihu (+s = jižní průčelí), t k východu (+t = bok u parkoviště).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const PRIZ = '#e3d69c', PATRO = '#d4c79f', SKVRNA = '#bfb48c', RIMSA = '#e6dfc6', SOKL = '#8f9296';
  const STR = '#8e3f32', VIK = '#5b423d', RAM = '#ebe8e1', SKLO = '#36404b';
  const EH = 7.4, HK = 3.75, VR = 5.2;                       // okap, kordonová římsa, výška valby (hřeben ~12,6 m)
  const N0 = -9.28, N1 = 9.27, T0 = -2.2, T1 = 9.18;          // hlavní blok
  const W0 = -9.15, WS0 = -4.22, WS1 = 4.37;                  // západní křídlo (t W0..T0, s WS0..WS1)
  const P = K.pudorys(0, F, 0.15);

  for (let s = N0; s <= N1; s += 3) for (let t = W0; t <= T1; t += 3) K.stromyPryc(F, s, t, 2.2);

  // ---------- hmota ----------
  K.hranol(F, P, D, 0.5, SOKL, { vicko: false });
  K.hranol(F, P, 0.5, HK, PRIZ, { vicko: false });
  K.hranol(F, P, HK, EH, PATRO, { vicko: false });
  K.rimsa(F, P, HK - 0.05, 0.22, 0.1, RIMSA);
  K.rimsa(F, P, EH - 0.45, 0.45, 0.3, RIMSA);

  // ---------- okna: zvlášť jih a východ podle fotky, ostatní strany v rytmu ----------
  const okna = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, rady, sirka: o.w ?? 1.0, sklo: o.sklo ?? SKLO, ram: o.ram === undefined ? RAM : o.ram, ramS: 0.1, pricle: o.ram === null ? null : RAM, parapet: true, sviti: 0.3, od: 0.05 });
  const RP = [[1.1, 2.75]], RH = [[4.5, 6.3]];
  for (const e of K.hrany(F, P)) {
    const jih = Math.abs(e.A[0] - N1) < 0.3 && Math.abs(e.B[0] - N1) < 0.3, vychod = Math.abs(e.A[1] - T1) < 0.3 && Math.abs(e.B[1] - T1) < 0.3;
    if (jih) {
      okna(e.A, e.B, [1.45, 3.4, 5.8], RP); okna(e.A, e.B, [1.45, 3.4], RH); okna(e.A, e.B, [8.6], [[4.4, 6.4]], { w: 1.2 });
      K.dvere(F, e.A, e.B, 8.6, 1.1, 2.6, { barva: '#e9e7e2', ram: '#cfc9b4', ramS: 0.12, h0: 0.5 });
      // plechová stříška nad vstupem
      const G = F.sub(N1, 8.6, 0); K.quad('X', G, [0, -2.0, 3.25], [0, 2.2, 3.25], [1.6, 2.2, 2.95], [1.6, -2.0, 2.95], '#6c7378');
      K.box(G, 1.55, 1.65, -2.0, 2.2, 2.85, 2.97, '#5a6066');
      K.box(G, 0.0, 2.6, -1.6, 2.2, K.vyskaF(G, 1.3, 0) - 0.3, Math.max(0.35, K.vyskaF(G, 1.3, 0) + 0.12), '#a4a29c');   // podesta
    } else if (vychod) {
      const poz = [2.2, 4.6, 7.0, 9.4, 11.7, 14.0, 16.3];
      okna(e.A, e.B, poz, RP, { w: 0.95 });
      okna(e.A, e.B, poz.slice(2), RH, { w: 0.95 });
      K.okna(F, e.A, e.B, { pozice: poz.slice(0, 2), pocet: 2, rady: [[4.5, 6.3]], sirka: 1.0, sklo: K.sv(PATRO, 0.93), ram: null, parapet: true, od: 0.02, sviti: 0 });
    } else if (e.L > 3) {
      const n = Math.max(1, Math.round((e.L - 1.6) / 2.6)), poz = Array.from({ length: n }, (_, i) => (e.L / n) * (i + 0.5));
      okna(e.A, e.B, poz, RP); okna(e.A, e.B, poz, RH);
    }
    // oprýskaná omítka v patře: pár tmavších skvrn
    for (let i = 0; i < Math.floor(e.L / 4); i++) {
      const u = 0.8 + K.hash(e.A[0] + i, e.A[1]) * (e.L - 2.4), h = 4.0 + K.hash(i, e.B[0]) * 2.0, w = 0.6 + K.hash(e.B[1], i) * 1.0;
      K.profil(F, e.A, e.B, [[u, h], [u + w, h + 0.1], [u + w * 0.8, h + 0.7], [u + 0.1, h + 0.55]], 0.01, SKVRNA, { od: 0.0 });
    }
  }

  // ---------- střechy ----------
  K.valba(F, N0, N1, T0, T1, EH, VR, STR, { presah: 0.4 });
  K.sedlo(F, WS0, WS1, W0, T0 + 3.0, EH, 3.9, STR, { osa: 't', valba: [4.3, 0], presah: 0.4, stit: false });
  // vikýře na východní straně střechy (tmavé šablony), sedlové stříšky
  for (const s of [-5.1, 2.6]) K.vikyr(F, s, 8.2, 0, 3.2, 3.6, EH + 0.4, 2.5, VIK, STR, { ram: RAM });
  // střešní okna na jižní valbě
  for (const t of [1.2, 5.8]) { const G = F.sub(N1 - 2.1, t, 0); K.quad('X', G, [-0.45, -0.4, EH + 2.4], [0.45, -0.4, EH + 1.58], [0.45, 0.4, EH + 1.58], [-0.45, 0.4, EH + 2.4], '#3b4450'); }
  // komín
  K.box(F, -1.2, -0.4, 3.0, 3.8, EH + 3.0, EH + VR + 0.9, '#8d4b3a', { top: '#4a3a33' });
}
