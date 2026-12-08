// PENNY, Stará Kysibelská 642, Karlovy Vary. Modelář: modelar-j.
// BEZ FOTKY – podle orta a laseru (na Commons žádná fotka této prodejny; jediná nalezená byla Penny v Nejdku).
// Přízemní prodejna se sedlovou střechou z hnědočervené krytiny (ortofoto), hřeben podél delší osy ~8 m (laser),
// okap ~4,3 m, dva příčné křídla se štíty: na západním konci k parkovišti (jih, hřeben ~6,4 m) a na východním konci
// k zásobování (sever, hřeben ~7,4 m). Fasády střídmě: světlá omítka, tmavý sokl, prosklený vstup ve štítu
// k parkovišti. Žádné nápisy, loga ani reklamy.
// Rámec G: s podél delší osy (+s = západ), t napříč (+t = jih k parkovišti); souřadnice natvrdo v rámu z jsonu
// přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.ramec(M.data.ram.x - OX, M.data.ram.y - OY, M.g, M.data.ram.a), D = K.dno;
  const ZED = '#e2dccd', SOKL = '#6f706e', STRECHA = '#8e4e3b', SKLO = '#3a4550', RAM = '#7c8084';
  const OK = 4.3, S0 = -26.0, S1 = 26.0, T0 = -9.6, T1 = 13.6, TR = 2.0;

  // ---------- hmota ----------
  const box = (s0, s1, t0, t1, h) => {
    K.box(G, s0, s1, t0, t1, D, 0.7, SOKL);
    K.box(G, s0, s1, t0, t1, 0.7, h, ZED);
  };
  box(S0, S1, T0, T1, OK);
  box(-26.0, -10.2, -12.6, T0 + 0.1, OK);                // východní křídlo přesahuje k severu (zásobování)

  // ---------- střechy ----------
  K.sedlo(G, S0, S1, T0, T1, OK, 8.0 - OK, STRECHA, { presah: 0.5, stit: ZED, tasky: false });
  K.sedlo(G, -26.0, -10.2, -12.6, TR, OK, 7.4 - OK, STRECHA, { osa: 't', presah: 0.5, stit: ZED, tasky: false });
  K.sedlo(G, 15.2, 26.8, TR, T1 + 0.4, OK, 6.4 - OK, STRECHA, { osa: 't', presah: 0.5, stit: ZED, tasky: false });

  // ---------- vstup: prosklení ve štítu západního křídla k parkovišti ----------
  const A = [26.8, T1 + 0.4], B = [15.2, T1 + 0.4];
  K.box(G, 15.2, 26.8, T1, T1 + 0.4, D, OK, ZED);
  K.okna(G, A, B, { pocet: 3, sirka: 3.0, okraj: 1.3, rady: [[0.3, 3.5]], sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, sviti: 0.6 });
  K.okna(G, A, B, { pocet: 1, sirka: 4.0, rady: [[OK + 0.2, OK + 1.4]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, sviti: 0.4 });
  // výkladce na jižní straně a na západním konci
  K.okna(G, [15.2, T1], [S0, T1], { rady: [[0.9, 3.4]], rozestup: 6, sirka: 3.2, okraj: 3, sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, sviti: 0.4, vynech: [1, 3, 5] });
  K.okna(G, [S1, T0], [S1, T1], { pocet: 2, sirka: 2.6, okraj: 4, rady: [[0.9, 3.2]], sklo: SKLO, ram: RAM, ramS: 0.1, parapet: false, sviti: 0.3 });
  // vrata zásobování na severu
  K.okna(G, [-26.0, -12.6], [-10.2, -12.6], { pocet: 2, sirka: 3.0, okraj: 3, rady: [[0, 3.4]], sklo: '#8f9497', ram: RAM, ramS: 0.12, parapet: false, sviti: 0 });
}
