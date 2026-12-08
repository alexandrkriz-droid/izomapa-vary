// Výletní restaurace Jelení skok (Pod Jelením skokem 884), Karlovy Vary. Modelář: modelar-e.
// Dřevěná lesní restaurace: tmavě hnědé svislé bednění, bílá dělená okna, kamenný sokl, strmé střechy z červenohnědých tašek.
// Nižší západní křídlo s valbou a vikýřem s trojúhelníkovým oknem, vyšší střední a východní část (valba na východě),
// na jihu příčný štít, na severu (terasa s ohradou) nižší přístavek a široký vikýř s balkonem v podkroví.
// Podle fotek z Commons (01 od JZ: valba, vikýř a okna západního křídla; 02 a 03 ze severní terasy: vikýř s balkonem,
// komíny, příčný štít), ortofota (střechy, terasa na severu) a laseru (medián 6,8 m, max 10,8 m ≈ hřeben ve středu).
// Rámec K.F: +s ≈ východ (a = 15°), +t ≈ sever. Mapové stromy na půdorysu a těsně u zdí odebrány (na ortofotu je střecha volná).
export default function (M, K) {
  const F = K.F;
  const DREVO = '#56392b', DREVO2 = '#4a3125', BILA = '#ece8dc', SOKL = '#8f887c', STR = '#8e4a36', STR2 = '#83432f';
  const SKLO = '#3e4a57', CIHLA = '#9a4f3a', ZELEZO = '#2f2b28';
  const H = 3.7;                                                    // okap (přízemí na kamenném soklu)

  // ---------- mapové stromy pryč z půdorysu a kolem (jižní a západní strana víc, k divákovi) ----------
  for (let s = -19; s <= 18; s += 2) for (let t = -11; t <= 10; t += 2) {
    const uvnitr = (s > -15.5 && s < 15.5 && t > -8.5 && t < 8.5) || (t < -4 && t > -11 && s > -19 && s < 9) || (s < -14 && s > -19 && t > -8 && t < 6);
    if (uvnitr) K.stromyPryc(F, s, t, 2.2);
  }
  for (let s = -32; s <= -14; s += 2) for (let t = -10; t <= 2; t += 2) K.stromyPryc(F, s, t, 2.0);   // silnička a parkoviště na JZ (ortofoto)

  // ---------- hmoty (obdélníky v rámci F podle půdorysu z dat) ----------
  const obd = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  const ZAP = obd(-14.23, -3.9, -4.0, 3.7);                          // západní křídlo
  const VYC = obd(-3.9, 14.22, -4.1, 4.95);                           // střední a východní část
  const JIH = obd(-0.9, 5.2, -7.32, -4.0);                            // příčný štít na jihu
  const SEV = obd(2.05, 7.8, 4.95, 7.35);                             // severní přístavek
  for (const P of [ZAP, VYC, JIH, SEV]) {
    K.hranol(F, P, K.dno, 0.55, SOKL, { vicko: false });
    K.hranol(F, P, 0.55, H, DREVO, { vicko: false });
    K.rimsa(F, P, 0.5, 0.08, 0.05, K.sv(SOKL, 1.1));
  }
  // svislé bednění: tmavší lišty na viditelných stěnách
  const listy = (A, B, h0, h1_, stit = 0) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]];
    for (let u = 0.6; u < L - 0.3; u += 1.2) {
      const p = [A[0] + d[0] * u + n[0] * 0.02, A[1] + d[1] * u + n[1] * 0.02];
      const h1 = stit ? h0 + (h1_ - h0) * (1 - Math.abs(u - L / 2) / (L / 2)) - 0.3 : h1_;
      if (h1 < h0 + 0.3) continue;
      K.quad('X', F, [p[0] - d[0] * 0.06, p[1] - d[1] * 0.06, h0], [p[0] + d[0] * 0.06, p[1] + d[1] * 0.06, h0], [p[0] + d[0] * 0.06, p[1] + d[1] * 0.06, h1], [p[0] - d[0] * 0.06, p[1] - d[1] * 0.06, h1], DREVO2);
    }
  };

  // ---------- okna a dveře ----------
  const okno = { rady: [[1.0, 2.75]], sirka: 1.25, sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA, parapet: false, od: 0.05, sviti: 0.4 };
  const steny = [
    // [A, B, rozestup, okraj, dvere u]
    [[-14.23, -4.0], [-3.9, -4.0], 1.75, 0.8],                       // jih západního křídla: řada oken (jídelna)
    [[-14.23, 3.7], [-14.23, -4.0], 1.6, 0.7],                        // západní čelo: prosklená jídelna
    [[-3.9, -4.0], [-0.9, -4.0], 2.0, 0.6],
    [[-0.9, -4.0], [-0.9, -7.32], 2.2, 0.8],
    [[-0.9, -7.32], [5.2, -7.32], 2.2, 0.9, 3.05],                    // jižní štít: vchod uprostřed
    [[5.2, -7.32], [5.2, -4.1], 2.2, 0.8],
    [[5.2, -4.1], [14.22, -4.1], 2.3, 0.9],
    [[14.22, -4.1], [14.22, 4.95], 2.6, 1.2],
    [[14.22, 4.95], [7.8, 4.95], 2.2, 0.8],
    [[7.8, 4.95], [7.8, 7.35], 2.0, 0.6],
    [[7.8, 7.35], [2.05, 7.35], 2.0, 0.8, 2.9],
    [[2.05, 7.35], [2.05, 4.95], 2.0, 0.6],
    [[2.05, 4.95], [-3.9, 4.95], 2.0, 0.8, 4.5],                      // terasa: dvoukřídlé dveře
    [[-3.9, 3.7], [-14.23, 3.7], 2.0, 0.9, 6.0],
  ];
  for (const [A, B, roz, okr, du] of steny) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    listy(A, B, 0.55, H);
    let vyn = [];
    if (du !== undefined) {                                           // okno místo dveří vynechat
      const n = Math.max(1, Math.floor((L - 2 * okr + roz - 1.25) / roz)), sp = n > 1 ? roz : 0, u0 = n > 1 ? (L - sp * (n - 1)) / 2 : L / 2;
      for (let i = 0; i < n; i++) if (Math.abs(u0 + i * sp - du) < 1.0) vyn.push(i);
      K.dvere(F, A, B, du, 1.3, 2.55, { barva: '#3a2a20', ram: BILA, ramS: 0.12, h0: 0.55 });
    }
    K.okna(F, A, B, { ...okno, rozestup: roz, okraj: okr, vynech: vyn });
  }
  // nápisová deska na jihu (bez velkého nápisu, jen světlý pás nad okny jako na fotkách)
  K.okna(F, [5.2, -4.1], [14.22, -4.1], { pozice: [4.5], pocet: 1, sirka: 6.5, rady: [[3.0, 3.3]], sklo: '#d9d2bf', ram: null, parapet: false, sviti: 0, od: 0.06 });

  // ---------- střechy ----------
  const pres = 0.55;
  K.sedlo(F, -14.23, -3.9, -4.0, 3.7, H, 5.4, STR, { valba: [3.4, 0], presah: pres, stit: DREVO });          // západ: valba
  K.sedlo(F, -3.9, 14.22, -4.1, 4.95, H, 6.6, STR, { valba: [0, 3.6], presah: pres, stit: DREVO });          // střed a východ
  K.sedlo(F, -0.9, 5.2, -7.32, -0.5, H, 4.4, STR2, { osa: 't', presah: pres, stit: DREVO });                 // jižní příčný štít
  K.sedlo(F, 2.05, 7.8, 1.5, 7.35, H, 3.6, STR2, { osa: 't', presah: 0.4, stit: DREVO });                   // severní přístavek
  // štít vyššího středu nad střechou západního křídla (bedněný)
  listy([-3.9, 4.95], [-3.9, -4.1], H, H + 6.6, 1);
  // jižní štít: okno v podkroví a lišty
  K.okna(F, [-0.9, -7.32], [5.2, -7.32], { ...okno, pocet: 2, rozestup: 1.5, sirka: 0.95, rady: [[4.4, 5.6]], sviti: 0.3 });
  K.okna(F, [-0.9, -7.32], [5.2, -7.32], { ...okno, pocet: 1, sirka: 0.5, rady: [[6.3, 6.9]], pricle: false, sviti: 0 });

  // vikýře s trojúhelníkovým oknem (sedlová stříška) na jižních střechách – čelo k jihu (a = π)
  const vikyr = (s, tFace, h) => {
    const G = F.sub(s, tFace, Math.PI);
    K.box(G, -0.85, 0.85, -1.9, 0, h, h + 0.9, DREVO);
    K.sedlo(G, -0.85, 0.85, -2.1, 0.2, h + 0.9, 1.0, STR, { osa: 't', presah: 0.12, stit: BILA });
    K.okna(G, [0.85, 0], [-0.85, 0], { pocet: 1, sirka: 1.0, rady: [[h + 0.15, h + 0.75]], sklo: SKLO, ram: BILA, ramS: 0.1, pricle: BILA, parapet: false, sviti: 0.3 });
  };
  vikyr(-9.6, -2.85, 5.15);                                          // západní křídlo (foto 01)
  vikyr(9.8, -2.7, 5.5);                                             // východní část
  // široký vikýř s balkonem na severní straně (foto 02, 03): čelo k severu
  {
    const s0 = -2.6, s1 = 1.6, tf = 2.95, h0 = 5.7, h1 = 8.3;
    K.box(F, s0, s1, 0.6, tf, h0, h1, DREVO);
    K.sedlo(F, s0 - 0.3, s1 + 0.3, 0.4, tf + 0.35, h1, 0.25, STR, { presah: 0.05, stit: DREVO, tasky: false });
    K.okna(F, [s1, tf], [s0, tf], { ...okno, pocet: 3, rozestup: 1.4, sirka: 0.9, rady: [[h0 + 0.4, h0 + 1.9]] });
    K.box(F, s0 - 0.4, s1 + 0.4, tf, tf + 1.2, h0 - 0.25, h0, DREVO2);                                  // balkon
    K.balustrada(F, [s0 - 0.35, tf + 1.15], [s1 + 0.35, tf + 1.15], h0, 1.0, DREVO2, { krok: 0.18, sokl: false });
    K.balustrada(F, [s0 - 0.35, tf], [s0 - 0.35, tf + 1.15], h0, 1.0, DREVO2, { krok: 0.18, sokl: false });
    K.balustrada(F, [s1 + 0.35, tf + 1.15], [s1 + 0.35, tf], h0, 1.0, DREVO2, { krok: 0.18, sokl: false });
  }
  // malé vikýře na severní střeše středu (foto 02)
  for (const s of [9.4]) {
    const G = F.sub(s, 3.9, 0);
    K.box(G, -0.8, 0.8, -1.8, 0, 5.0, 6.3, DREVO);
    K.sedlo(G, -0.95, 0.95, -2.0, 0.25, 6.3, 0.5, STR, { osa: 't', presah: 0.05, stit: DREVO });
    K.okna(G, [0.8, 0], [-0.8, 0], { ...okno, pocet: 1, sirka: 1.0, rady: [[5.3, 6.15]] });
  }

  // ---------- komíny (cihlové, jako na fotkách) ----------
  for (const [s, t, h1] of [[-6.6, 0.4, 10.0], [4.0, 0.0, 11.3], [10.8, 1.2, 10.6]]) {
    K.box(F, s - 0.4, s + 0.4, t - 0.35, t + 0.35, 6.0, h1, CIHLA);
    K.box(F, s - 0.48, s + 0.48, t - 0.43, t + 0.43, h1, h1 + 0.15, K.sv(CIHLA, 0.85));
  }

  // ---------- terasa na severu: dřevěná ohrada (foto 02, 03) a lampa ----------
  for (const [A, B] of [[[-14.6, 4.2], [-14.6, 10.5]], [[-14.6, 10.5], [1.8, 10.5]]]) {
    const z = Math.min(K.vyskaF(F, ...A), K.vyskaF(F, ...B));
    K.balustrada(F, A, B, z, 1.1, '#5b4232', { krok: 0.3, sokl: false });
  }
  K.valec(F, -6.0, 9.6, 0.06, K.vyskaF(F, -6.0, 9.6) - 0.2, K.vyskaF(F, -6.0, 9.6) + 4.2, 6, '#8a8c8e');
  K.valec(F, -6.0, 9.6, 0.4, K.vyskaF(F, -6.0, 9.6) + 4.2, K.vyskaF(F, -6.0, 9.6) + 4.45, 10, '#d5d3cc');
}
