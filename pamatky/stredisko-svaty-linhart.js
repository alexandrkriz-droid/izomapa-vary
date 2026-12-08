// Středisko Svatý Linhart, Sovova stezka 504 – výletní místo (bývalá hájovna / výletní restaurace) v lesích nad Varami.
// Modelář: modelar-f. Podle fotek z Commons (03 2019, 04 a 05 2024, 01/02 zima, 06–08), ortofota ČÚZK a laseru DMP 1G
// (severní blok hřeben ~10,3 m, jižní dům ~8 m nad mediánem terénu). Ortofoto zachycuje rekonstrukci (lešení), tvar podle fotek.
// Hmoty: jižní přízemní dům s obytným podkrovím (štíty na V a Z, kulaté okénko), úzká přízemní spojka k severu, severní blok
// do L: dvoupatrové východní křídlo s hřebenem V–Z (štít k záhonům na východě, vikýř na jih) a západní křídlo s hřebenem S–J
// (štít na sever k parkovišti, opěrné pilíře v přízemí). Světle žlutá omítka, zelené okenice, červené truhlíky, oranžové
// bobrovky, tmavě červená čelní prkna.
export default function (M, K) {
  const ZED = '#e8dcae', SOKL = '#b9ae92', OKENICE = '#466452', SKLO = '#3c4550', TASKY = '#b4653f', TASKY2 = '#a85c39';
  const PRKNO = '#6e3a30', TRUHL = '#a6403a', DREVO = '#3f5a52', DVERE = '#3f5a4c';
  const dx = M.data.ram.x - M.ram.x, dy = M.data.ram.y - M.ram.y;
  // rámec podle os budov (natočené o ~ -10° od východu), počátek ve středu rámu
  const G = K.ramec(M.ram.x, M.ram.y, M.g, -0.185);
  const W = (x, y) => G.st(x - dx, y - dy);
  const DNO = K.dno;

  // okno se zelenými okenicemi a truhlíkem (zeď A -> B v rámci G, u od A)
  const okno = (A, B, u, rada, o = {}) => {
    const w = o.w ?? 0.9;
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w * 2 + 0.1, rady: [rada], sklo: OKENICE, ram: null, parapet: false, sviti: 0, od: 0.02 });
    K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [rada], sklo: SKLO, ram: '#f1ece0', ramS: 0.1, pricle: '#f1ece0', parapet: o.truhl === false, od: 0.05 });
    if (o.truhl !== false) K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: w + 0.2, rady: [[rada[0] - 0.3, rada[0]]], sklo: TRUHL, ram: null, parapet: false, sviti: 0, od: 0.15 });
  };
  const rada = (A, B, rady, krok, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 2.2) return;
    const n = o.n ?? Math.max(1, Math.round((L - 1.2) / krok)), sp = (L - (o.okraj ?? 1.4) * 2) / Math.max(1, n - 1);
    for (let i = 0; i < n; i++) { const u = n === 1 ? L / 2 : (o.okraj ?? 1.4) + i * sp; for (const r of rady) okno(A, B, u, r, o); }
  };
  // obdélníkový dům v rámci G: s0..s1 × t0..t1, okap E, hřeben HR, osa hřebene 's' | 't'
  const dum = (s0, s1, t0, t1, E, HR, osa, o = {}) => {
    const P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
    K.hranol(G, P, 0.5, E, ZED, { vicko: false });
    K.rimsa(G, P, E - 0.25, 0.25, 0.15, '#efe6c8');
    K.sedlo(G, s0, s1, t0, t1, E, HR - E, o.str || TASKY, { osa, presah: 0.55, stit: ZED, valba: o.valba });
    return P;
  };
  // tmavě červená čelní prkna a okénka ve štítu (zeď A -> B, štít od E do HR)
  const stit = (A, B, E, HR, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.lem(G, A, B, [[-0.55, E - 0.45], [L / 2, HR + 0.1], [L + 0.55, E - 0.45]], PRKNO, 0.22, 0.25, 0.0);
    if (o.okna) for (const u of o.okna) okno(A, B, u, [E + 0.6, E + 1.8], { w: 0.75, truhl: o.truhl ?? true });
    if (o.kolo) K.okna(G, A, B, { pozice: [L / 2], pocet: 1, sirka: 0.45, rady: [[HR - 1.7, HR - 1.3]], oblouk: 'pul', sklo: '#2c333b', ram: '#f1ece0', ramS: 0.06, parapet: false, sviti: 0, od: 0.05 });
  };

  // ===== jižní dům (přízemí + podkroví, hřeben podél s) =====
  {
    const [s0] = W(-1261.0, -567.5), [s1] = W(-1247.9, -569.0), t0 = W(-1254.5, -572.3)[1], t1 = W(-1254.5, -564.1)[1];
    const E = 3.6, HR = 8.1;
    dum(s0, s1, t0, t1, E, HR, 's');
    rada([s0, t0], [s1, t0], [[1.0, 2.6]], 2.6);                            // jižní strana k jezírku
    rada([s1, t1], [s0, t1], [[1.0, 2.6]], 2.6, { okraj: 1.0, n: 2 });
    for (const [A, B, kolo] of [[[s1, t0], [s1, t1], true], [[s0, t1], [s0, t0], true]]) {
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      okno(A, B, L * 0.3, [1.0, 2.6]);
      K.dvere(G, A, B, L * 0.72, 1.0, 2.3, { barva: DVERE, ram: '#f1ece0', ramS: 0.08 });
      stit(A, B, E, HR, { okna: [L / 2], kolo });
    }
    // vikýř na jih (vlevo od středu)
    K.vikyr(G, (s0 + s1) / 2 - 2.5, t0 + 0.6, Math.PI, 1.4, 1.6, E + 0.4, 1.4, ZED, TASKY2, { ram: '#f1ece0' });
  }

  // ===== spojka (přízemní, hřeben podél t) =====
  {
    const [s0, ta] = W(-1256.7, -563.6), [s1] = W(-1253.1, -564.1), tb = W(-1253.2, -555.2)[1];
    const t0 = ta + 0.3, t1 = tb;
    dum(s0, s1, t0, t1, 3.1, 5.4, 't');
    rada([s0, t1], [s0, t0], [[1.0, 2.4]], 2.8, { okraj: 1.3 });
    rada([s1, t0], [s1, t1], [[1.0, 2.4]], 2.8, { okraj: 1.3 });
  }

  // ===== severní blok: západní křídlo (hřeben podél t, štít na sever) =====
  {
    const s0 = W(-1255.6, -546)[0] + 0.3, s1 = W(-1245.3, -541)[0], t0 = W(-1254, -555.5)[1], t1 = W(-1249, -538.5)[1];
    const E = 6.0, HR = 9.9;
    dum(s0, s1, t0, t1, E, HR, 't');
    const RR = [[0.9, 2.5], [3.7, 5.3]];
    rada([s0, t1], [s0, t0], RR, 2.7, { okraj: 1.6 });                       // západní strana k parkovišti
    rada([s1, t0 + 8], [s1, t1], RR, 2.7, { okraj: 1.2 });
    // severní štít: opěrné pilíře v přízemí, okna, okénka ve štítu
    const A = [s1, t1], B = [s0, t1], L = s1 - s0;
    for (const u of [0.35, L * 0.37, L * 0.63, L - 0.35]) { const [ps] = [s1 - u]; K.box(G, ps - 0.3, ps + 0.3, t1, t1 + 0.55, DNO, 3.0, SOKL, { top: ZED }); }
    for (const u of [L * 0.2, L * 0.5, L * 0.8]) { okno(A, B, u, RR[1]); K.okna(G, A, B, { pozice: [u], pocet: 1, sirka: 0.8, rady: [[0.9, 2.4]], sklo: SKLO, ram: '#d8d0b8', ramS: 0.08, parapet: false }); }
    stit(A, B, E, HR, { okna: [L * 0.38, L * 0.62], kolo: true });
    // vikýř obitý dřevem na západ
    K.vikyr(G, s0 + 0.6, (t0 + t1) / 2 + 1.5, -Math.PI / 2, 2.4, 1.6, E + 0.2, 1.4, DREVO, TASKY2, { ram: '#f1ece0' });
  }

  // ===== severní blok: východní křídlo (hřeben podél s, štít na východ k záhonům) =====
  {
    const s0 = W(-1251.3, -551)[0], s1 = W(-1239.4, -551)[0], t0 = W(-1246, -556.6)[1], t1 = W(-1242, -544.6)[1];
    const E = 6.2, HR = 10.6;
    dum(s0, s1, t0, t1, E, HR, 's', { valba: [0, 0] });
    const RR = [[0.9, 2.5], [3.7, 5.3]];
    rada([s0 + 0.5, t0], [s1, t0], RR, 2.4, { okraj: 1.4 });                 // jižní strana (k trávníku)
    rada([s1, t1], [s0 + 6, t1], RR, 2.6, { okraj: 1.4 });
    const A = [s1, t0], B = [s1, t1], L = t1 - t0;
    rada(A, B, RR, 2.4, { n: 5, okraj: 1.6 });
    stit(A, B, E, HR, { okna: [L * 0.4, L * 0.6], kolo: true });
    K.dvere(G, [s0 + 0.5, t0], [s1, t0], 4.6, 1.2, 2.5, { barva: DVERE, ram: '#f1ece0', ramS: 0.1 });
    // vikýř na jih
    K.vikyr(G, (s0 + s1) / 2 + 0.5, t0 + 0.7, Math.PI, 2.2, 1.8, E + 0.3, 1.5, ZED, TASKY2, { ram: '#f1ece0' });
    // komíny
    for (const [s, t] of [[s0 + 3.5, (t0 + t1) / 2 + 0.8], [s1 - 2.5, (t0 + t1) / 2 - 0.9]]) K.box(G.sub(s, t), -0.35, 0.35, -0.35, 0.35, HR - 1.5, HR + 0.8, '#d6c9a0', { top: '#3c3433' });
  }
}
