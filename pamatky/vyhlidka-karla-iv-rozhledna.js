// Vyhlídka Karla IV. (Franz-Josefs-Höhe), Karlovy Vary, 1876, novogotika. Modelář: modelar-d.
// Osmiboký otevřený altán na kamenném soklu se zkosenými stěnami: žulový parapet, na každé stěně lomený oblouk
// s pískovcovou kružbou (dva sloupky, kruh), vstup s pískovcovým ostěním a schodištěm od východu, korunní římsy
// a cimbuří z pískovcových zubů; uprostřed štíhlá osmiboká věžička s obloučkovou římsou a cimbuřím.
// Omítka cihlově červená. Laser nemá body (les), výšky z fotek 05, 07, 10 (poměry ke schodům a stěně).
// Bod z Wikidat byl ~25 m jižně od stavby v lese: poloha opravena na budovu 4371509b z dat (oids).
// Rámec G: s = východ, t = sever, počátek v ose altánu; kamera mapy od JZ vidí jižní a západní stěny.
export default function (M, K) {
  const D = K.dno;
  const CERV = '#bd5f48', CERV2 = '#9e4d3c', PISK = '#cdb88a', PISK2 = '#b8a275', ZULA = '#9a958c', SOKL = '#a59c8d';
  const VNITR = '#5c2f27', TMAVA = '#2d2a28';
  const dx = M.data.ram.x - M.ram.x, dy = M.data.ram.y - M.ram.y;
  const G = K.ramec(1324.4 - dx, 234.1 - dy, M.g, 0);
  const tz = (s, t) => K.vyskaF(G, s, t);
  const n = 8, rot = Math.PI / 8, af = 3.25, rc = af / Math.cos(Math.PI / 8);      // osmiboký altán, 6,5 m přes stěny
  const rr = (a) => a / Math.cos(Math.PI / 8);                                       // poloměr k rohu z poloviny šířky
  let zmax = -99; for (let i = 0; i < 8; i++) { const a = rot + i * Math.PI / 4; zmax = Math.max(zmax, tz(Math.cos(a) * rc, Math.sin(a) * rc)); }
  const zv = tz(af + 1, 0);
  const HF = Math.max(zv + 3.0, zmax + 1.6);                                         // podlaha altánu (horní stupeň schodů)
  const HG = HF + 0.95, HO = HG + 0.2, HA = HF + 2.9, HR = HF + 4.7, HP = HR + 0.6;   // parapet, sokl oblouků, oblouky, římsa, plochá střecha
  for (let s = -6; s <= 9; s += 2) for (let t = -6; t <= 6; t += 2) if (Math.hypot(s, t) < 5.5 || (s > 2 && Math.abs(t) < 2.5)) K.stromyPryc(G, s, t, 1.6);

  // ---------- kamenný sokl se zkosenými stěnami, pískovcový pás, žulový parapet ----------
  K.jehlan(G, 0, 0, rr(af + 0.55), rr(af + 0.08), D, HF - 0.1, n, SOKL, { buf: 'X', rot });
  for (let h = HF - 0.75; h > Math.min(zmax, zv) + 0.2; h -= 0.7) {                     // řádky lomového kamene
    const k = (HF - 0.1 - h) / (HF - 0.1 - D);
    K.jehlan(G, 0, 0, rr(af + 0.1 + 0.47 * k), rr(af + 0.1 + 0.47 * k), h - 0.04, h + 0.04, n, '#91897b', { buf: 'X', rot });
  }
  K.jehlan(G, 0, 0, rr(af + 0.2), rr(af + 0.2), HF - 0.15, HF + 0.08, n, PISK, { buf: 'X', rot, vicko: true });
  K.jehlan(G, 0, 0, rr(af + 0.03), rr(af + 0.03), HF + 0.08, HG, n, ZULA, { buf: 'X', rot });
  K.jehlan(G, 0, 0, rr(af + 0.14), rr(af + 0.14), HG, HO, n, PISK, { buf: 'X', rot, vicko: true });
  K.jehlan(G, 0, 0, rr(af), rr(af), HO, HP, n, CERV, { buf: 'X', rot });
  // korunní římsy a plochá střecha
  K.jehlan(G, 0, 0, rr(af + 0.08), rr(af + 0.08), HR - 0.55, HR - 0.4, n, PISK2, { buf: 'X', rot });
  K.jehlan(G, 0, 0, rr(af + 0.12), rr(af + 0.3), HR - 0.05, HR + 0.15, n, PISK, { buf: 'X', rot });
  K.jehlan(G, 0, 0, rr(af + 0.3), rr(af + 0.3), HR + 0.15, HP, n, CERV2, { buf: 'X', rot });
  K.jehlan(G, 0, 0, rr(af + 0.35), rr(af + 0.35), HP, HP + 0.12, n, PISK2, { buf: 'X', rot, vicko: '#8d8579' });
  // cimbuří: pískovcové zuby na rozích a uprostřed stěn
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, r = i % 2 ? rr(af) + 0.05 : af + 0.05, Q = G.sub(Math.cos(a) * r, Math.sin(a) * r, a);
    K.box(Q, -0.45, 0.25, -0.33, 0.33, HP + 0.1, HP + 0.75, PISK2, { top: PISK });
    K.box(Q, -0.4, 0.2, -0.3, 0.3, HP + 0.1, HP + 0.45, CERV2);
  }

  // ---------- stěny: lomené oblouky s kružbou, vstup od východu ----------
  for (let i = 0; i < n; i++) {
    const a = i * Math.PI / 4, Q = G.sub(Math.cos(a) * (af + 0.02), Math.sin(a) * (af + 0.02), a);
    const A = [0, -1.3], B = [0, 1.3];
    if (i === 0) {                                                                  // vstup (východ)
      K.okna(Q, A, B, { pocet: 1, sirka: 1.55, rady: [[HF + 0.08, HA]], oblouk: 'lom', sklo: VNITR, ram: PISK, ramS: 0.2, parapet: false, sviti: 0 });
      K.okna(Q, A, B, { pocet: 1, sirka: 0.7, rady: [[HF + 0.08, HF + 2.0]], oblouk: 'lom', sklo: TMAVA, ram: null, parapet: false, sviti: 0, od: 0.07 });
      continue;
    }
    K.okna(Q, A, B, { pocet: 1, sirka: 1.6, rady: [[HO, HA]], oblouk: 'lom', sklo: VNITR, ram: PISK, ramS: 0.17, parapet: false, sviti: 0 });
    for (const u of [-0.32, 0.32]) K.box(Q, 0.0, 0.12, u - 0.07, u + 0.07, HO, HA + 0.05, PISK, { top: PISK });   // sloupky kružby
    for (const u of [-0.55, 0.55]) K.box(Q, 0.0, 0.1, u - 0.06, u + 0.06, HO, HA - 0.1, PISK2);
    K.jehlan(Q.sub(0.09, 0, -Math.PI / 2), 0, 0, 0.3, 0.3, HA + 0.35, HA + 0.36, 8, PISK, { buf: 'X', vicko: false });
    {                                                                               // kruh v kružbě (svislý prstenec)
      const m = 10, rk = 0.27, hk = HA + 0.62;
      for (let k = 0; k < m; k++) {
        const b0 = k / m * Math.PI * 2, b1 = (k + 1) / m * Math.PI * 2;
        K.tram(Q, [0.1, Math.cos(b0) * rk, hk + Math.sin(b0) * rk], [0.1, Math.cos(b1) * rk, hk + Math.sin(b1) * rk], 0.09, 0.09, PISK);
      }
      K.tram(Q, [0.1, -0.32, HA + 0.05], [0.1, 0, hk - rk], 0.08, 0.08, PISK);
      K.tram(Q, [0.1, 0.32, HA + 0.05], [0.1, 0, hk - rk], 0.08, 0.08, PISK);
    }
  }
  // vnitřní podlaha a strop (oblouky jsou průhledy, ať altán působí otevřeně)
  K.jehlan(G, 0, 0, rr(af - 0.3), rr(af - 0.3), HF + 0.05, HF + 0.1, n, '#8a8174', { buf: 'X', rot, vicko: true });

  // ---------- schodiště od východu s pískovcovými zídkami ----------
  const E = G.sub(0, 0, Math.PI), L = Math.max(2.5, (HF - zv) * 1.65), s1 = -(af + 0.45), s0 = s1 - L;
  const nst = Math.max(6, Math.round((HF - zv) / 0.18));
  K.box(E, s1 - 0.1, -af + 0.2, -1.25, 1.25, D, HF + 0.05, ZULA);                      // podesta u vstupu
  K.schody(E, s0, s1 - 0.05, -1.25, 1.25, zv - 0.3, HF, nst, ZULA);
  for (const t of [-1.6, 1.6]) {
    K.box(E, s0 - 0.1, s0 + L * 0.5, t - 0.32, t + 0.32, D, zv + (HF - zv) * 0.45 + 0.6, PISK);
    K.box(E, s0 + L * 0.5, s1 + 0.1, t - 0.32, t + 0.32, D, HF + 0.95, PISK);
  }

  // ---------- osmiboká věžička uprostřed ----------
  const aT = 1.25, HT1 = HP + 5.3, HT2 = HT1 + 0.65, HT3 = HT2 + 0.55, HT4 = HT3 + 0.55;
  K.jehlan(G, 0, 0, rr(aT), rr(aT), HP, HT1, n, CERV, { buf: 'X', rot });
  K.jehlan(G, 0, 0, rr(aT + 0.05), rr(aT + 0.05), HT1 - 0.35, HT1 - 0.2, n, PISK2, { buf: 'X', rot });
  K.jehlan(G, 0, 0, rr(aT + 0.08), rr(aT + 0.38), HT1, HT2, n, PISK, { buf: 'X', rot });            // obloučková římsa
  K.jehlan(G, 0, 0, rr(aT + 0.38), rr(aT + 0.38), HT2, HT3, n, PISK, { buf: 'X', rot, vicko: '#8d8579' });
  for (let i = 0; i < 16; i++) {                                                                       // drobné konzolky pod římsou
    const a = i * Math.PI / 8, r = i % 2 ? rr(aT) + 0.02 : aT + 0.02, Q = G.sub(Math.cos(a) * r, Math.sin(a) * r, a);
    K.box(Q, 0, 0.2, -0.07, 0.07, HT1 - 0.15, HT1 + 0.3, PISK2);
  }
  for (let i = 0; i < 8; i++) {                                                                        // cimbuří věžičky
    const a = i * Math.PI / 4, Q = G.sub(Math.cos(a) * (aT + 0.25), Math.sin(a) * (aT + 0.25), a);
    K.box(Q, -0.12, 0.13, -0.3, 0.3, HT3, HT4, PISK);
  }
  for (let i = 0; i < n; i++) {                                                                        // lomená okénka a střílny
    const a = i * Math.PI / 4, Q = G.sub(Math.cos(a) * (aT + 0.02), Math.sin(a) * (aT + 0.02), a);
    if (i % 2 === 0) K.okna(Q, [0, -0.5], [0, 0.5], { pocet: 1, sirka: 0.42, rady: [[HT1 - 1.9, HT1 - 1.05]], oblouk: 'lom', sklo: TMAVA, ram: null, parapet: false, sviti: 0 });
    if (i % 2 === 1) K.okna(Q, [0, -0.5], [0, 0.5], { pocet: 1, sirka: 0.2, rady: [[HP + 1.4, HP + 2.0]], sklo: TMAVA, ram: null, parapet: false, sviti: 0 });
  }
}
