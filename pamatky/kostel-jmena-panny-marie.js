// Kostel Jména Panny Marie, Březová (Staromlýnská 1, novogotický). Modelář: modelar-a.
// Jednolodní kostel se štíhlou hranolovou věží v severozápadním průčelí (k silnici), polygonální apsidou na JV
// a nízkou sakristií na JZ straně presbytáře. Světle žlutá omítka, sytě žluté nárožní kvádry a šambrány, krémové
// římsy, opěráky lodi s červenými stříškami, lomená okna. Věž: lomený portál v krémovém ostění, zvonové patro s jedním
// vysokým lomeným oknem na každé straně, nad římsou čtyři štíty s ciferníky a vysoká osmiboká jehlice z karmínově
// červeného plechu, kříž. Střecha lodi ze stejného plechu se dvěma střešními okny.
// Podle fotek z Commons 01 (SV bok a věž) a 02 (věž od Z/SZ s JZ bokem), ortofota (věž na SZ, apsida na JV)
// a laseru (hřeben lodi ~12,9 m, věž max 21,3 m = štíty; jehlice laser minul, výška odhadem z fotek ~28 m).
// Rámec K.F: s podél lodi (+s = JV, apsida), t napříč (+t = SV, −t = JZ k divákovi).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#e9d088', ZLUTA = '#d9b03c', KREM = '#ede3c4', STR = '#963d45', SOKL = '#a59f90';
  const SKLO = '#3a3f48', ZALUZ = '#3b3430', DVERE = '#6b3f2c', TMAVA = '#2c2a2a';
  const EH = 6.2, VR = 6.3;                                   // okap lodi, výška střechy (hřeben ~12,5 m)
  const N0 = -6.9, N1 = 6.2, T0 = -4.1, T1 = 5.0, TC = (T0 + T1) / 2;   // loď
  const C1 = 8.6, CW = 3.2;                                   // presbytář s CW poloviční šířka, apsida od C1 do 10,3
  const V0 = -10.45, V1 = -6.75, VT0 = -1.65, VT1 = 2.05;      // věž (čtverec 3,7 m)
  const VK = 14.5, VS = 3.3, VJ = 28.6;                        // římsa věže, výška štítů, vrchol jehlice

  for (let s = -10; s <= 10; s += 3) for (let t = -5; t <= 5; t += 3) K.stromyPryc(F, s, t, 2.2);

  // ---------- loď ----------
  const LOD = [[N0, T0], [N1, T0], [N1, T1], [N0, T1]];
  K.hranol(F, LOD, D, 0.5, SOKL, { vicko: false });
  K.hranol(F, LOD, 0.5, EH, ZED, { vicko: false });
  K.rimsa(F, LOD, EH - 0.55, 0.2, 0.12, KREM);
  K.rimsa(F, LOD, EH - 0.25, 0.25, 0.28, KREM);
  // obloučkový vlys pod římsou (krémové konzolky)
  const vlys = (A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); K.okna(F, A, B, { pocet: Math.floor(L / 0.7), okraj: 0.3, sirka: 0.22, rady: [[EH - 0.95, EH - 0.62]], sklo: KREM, ram: null, parapet: false, sviti: 0, od: 0.02 }); };
  // opěráky (žluté, červené stříšky) a lomená okna mezi nimi
  const BAY = [N0 + 0.2, -3.6, -0.3, 3.0, N1 - 0.2];
  const operak = (s, strana) => {
    const t = strana < 0 ? T0 : T1, k = strana * 0.65;
    const t0 = Math.min(t, t + k), t1 = Math.max(t, t + k);
    K.box(F, s - 0.32, s + 0.32, t0, t1, D, 3.9, ZLUTA);
    const tv = t + k;                                           // šikmá stříška od zdi ven
    K.quad('X', F, [s - 0.36, tv + strana * 0.05, 3.9], [s + 0.36, tv + strana * 0.05, 3.9], [s + 0.36, t, 4.7], [s - 0.36, t, 4.7], STR);
    K.tri('X', F, [s - 0.36, tv + strana * 0.05, 3.9], [s - 0.36, t, 4.7], [s - 0.36, t, 3.9], STR);
    K.tri('X', F, [s + 0.36, tv + strana * 0.05, 3.9], [s + 0.36, t, 3.9], [s + 0.36, t, 4.7], STR);
  };
  for (const s of BAY.slice(1, -1)) { operak(s, -1); operak(s, 1); }
  // nárožní opěráky na koncích lodi (diagonálně v datech, tady dvojice)
  for (const [s, t, ds, dt] of [[N0, T0, -1, -1], [N0, T1, -1, 1], [N1, T0, 1, -1], [N1, T1, 1, 1]]) {
    K.box(F, Math.min(s, s + ds * 0.6), Math.max(s, s + ds * 0.6), Math.min(t, t + dt * 0.6), Math.max(t, t + dt * 0.6), D, 3.6, ZLUTA, { top: STR });
  }
  const oknaLodi = (A, B, sJZ) => {
    const poz = [0, 1, 2, 3].map((i) => (BAY[i] + BAY[i + 1]) / 2 - N0);
    const p = sJZ ? poz : poz.map((u) => (N1 - N0) - u);
    K.okna(F, A, B, { pozice: sJZ ? p.slice(1) : p, pocet: sJZ ? 3 : 4, sirka: 1.05, rady: [[2.0, 4.3]], oblouk: 'lom', sklo: SKLO, ram: ZLUTA, ramS: 0.22, parapet: true, sviti: 0.25, od: 0.05 });
    vlys(A, B);
  };
  oknaLodi([N0, T0], [N1, T0], true);                         // JZ bok (k divákovi)
  oknaLodi([N1, T1], [N0, T1], false);                        // SV bok
  // JZ bok, první pole: výklenek s krucifixem
  { const u = (BAY[0] + BAY[1]) / 2 - N0;
    K.okna(F, [N0, T0], [N1, T0], { pozice: [u], pocet: 1, sirka: 1.5, rady: [[0.6, 3.6]], oblouk: 'lom', sklo: '#4a4540', ram: ZLUTA, ramS: 0.25, parapet: false, sviti: 0, od: 0.05 });
    const G = F.sub(N0 + u, T0 - 0.12, 0);
    K.box(G, -0.05, 0.05, -0.05, 0.02, 1.2, 3.1, '#e2dccb'); K.box(G, -0.45, 0.45, -0.05, 0.02, 2.55, 2.65, '#e2dccb'); }
  // střecha lodi (štíty lodi ve žluté omítce s červeným oplechováním krajnic)
  K.sedlo(F, N0, N1, T0, T1, EH, VR, STR, { presah: 0.3, stit: ZED, tasky: false });
  K.lem(F, [N0, T1], [N0, T0], [[-0.2, EH - 0.1], [(T1 - T0) / 2, EH + VR - 0.1], [T1 - T0 + 0.2, EH - 0.1]], STR, 0.2, 0.35, -0.15);
  for (const s of [-2.6, 2.4]) { const G = F.sub(s, TC - 2.6, 0); const k = VR / ((T1 - T0) / 2); K.quad('X', G, [-0.35, -0.3, EH + VR - 2.9 * k + 0.06], [0.35, -0.3, EH + VR - 2.9 * k + 0.06], [0.35, 0.3, EH + VR - 2.3 * k + 0.06], [-0.35, 0.3, EH + VR - 2.3 * k + 0.06], '#40454c'); }

  // ---------- presbytář s apsidou a sakristie ----------
  const A0 = TC - CW, A1 = TC + CW, EA = 5.8, k = VR / ((T1 - T0) / 2), VA = CW * k;
  const APS = [[N1, A0], [C1, A0], [10.3, TC - 1.45], [10.3, TC + 1.45], [C1, A1], [N1, A1]];
  K.hranol(F, APS, D, 0.5, SOKL, { vicko: false });
  K.hranol(F, APS, 0.5, EA, ZED, { vicko: false });
  K.rimsa(F, APS, EA - 0.25, 0.25, 0.26, KREM);
  for (let i = 1; i < 4; i++) K.okna(F, APS[i], APS[i + 1], { pocet: 1, sirka: 0.85, rady: [[2.2, 4.0]], oblouk: 'lom', sklo: SKLO, ram: ZLUTA, ramS: 0.2, parapet: true, sviti: 0.2, od: 0.05 });
  K.sedlo(F, N1 - 0.3, C1, A0, A1, EA, VA, STR, { presah: 0.3, stit: false, tasky: false });
  { const hE = EA - 0.3 * k, R = [C1, TC, EA + VA], E = APS.slice(1, 5).map(([s, t]) => [s + (s > C1 + 0.1 ? 0.3 : 0), t + (t < TC ? -0.3 : 0.3), hE]);
    for (let i = 0; i < 3; i++) K.tri('R', F, E[i], E[i + 1], R, STR); }
  // sakristie na JZ (nízká, pultová střecha)
  { const S = [[N1, T0 - 1.4], [9.4, T0 - 1.4], [9.4, A0], [N1, A0]];
    K.hranol(F, S, D, 0.4, SOKL, { vicko: false });
    K.hranol(F, S, 0.4, 3.4, ZED, { vicko: false });
    K.rimsa(F, S, 3.2, 0.2, 0.15, KREM);
    K.okna(F, S[0], S[1], { pocet: 1, sirka: 0.7, rady: [[1.3, 2.6]], oblouk: 'lom', sklo: SKLO, ram: ZLUTA, ramS: 0.15, parapet: true, sviti: 0.2, od: 0.05 });
    const p = 0.25; K.quad('X', F, [N1 - p, T0 - 1.4 - p, 3.3], [9.4 + p, T0 - 1.4 - p, 3.3], [9.4 + p, A0, 4.6], [N1 - p, A0, 4.6], STR);
    K.tri('X', F, [9.4 + p, T0 - 1.4 - p, 3.3], [9.4 + p, A0, 3.3], [9.4 + p, A0, 4.6], STR); }

  // ---------- věž ----------
  const Q = [[V0, VT0], [V1, VT0], [V1, VT1], [V0, VT1]], VC = [(V0 + V1) / 2, (VT0 + VT1) / 2], W2 = (V1 - V0) / 2;
  K.hranol(F, Q, D, 0.5, SOKL, { vicko: false });
  K.hranol(F, Q, 0.5, VK, ZED, { vicko: false });
  K.rimsa(F, Q, 7.4, 0.45, 0.16, ZLUTA);                      // pás mezi přízemím a zvonovým patrem
  K.rimsa(F, Q, 7.85, 0.15, 0.1, KREM);
  K.rimsa(F, Q, VK - 0.4, 0.4, 0.32, KREM);
  // nárožní kvádry (střídavě dlouhé a krátké)
  for (const [s, t, ds, dt] of [[V0, VT0, 1, 1], [V1, VT0, -1, 1], [V1, VT1, -1, -1], [V0, VT1, 1, -1]]) {
    for (let h = 0.5, i = 0; h < VK - 0.6; h += 0.62, i++) {
      if (h > 7.2 && h < 8.0) continue;
      const a = i % 2 ? 0.45 : 0.8, b = i % 2 ? 0.8 : 0.45;
      K.box(F, Math.min(s - ds * 0.04, s + ds * a), Math.max(s - ds * 0.04, s + ds * a), Math.min(t - dt * 0.04, t + dt * b), Math.max(t - dt * 0.04, t + dt * b), h, h + 0.52, ZLUTA);
    }
  }
  // okna zvonového patra, portál vpředu (SZ), ciferníky a štíty
  for (const e of K.hrany(F, Q)) {
    const predni = e.n[0] < -0.5, kLodi = e.n[0] > 0.5;
    if (!kLodi) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.8, rady: [[9.0, 12.9]], oblouk: 'lom', sklo: ZALUZ, ram: KREM, ramS: 0.2, parapet: true, sviti: 0, od: 0.05 });
    if (predni) {
      K.dvere(F, e.A, e.B, e.L / 2, 1.3, 2.6, { oblouk: 'lom', barva: DVERE, ram: KREM, ramS: 0.35, od: 0.06, h0: 0.5 });
      K.hodiny(F, e.A, e.B, e.L / 2, 3.95, 0.22, { cifernik: '#d9b85a', ram: KREM });       // zlacená soška v tympanonu
    }
    K.stit(F, e.A, e.B, VK, VS, KREM, 'troj', { tl: 0.3, od: -0.3, lem: '#f3ecd6' });
    K.hodiny(F, e.A, e.B, e.L / 2, VK + 1.15, 0.5, { cifernik: '#f4f1e8', ram: TMAVA, od: 0.04 });
  }
  K.deska(F, Q, VK + 0.01, STR);
  // jehlice: osmiboká, nad štíty, s nízkými náběhy v úžlabích
  const G = F.sub(VC[0], VC[1], 0);
  K.jehlan(G, 0, 0, W2 * 1.05, W2 * 0.55, VK, VK + 2.6, 8, STR, { buf: 'X', rot: Math.PI / 8 });
  K.jehlan(G, 0, 0, W2 * 0.55, 0.06, VK + 2.6, VJ, 8, STR, { buf: 'X', rot: Math.PI / 8 });
  K.koule(G, 0, 0, VJ - 0.15, 0.14, '#8a8a84');
  K.kriz(G, 0, 0, VJ + 0.05, 1.4, TMAVA);
}
