// Billa, Krokova 649, Karlovy Vary. Modelář: modelar-j.
// BEZ FOTKY – podle orta a laseru (na Commons žádná fotka této prodejny; nalezené fotky byly Billa v Sokolově).
// Přízemní prodejna pod velkou nízkou valbovou střechou ze šedé krytiny (ortofoto), hřeben podél delší osy ~6,6 m
// (laser), okap nízko ~2,6 m; střecha přesahuje na západní a severní straně o 3–4 m jako krytý ochoz na sloupech
// (laser i ortofoto mají střechu mimo půdorys z dat). Na severovýchodě křídlo s valbou (hřeben napříč ~5,9 m).
// Fasády střídmě: světlá omítka, tmavý sokl, prosklení pod přesahem. Žádné nápisy, loga ani reklamy.
// Rámec G: s podél delší osy (+s = východ, −s = západ), t napříč (+t = sever); souřadnice natvrdo v rámu z jsonu
// přes posun M.data.ram − M.ram.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const G = K.ramec(M.data.ram.x - OX, M.data.ram.y - OY, M.g, M.data.ram.a), D = K.dno;
  const ZED = '#dedad0', SOKL = '#6e706f', STRECHA = '#80868a', PODHLED = '#c9c5bb', SKLO = '#39444f', SLOUP = '#a3a6a6';
  const HZ = 2.9, OK = 2.6;

  // ---------- zdi (půdorys z dat) ----------
  const P = [[5.56, 8.58], [-24.92, 8.63], [-24.81, -15.94], [23.04, -15.97], [23.04, -6.73], [24.93, -6.75], [24.82, 15.97], [5.50, 15.97]];
  K.hranol(G, P, D, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, HZ, ZED, { vicko: PODHLED });

  // okna: prosklení pod přesahem (západ a sever), na ostatních stranách jen pár oken a vrata
  const ok = (A, B, o) => K.okna(G, A, B, { sklo: SKLO, ram: '#7a7e82', ramS: 0.1, parapet: false, sviti: 0.5, ...o });
  ok([-24.92, 8.63], [-24.81, -15.94], { rady: [[0.4, 2.6]], rozestup: 3.2, sirka: 2.8, okraj: 1.0 });   // západ
  ok([5.56, 8.58], [-24.92, 8.63], { rady: [[0.4, 2.6]], rozestup: 3.2, sirka: 2.8, okraj: 1.0 });       // sever
  ok([24.93, -6.75], [24.82, 15.97], { pocet: 3, sirka: 1.6, okraj: 4, rady: [[1.0, 2.4]], sviti: 0.2 });    // východ
  K.okna(G, [24.93, -6.75], [24.82, 15.97], { pozice: [11.4], pocet: 1, sirka: 3.0, rady: [[0, 3.0]], sklo: '#8e9396', ram: '#7a7e82', ramS: 0.12, parapet: false, sviti: 0 });
  ok([-24.81, -15.94], [23.04, -15.97], { rozestup: 9, sirka: 1.6, okraj: 4, rady: [[1.0, 2.4]], sviti: 0.2 }); // jih

  // ---------- střecha: valba přes celý obdélník střechy (podle ortofota a laseru) ----------
  const S0 = -29.3, S1 = 26.0, T0 = -17.0, T1 = 10.8;
  K.valba(G, S0, S1, T0, T1, OK, 6.6 - OK, STRECHA, { presah: 0, tasky: false });
  // severovýchodní křídlo: hřeben napříč (s ≈ 13,1), valba na severním konci
  K.sedlo(G, 2.2, 26.0, -2.0, 17.0, OK, 5.9 - OK, STRECHA, { osa: 't', valba: [0, true], presah: 0, stit: false, tasky: false });
  // podhled přesahu (vodorovně pod okapem, aby střecha nebyla zespodu prázdná)
  K.deska(G, [[S0, T0], [S1, T0], [S1, T1], [S0, T1]], OK - 0.05, PODHLED);
  // sloupy krytého ochozu na západě a severu
  for (let t = -13.5; t < 10; t += 6) K.box(G, S0 + 0.6, S0 + 0.9, t - 0.15, t + 0.15, D, OK, SLOUP);
  for (let s = -23; s < 2; s += 6) K.box(G, s - 0.15, s + 0.15, T1 - 0.9, T1 - 0.6, D, OK, SLOUP);
  // větrací hlavice na hřebeni (ortofoto)
  K.box(G, -3.2, -2.6, -1.3, -0.7, 6.3, 6.9, '#b9bcbd');
}
