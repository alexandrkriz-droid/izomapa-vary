// Hasičská zbrojnice SDH Stará Role (Kostelní 38). Modelář: modelar-u.
// Podle Alexovy fotky z dronu (od jihu přes betonovou plochu), ortofota ČÚZK a laseru DMP 1G. Laser i ortofoto jsou starší než
// dnešní podoba (laser max 6,7 m nad mediánem svažitého okolí, jedna dlouhá střecha), výšky proto hlavně podle fotky (okna, vrata).
// Tři části za sebou, všechny se sedlovou střechou z červeného plechu a hřebenem podél ulice: západní dvoupodlažní s garáží,
// střední vyšší dvoupodlažní se vstupem, východní garážová hala se dvěma vraty (o kus vystupuje dopředu). Bílá omítka,
// červené svislé pásy na nárožích a mezi částmi, červený pás mezi podlažími, červené šambrány oken, šedý sokl, červené stříšky.
// Zadní (severní) strana a čela bez fotky dopočítané ve stylu průčelí. Nápis HASIČI a cedule vynechány.
// Rámec K.F: s k západo-jihozápadu (+14,4 = západní čelo, −14,4 = východní čelo u ulice), t k jiho-jihovýchodu (+ = průčelí).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZED = '#e9e6df', CERV = '#b54a3e', STR = '#a4453b', SOKL = '#8e8d89', SKLO = '#3f4a55', BILA = '#f3f1ec';
  const VRATA = '#b24a3f', KOMIN = '#c9c3b8';
  const S0 = -14.43, S1 = 14.43, TB = -4.0, TF = 3.4, TF2 = 4.0;       // konce, zadní líc, průčelí západní a střední části, průčelí haly
  const sL = 6.6, sM = -1.0;                                            // hranice částí (západní | střední | hala)
  const EL = 5.8, VL = 2.0, EM = 6.5, VM = 2.3, EH = 5.4, VH = 2.2;     // okapy a výšky střech

  // svislý / vodorovný pás na zdi A -> B (u0..u1, h0..h1), tenká deska před lícem
  const pas = (A, B, u0, u1, h0, h1, col = CERV) => K.profil(F, A, B, [[u0, h0], [u1, h0], [u1, h1], [u0, h1]], 0.05, col, { od: 0.0 });
  const okno = (A, B, u, h0, h1, w = 1.1) => K.okna(F, A, B, { pozice: [u], pocet: 1, rady: [[h0, h1]], sirka: w, sklo: SKLO, ram: CERV, ramS: 0.14, pricle: BILA, parapet: false, sviti: 0.25, od: 0.06 });
  const vrata = (A, B, u, w, v, col = VRATA) => {
    K.okna(F, A, B, { pozice: [u], pocet: 1, rady: [[0, v]], sirka: w, sklo: col, ram: CERV, ramS: 0.12, parapet: false, sviti: 0, od: 0.05 });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);                     // vodorovné lamely
    for (let h = 0.45; h < v - 0.1; h += 0.45) K.profil(F, A, B, [[u - w / 2, h], [u + w / 2, h], [u + w / 2, h + 0.05], [u - w / 2, h + 0.05]], 0.02, K.sv(col, 0.8), { od: 0.07 });
    return L;
  };
  // stříška nad vstupem na průčelí (t = tf), s v rozsahu a..b, ve výšce h
  const stricha = (a, b, tf, h, hl = 1.0) => K.box(F, Math.min(a, b), Math.max(a, b), tf, tf + hl, h, h + 0.4, CERV, { top: K.sv(CERV, 0.9) });
  const cast = (a, b, t0, t1, E) => {
    const P = [[a, t0], [b, t0], [b, t1], [a, t1]];
    K.hranol(F, P, D, 0.45, SOKL, { vicko: false });
    K.hranol(F, P, 0.45, E, ZED, { vicko: false });
    return P;
  };

  // ---------- západní část (garáž + dvě podlaží) ----------
  cast(sL, S1, TB, TF, EL);
  { const A = [S1, TF], B = [sL, TF];                                   // průčelí, u od západního nároží
    pas(A, B, 0, 0.45, 0.45, EL); pas(A, B, 0.45, 7.83, 3.0, 3.3);
    okno(A, B, 2.0, 3.8, 5.0); okno(A, B, 5.7, 3.8, 5.0);
    okno(A, B, 2.6, 0.9, 2.3, 0.9);
    pas(A, B, 3.9, 4.35, 0.45, EL);
    vrata(A, B, 6.2, 2.4, 2.5);
    const Z = [S1, TB], Zb = [S1, TF];                                  // západní čelo (vidět z mapy)
    pas(Z, Zb, 0, 0.4, 0.45, EL); pas(Z, Zb, 7.0, 7.4, 0.45, EL); pas(Z, Zb, 0.4, 7.0, 3.0, 3.3);
    okno(Z, Zb, 2.4, 3.8, 5.0, 1.0); okno(Z, Zb, 5.0, 3.8, 5.0, 1.0); okno(Z, Zb, 3.7, 0.9, 2.3, 1.0);
    const Zr = [sL, TB], Zr2 = [S1, TB];                                // zadní strana
    okno(Zr, Zr2, 2.0, 3.8, 5.0, 1.0); okno(Zr, Zr2, 5.8, 3.8, 5.0, 1.0); okno(Zr, Zr2, 4.0, 1.0, 2.2, 0.9);
    K.sedlo(F, sL, S1, TB, TF, EL, VL, STR, { presah: 0.4, stit: ZED });
    // štít: červené lemy podél krajnic
    const hw = (TF - TB) / 2;
    K.profil(F, Z, Zb, [[0, EL], [hw, EL + VL], [2 * hw, EL], [2 * hw - 0.35, EL], [hw, EL + VL - 0.3], [0.35, EL]], 0.05, CERV, { od: 0.0 });
    K.box(F, 7.2, 7.9, -1.8, -1.1, EL + 0.6, EL + VL + 0.9, KOMIN, { top: K.sv(KOMIN, 0.7) }); }

  // ---------- střední vyšší část (vstup) ----------
  cast(sM, sL, TB, TF, EM);
  { const A = [sL, TF], B = [sM, TF], L = sL - sM;
    pas(A, B, 0, 0.45, 0.45, EM); pas(A, B, 0.45, L, 3.1, 3.4);
    okno(A, B, 1.7, 4.0, 5.4); okno(A, B, 5.6, 4.0, 5.4);
    okno(A, B, 1.9, 1.0, 2.3, 1.0);
    K.dvere(F, A, B, 6.0, 2.4, 2.6, { barva: '#6a2f2a', ram: CERV, ramS: 0.12 });
    stricha(sL - 4.6, sL - 7.4, TF, 2.75, 1.1);
    const Zr = [sM, TB], Zr2 = [sL, TB];
    okno(Zr, Zr2, 2.0, 4.0, 5.4, 1.0); okno(Zr, Zr2, 5.6, 4.0, 5.4, 1.0); okno(Zr, Zr2, 3.8, 1.0, 2.3, 0.9);
    K.sedlo(F, sM, sL, TB, TF, EM, VM, STR, { presah: 0.4, stit: ZED });
    K.box(F, -0.3, 0.4, -3.0, -2.3, EM + 0.4, EM + VM + 0.8, KOMIN, { top: K.sv(KOMIN, 0.7) }); }

  // ---------- východní garážová hala ----------
  cast(S0, sM, TB, TF2, EH);
  { const A = [sM, TF2], B = [S0, TF2], L = sM - S0;
    pas(A, B, 0, 0.4, 0.45, EH); pas(A, B, L - 0.45, L, 0.45, EH);
    okno(A, B, 2.2, 3.7, 4.9, 1.2);
    vrata(A, B, 2.2, 2.6, 3.0);
    stricha(sM - 0.3, sM - 4.0, TF2, 3.05, 1.0);
    pas(A, B, 4.3, 4.75, 0.45, EH); pas(A, B, 4.75, L - 0.45, 4.3, 4.6);
    vrata(A, B, 8.6, 4.0, 3.8);
    stricha(sM - 6.0, sM - 11.2, TF2, 3.85, 1.2);
    const E = [S0, TF2], Eb = [S0, TB];                                 // východní čelo u ulice
    pas(E, Eb, 0, 0.45, 0.45, EH); pas(E, Eb, 7.55, 8.0, 0.45, EH); pas(E, Eb, 0.45, 7.55, 3.9, 4.2);
    okno(E, Eb, 2.6, 1.2, 2.5, 1.0); okno(E, Eb, 5.4, 1.2, 2.5, 1.0); okno(E, Eb, 4.0, 4.7, 5.8, 0.8);
    K.profil(F, E, Eb, [[0, EH], [4.0, EH + VH], [8.0, EH], [7.6, EH], [4.0, EH + VH - 0.3], [0.4, EH]], 0.05, CERV, { od: 0.0 });
    const Zr = [S0, TB], Zr2 = [sM, TB];                                // zadní strana haly: řada horních oken
    K.okna(F, Zr, Zr2, { rady: [[2.6, 3.6]], rozestup: 3.0, okraj: 1.6, sirka: 1.4, sklo: SKLO, ram: CERV, ramS: 0.12, parapet: false, sviti: 0.2, od: 0.06 });
    K.sedlo(F, S0, sM, TB, TF2, EH, VH, STR, { presah: 0.4, stit: ZED }); }

  // zadní strana: červené svislé pásy na nárožích a mezi částmi
  { const A = [S0, TB], B = [S1, TB];
    for (const [u, h] of [[0, EH], [sM - S0 - 0.22, EH], [sL - S0 - 0.22, EL], [S1 - S0 - 0.45, EL]]) pas(A, B, u, u + 0.45, 0.45, h); }

  // ---------- přístřešek u západního čela (plechová stříška na sloupcích) ----------
  { const a = S1 + 0.1, b = S1 + 3.6, t0 = -0.6, t1 = 3.8, h = 2.6;
    for (const [s, t] of [[b - 0.1, t0 + 0.1], [b - 0.1, t1 - 0.1]]) K.box(F, s - 0.08, s + 0.08, t - 0.08, t + 0.08, K.vyskaF(F, s, t) - 0.3, h, '#5d6670');
    K.box(F, a, b, t0, t1, h, h + 0.12, '#6f8291', { top: '#7f93a3' });
    K.box(F, a, b - 0.2, t0, t0 + 0.06, Math.max(K.vyskaF(F, b, t0), 0) - 0.2, h, '#4f5b66'); }
}
