// Rozhledna Diana, Karlovy Vary (1914): kamenný podstavec ~12 m s nízkou stříškou z tašek, světlý omítnutý dřík
// se zkosenými nárožími, krakorce pod osmibokým dřevěným ochozem (~33–36,5 m) a strmá osmiboká stanová střecha
// s makovicí (~40 m). Laser chybí, výšky podle fotek 06, 07, 10 a cs Wikipedie (celkem 40 m, ochoz 35 m).
// Rámec F: s = sever (+), t = západ (+); kamera mapy od JZ vidí jižní (−s) a západní (+t) stranu.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const KAMEN = '#7a7263', KAMEN_TM = '#6c6557', OMITKA = '#e4dccb', PAS = '#dcb796', TASKY = '#a65a3a';
  const DREVO = '#4b3b2f', DREVO_SV = '#6a5442', STRECHA = '#4a413b', RAM = '#7e4636', ZLATO = K.C.zlato;
  const G = F.sub(-0.5, 0);                          // osa věže (střed podstavce)
  const hs = 3.6, ht = 3.79;                         // podstavec 7,2 × 7,6 m podle dat
  const H0 = 12.0, H1 = 31.2, HG = 33.0, HR = 36.5, HT = 40.3;

  // ---------- kamenný podstavec ----------
  const PB = [[-hs, -ht], [hs, -ht], [hs, ht], [-hs, ht]];
  K.hranol(G, PB, D, H0 - 0.4, KAMEN, { vicko: KAMEN_TM });
  for (let i = 0; i < 4; i++) K.pasy(G, PB[i], PB[(i + 1) % 4], 0.3, H0 - 0.6, 0.85, KAMEN_TM, { od: 0.02 });
  // vstup s kamenným záklenkem na jižní straně (−s), okénko nahoře
  K.dvere(G, [-hs, ht], [-hs, -ht], ht, 1.7, 2.5, { oblouk: 'pul', barva: '#d8d4c8', ram: '#6e675c', ramS: 0.45 });
  K.okna(G, [-hs, ht], [-hs, -ht], { pozice: [ht - 0.3], pocet: 1, sirka: 0.8, rady: [[9.4, 10.5]], sklo: K.C.sklo2, ram: null, parapet: false });
  K.okna(G, [hs, ht], [-hs, ht], { pozice: [hs], pocet: 1, sirka: 0.8, rady: [[9.4, 10.5]], sklo: K.C.sklo2, ram: null, parapet: false });
  // přístavek výtahu na severu (výběžek půdorysu z dat) se šikmou prosklenou střechou
  K.box(G, hs, hs + 1.0, -2.75, 2.5, D, 3.0, KAMEN);
  K.quad('R', G, [hs + 1.0, -2.75, 3.0], [hs + 1.0, 2.5, 3.0], [hs - 0.1, 2.5, 4.6], [hs - 0.1, -2.75, 4.6], '#6f8d84');
  K.tri('X', G, [hs + 1.0, -2.75, 3.0], [hs - 0.1, -2.75, 4.6], [hs - 0.1, -2.75, 3.0], KAMEN);
  K.tri('X', G, [hs + 1.0, 2.5, 3.0], [hs - 0.1, 2.5, 3.0], [hs - 0.1, 2.5, 4.6], KAMEN);

  // ---------- dřík: čtverec 6 m se zkosenými nárožími ----------
  const a = 3.0, c = 0.95;
  const PS = [[-a, -a + c], [-a + c, -a], [a - c, -a], [a, -a + c], [a, a - c], [a - c, a], [-a + c, a], [-a, a - c]];
  // stříška z tašek kolem paty dříku (od okraje podstavce k dříku)
  {
    const O = [[-hs - 0.25, -ht - 0.25], [hs + 0.25, -ht - 0.25], [hs + 0.25, ht + 0.25], [-hs - 0.25, ht + 0.25]], I = [[-a, -a], [a, -a], [a, a], [-a, a]];
    const aw = [1, G.P(0, 0, H0 + 0.7)[1], G.P(0, 0, H0 - 0.5)[1], 0];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...O[i], H0 - 0.5], [...O[j], H0 - 0.5], [...I[j], H0 + 0.7], [...I[i], H0 + 0.7], TASKY, aw); }
  }
  K.hranol(G, PS, H0 - 0.2, HG, OMITKA, { vicko: false });
  // broskvový vlys pod krakorci
  K.hranol(G, K.odsad(PS, 0.03), H1 + 0.6, H1 + 1.4, PAS, { vicko: false });
  // okna dříku: malá, s hnědočerveným rámem, po jednom na stěnu v několika patrech (střídavě)
  const steny = [];
  for (let i = 0; i < 8; i += 2) steny.push([PS[(i + 1) % 8], PS[(i + 2) % 8]]);      // čtyři hlavní stěny (vnějšek vpravo)
  steny.forEach(([A, B], k) => {
    const rady = k % 2 ? [[16.2, 17.4], [24.4, 25.6]] : [[20.0, 21.2], [28.2, 29.4]];
    K.okna(G, A, B, { pocet: 1, sirka: 0.75, rady, sklo: '#3b3d3f', ram: RAM, ramS: 0.1, parapet: false });
  });
  // balkonek na jižní stěně (foto 07)
  {
    const [A, B] = steny.find(([A, B]) => A[0] < -2.9 && B[0] < -2.9) || steny[0];
    const um = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
    const W = G.sub(A[0] + Math.cos(ang) * um, A[1] + Math.sin(ang) * um, ang);
    K.box(W, -1.1, 1.1, -0.9, 0, 18.6, 18.85, OMITKA);
    K.box(W, -1.1, 1.1, -0.9, -0.76, 18.85, 19.8, '#efe6d3');
    K.box(W, -0.45, 0.45, -0.6, 0, 18.1, 18.6, '#d7cdb9');
  }

  // ---------- krakorce a ochoz ----------
  const ro = 4.35, rot = Math.PI / 8;                // osmiboký ochoz, vzdálenost stěn ~8 m
  for (let i = 0; i < 4; i++) {                      // stupňovité krakorce na zkosených nárožích
    const u = Math.PI / 4 + i * Math.PI / 2, rk = (a - c / 2) * Math.SQRT2, Q = G.sub(Math.cos(u) * rk, Math.sin(u) * rk, u);
    K.box(Q, -0.1, 0.15, -0.35, 0.35, H1 - 1.6, H1, OMITKA);
    K.box(Q, -0.1, 0.3, -0.35, 0.35, H1, H1 + 0.9, OMITKA);
    K.box(Q, -0.1, 0.45, -0.35, 0.35, H1 + 0.9, HG, OMITKA);
  }
  K.jehlan(G, 0, 0, ro, ro, HG - 0.35, HG, 8, DREVO, { buf: 'X', rot, vicko: DREVO_SV });          // podlaha ochozu
  K.jehlan(G, 0, 0, a + 0.4, a + 0.4, HG, HR - 0.2, 8, '#2f2b28', { buf: 'X', rot });            // zasklená vyhlídková místnost
  K.jehlan(G, 0, 0, ro - 0.1, ro - 0.1, HG, HG + 1.05, 8, DREVO, { buf: 'X', rot });            // plné zábradlí
  K.jehlan(G, 0, 0, ro - 0.05, ro - 0.05, HG + 1.05, HG + 1.15, 8, DREVO_SV, { buf: 'X', rot }); // madlo
  for (let i = 0; i < 8; i++) {                      // sloupky na rozích ochozu
    const u = rot + i * Math.PI / 4;
    K.box(G.sub(Math.cos(u) * (ro - 0.2), Math.sin(u) * (ro - 0.2), u), -0.12, 0.12, -0.12, 0.12, HG + 1.1, HR, DREVO);
  }
  // ---------- osmiboká stanová střecha s okapovou obrubou a makovicí ----------
  K.jehlan(G, 0, 0, ro + 0.7, ro + 0.7, HR - 0.35, HR, 8, DREVO_SV, { buf: 'X', rot });          // čelní prkno
  K.jehlan(G, 0, 0, ro + 0.7, ro - 0.2, HR, HR + 0.55, 8, STRECHA, { rot });                      // podokapní zlom
  K.jehlan(G, 0, 0, ro - 0.2, 0.25, HR + 0.55, HT, 8, STRECHA, { rot });
  K.koule(G, 0, 0, HT - 0.05, 0.22, ZLATO);
  K.box(G, -0.04, 0.04, -0.04, 0.04, HT + 0.35, HT + 1.4, '#3a3a3a');                              // hromosvod / anténa
}
