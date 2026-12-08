// Villa Basileia (Mariánskolázeňská 675), romantický historismus. Modelář: modelar-z.
// Dvoupodlažní žlutá vila se sedlovou taškovou střechou podél ulice, na koncích vysoké štíty se zubořezem (obloučkový/zubový
// vlys podél hran), středním vyvýšeným pásem mezi dvěma fiálami a oválným okénkem; nárožní šedomodré lizény s fiálkami,
// půlkruhová okna patra pod šedomodrými archivoltami, kruhová okénka, v přízemí na Z prosklená veranda (restaurace).
// Na J (k Teplé) střední mělký rizalit s menším štítem stejného tvaru.
// Podle jediné fotky z Commons („Karlovy Vary Česko 2022 - Restaurace Le Marché“, na banneru nápis Basileia; pohled od Z
// podél ulice: Z štít a S strana), ortofota (sedlová střecha, příčný štít na J) a laseru (medián 10,3, p90 11,8, max 13,2 m).
// J a V strana bez fotek – odvozeny ze Z štítu. Rámec G: s podél ulice (k VJV), t napříč (k SSV, k ulici).
export default function (M, K) {
  const ox = M.data.ram.x - M.ram.x, oy = M.data.ram.y - M.ram.y;
  const G = K.ramec(1548.16 - ox, 437.17 - oy, M.g, -0.4113);
  const ZED = '#e3cc8c', MODR = '#b6c4c2', SOKL = '#a9a08c', TASKY = '#a04e39', SKLO = '#3d4651', RAM = '#f4f2ea';
  const E = 8.3, V = 4.3;                                   // okap, výška střechy
  const S0 = -7.62, S1 = 7.66, T0 = -6.3, T1 = 6.77, TM = (T0 + T1) / 2;
  const P = [[S1, T1], [S0, T1], [S0, T0], [-2.42, T0], [-2.42, -6.81], [2.55, -6.81], [2.55, T0], [S1, T0]];

  // ===== 1) hmota =====
  K.hranol(G, P, K.dno, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(G, P, 4.3, 0.22, 0.1, MODR);
  K.rimsa(G, P, E - 0.3, 0.3, 0.25, MODR);
  // nárožní lizény s fiálkami
  for (const [s, t] of [[S0, T0], [S0, T1], [S1, T0], [S1, T1]]) {
    K.box(G.sub(s, t), -0.4, 0.4, -0.4, 0.4, 0.5, E + 0.2, MODR);
    K.jehlan(G, s, t, 0.42, 0, E + 0.2, E + 1.3, 4, MODR, { buf: 'X' });
  }
  // okna: patro půlkruhová pod archivoltami, přízemí obdélná
  const okna = (A, B, poz, o = {}) => {
    const c = { pozice: poz, pocet: poz.length, sklo: SKLO, pricle: RAM, od: 0.05 };
    if (!o.bezPrizemi) K.okna(G, A, B, { ...c, sirka: 1.1, rady: [[1.2, 3.4]], oblouk: 'seg', ram: MODR, ramS: 0.12 });
    K.okna(G, A, B, { ...c, sirka: 1.05, rady: [[5.2, 6.9]], oblouk: 'pul', ram: null });
    K.okna(G, A, B, { ...c, sirka: 1.5, rady: [[6.9, 6.95]], oblouk: 'pul', sklo: MODR, ram: null, parapet: false, od: 0.03 });   // archivolta
    K.okna(G, A, B, { ...c, sirka: 1.05, rady: [[5.2, 6.9]], oblouk: 'pul', ram: null, parapet: true, od: 0.07 });
  };
  const W = [[S0, T1], [S0, T0]], Ee = [[S1, T0], [S1, T1]];
  okna(W[0], W[1], [1.6, 3.8, 6.53, 9.3, 11.5], { bezPrizemi: true });
  okna(Ee[0], Ee[1], [1.6, 3.8, 6.53, 9.3, 11.5]);
  okna([S1, T1], [S0, T1], [1.5, 4.0, 6.5, 9.0, 11.5, 14.0]);            // sever (ulice)
  okna([S0, T0], [-2.42, T0], [1.4, 3.7]); okna([2.55, T0], [S1, T0], [1.4, 3.7]);
  okna([-2.42, -6.81], [2.55, -6.81], [1.3, 3.67]);                        // jižní rizalit
  // kruhová okénka mezi archivoltami na štítových stěnách
  const kolo = (A, B, u, z, r) => K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: r * 2, rady: [[z - r * 0.2, z]], oblouk: 'pul', sklo: MODR, ram: null, parapet: false, od: 0.05 });
  for (const [A, B] of [W, Ee]) for (const u of [2.7, 10.4]) kolo(A, B, u, 7.7, 0.35);

  // ===== 2) střecha a štíty se zubořezem =====
  K.sedlo(G, S0 + 0.15, S1 - 0.15, T0, T1, E, V, TASKY, { osa: 's', presah: 0.35, stit: false });
  const stit = (A, B, h0, v, sirkaPasu) => {                                // A -> B, vnějšek vpravo
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    const Pt = (u, k = 0) => [A[0] + d[0] * u + n[0] * k, A[1] + d[1] * u + n[1] * k];
    const m = L / 2, w = sirkaPasu / 2, hPas = h0 + v * (1 - w / m);
    // štítová stěna: šikmé hrany k pasu, střední vyvýšený pás (o 0,7 m nad hřeben) s fiálami
    K.profil(G, A, B, [[0, h0], [m - w, hPas], [m - w, h0 + v + 0.6], [m + w, h0 + v + 0.6], [m + w, hPas], [L, h0]], 0.35, ZED, { od: -0.3 });
    // zubořez podél šikmých hran (zuby po 0,45 m)
    for (const [u0, u1] of [[0.4, m - w], [m + w, L - 0.4]]) {
      const k = Math.round((u1 - u0) / 0.45);
      for (let i = 0; i < k; i++) {
        const u = u0 + (u1 - u0) * (i + 0.5) / k, z = h0 + v * (1 - Math.abs(u - m) / m);
        const [ps, pt] = Pt(u, 0.06), Gz = G.sub(ps, pt, Math.atan2(d[1], d[0]));
        K.box(Gz, -0.13, 0.13, -0.05, 0.12, z - 0.15, z + 0.3, MODR);
      }
      K.tram(G, [...Pt(u0, 0.1), h0 + v * (1 - Math.abs(u0 - m) / m) + 0.3], [...Pt(u1, 0.1), h0 + v * (1 - Math.abs(u1 - m) / m) + 0.3], 0.2, 0.2, MODR);
    }
    // fiály pásu a cimbuří na jeho vršku
    for (const u of [m - w, m + w]) {
      const [ps, pt] = Pt(u, 0.1);
      K.box(G.sub(ps, pt), -0.28, 0.28, -0.28, 0.28, hPas - 1.4, h0 + v + 1.0, MODR);
      K.jehlan(G, ps, pt, 0.36, 0, h0 + v + 1.0, h0 + v + 1.6, 4, MODR, { buf: 'X' });
    }
    for (let i = 0; i < 3; i++) { const u = m - w + 0.45 + i * (2 * w - 0.9) / 2, [ps, pt] = Pt(u, 0); K.box(G.sub(ps, pt, Math.atan2(d[1], d[0])), -0.2, 0.2, -0.05, 0.3, h0 + v + 0.6, h0 + v + 0.95, ZED); }
    // okna v podkroví: dvojice půlkruhových okének pod archivoltou a oválek nahoře
    K.okna(G, A, B, { pozice: [m - 0.5, m + 0.5], pocet: 2, sirka: 0.7, rady: [[h0 + 0.9, h0 + 2.0]], oblouk: 'pul', sklo: SKLO, ram: MODR, ramS: 0.1, pricle: RAM, od: -0.22 });
    kolo(A, B, m, h0 + v - 0.4, 0.38);
    K.okna(G, A, B, { pozice: [m], pocet: 1, sirka: 0.76, rady: [[h0 + v - 0.5, h0 + v - 0.45]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false, od: -0.2 });
    for (const u of [m - 3.9, m + 3.9]) kolo(A, B, u, h0 + 1.0, 0.36);
  };
  stit(W[0], W[1], E, V, 2.6);
  stit(Ee[0], Ee[1], E, V, 2.6);
  // jižní rizalit: příčná střecha a menší štít
  K.box(G, -2.42, 2.55, -6.81, -4.5, E - 0.3, E + 0.4, ZED);
  K.sedlo(G, -2.7, 2.83, -6.81 + 0.65, -2.0, E + 0.4, 2.6, TASKY, { osa: 't', presah: 0.3, stit: false });
  stit([-2.42, -6.81], [2.55, -6.81], E + 0.4, 2.6, 1.4);
  // komíny na hřebeni
  for (const s of [-3.8, 0.4, 4.6]) K.box(G.sub(s, TM + 0.3), -0.35, 0.35, -0.45, 0.45, E + V - 0.6, E + V + 0.9, ZED, { top: '#59534c' });

  // ===== 3) prosklená veranda restaurace na Z =====
  {
    const Gv = G.sub(S0, TM, Math.PI / 2);                         // s podél Z štítu (k SSV), t ven = −t
    const hw = (T1 - T0) / 2 - 0.3;
    K.box(Gv, -hw, hw, -2.6, 0, 3.55, 3.7, '#6f7a7c');
    for (const s of [-hw + 0.1, -hw / 3, hw / 3, hw - 0.1]) K.box(Gv, s - 0.06, s + 0.06, -2.55, -2.43, K.vyskaF(G, S0 - 2.5, 0) - 0.2, 3.55, '#2f3a37');
    K.box(Gv, -hw, hw, -2.6, -2.45, 3.3, 3.55, '#2f3a37');
  }
}
