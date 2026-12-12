// Pošta a obecní úřad Jenišov (Jenišov 88). Modelář: modelar-27b.
// Podle fotky z Commons 01 (obecní úřad, dvoupodlažní fasáda s okrovým kordonem a nárožními lizénami, kamenný obklad soklu,
// mříže v přízemí), ortofota ČÚZK (valbová šedá střecha hlavního křídla s hřebenem podél ulice, západní křídlo, nízké přístavky
// na severu) a laseru DMP 1G (hřeben hlavního křídla 12,5 m, západního 11,4 m). Bez nápisů a znaků obce.
// Rámec K.F: s podél delší strany (−s = VSV k silnici, +s = ZJZ), t napříč (+t = JJV k boční uličce).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#d3cab4', OKR = '#c4a463', SOKL = '#a39885', STR = '#55595e', SKLO = '#3d4652', RAM = '#ece7da', PLOCHA = '#85847e';
  const E = 7.8, EW = 7.5;

  // nízké přístavky: celý půdorys z dat jako přízemní hmota s plochou střechou (hlavní a západní křídlo ji překryjí)
  const P = K.pudorys(0, F);
  K.hranol(F, P, D, 0.7, SOKL, { vicko: false });
  K.hranol(F, P, 0.7, 3.4, ZED, { vicko: PLOCHA });

  const blok = (s0, s1, t0, t1, e) => {
    const R = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, R, D, 0.8, SOKL, { vicko: false });
    K.hranol(F, R, 0.8, e, ZED, { vicko: false });
    K.rimsa(F, R, 3.9, 0.3, 0.05, OKR);
    K.rimsa(F, R, e - 0.35, 0.35, 0.18, OKR);
    return R;
  };
  const okna = (A, B, poz) => {
    K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.1, rady: [[1.4, 3.0]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: true, pricle: '#5b5f63', sviti: 0.2, od: 0.04 });
    K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: 1.0, rady: [[4.9, 6.6]], sklo: SKLO, ram: RAM, ramS: 0.08, parapet: true, pricle: RAM, sviti: 0.3, od: 0.04 });
  };
  const rada = (u0, u1, n) => Array.from({ length: n }, (_, i) => u0 + (u1 - u0) * (n > 1 ? i / (n - 1) : 0.5));
  const lizeny = (A, B, e) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); K.pilastry(F, A, B, [0.35, L - 0.35], 0.7, 0.08, 0.8, e - 0.35, OKR); };

  // hlavní křídlo u silnice (hřeben podél t)
  const H0 = -13.1, H1 = -1.5, T0 = -9.2, T1 = 9.2;
  blok(H0, H1, T0, T1, E);
  okna([H0, T1], [H0, T0], rada(2.2, 16.2, 6));                     // průčelí k silnici (VSV), 6 os jako na fotce
  lizeny([H0, T1], [H0, T0], E);
  okna([H1, T1], [H0, T1], rada(2.0, 9.6, 3));                       // jižní čelo
  lizeny([H1, T1], [H0, T1], E);
  okna([H0, T0], [H1, T0], rada(2.0, 9.6, 3));                       // severní čelo
  okna([H1, T0], [H1, T1], rada(1.8, 8.6, 3));                       // západní strana nad přístavky
  K.valba(F, H0, H1, T0, T1, E, 4.7, STR, { osa: 't', presah: 0.5 });

  // západní křídlo (hřeben podél s, valba na západě)
  const W0 = H1, W1 = 13.1, U0 = 1.4, U1 = 9.2;
  blok(W0, W1, U0, U1, EW);
  okna([W1, U1], [W0, U1], rada(1.6, 13.0, 5));                      // jižní strana k uličce
  lizeny([W1, U1], [W0, U1], EW);                                    // západní čelo přiléhá k sousedovi (bez oken)
  okna([W0, U0], [W1, U0], rada(2.5, 13.0, 4));                      // sever (nad přístavky)
  K.sedlo(F, W0, W1, U0, U1, EW, 3.9, STR, { valba: [0, true], presah: 0.5, stit: ZED });

  // vchod do pošty z boční uličky (bod Wikidat): dveře a stříška
  K.dvere(F, [W1, U1], [W0, U1], 12.3, 1.6, 2.5, { barva: '#5c4b3a', ram: OKR, ramS: 0.15 });
  K.box(F, -0.4, 2.4, U1, U1 + 1.2, 2.9, 3.05, '#6b6f73', { top: '#7b7f83' });
  // komíny
  K.box(F, -8.6, -7.9, 3.0, 3.7, 10.5, 13.4, '#a08f7c', { top: '#555' });
  K.box(F, 6.0, 6.6, 4.9, 5.5, 9.8, 12.3, '#a08f7c', { top: '#555' });
}
