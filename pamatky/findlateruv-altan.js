// Findlaterův altán (1801, F. Knoll), lázeňské lesy nad levým břehem Teplé, Karlovy Vary. Modelář: modelar-e.
// Průchozí sloupový altán s apsidou ve svahu: průčelí 5 m se čtyřmi dřevěnými jónskými sloupy (okrové dříky, zelené patky
// a hlavice) obrácené do údolí, mezi sloupy tři pole zeleného dřevěného zábradlí, hnědé kladí a trojúhelníkový štít
// se světlým tympanonem, vzadu žlutě omítnutá půlkruhová apsida s polokuželovou střechou, střecha z hnědočerveného plechu.
// Lesní cesta prochází altánem napříč (boky otevřené). Průčelí na kamenné podezdívce, svah pod ním spadá.
// Podle fotek z Commons (01, 05, 07 průčelí; 02, 03 bok s cestou; 04 apsida zezadu; 06 pohled zevnitř) a Wikipedie
// (šířka průčelí 5 m, 4 sloupy, tympanon). Orientace: průčelí po spádu terénu mapy (do údolí). Bod z Wikidat
// na ortofotu neověřitelný (zapojený les).
export default function (M, K) {
  const F = K.F;
  const ZED = '#dfcb86', ZED2 = '#cdb877', SOKL = '#8c857a', SLOUP = '#b48654', ZELENA = '#3f6f66', HNEDA = '#7b4f35';
  const TYMP = '#d8d0b8', STR = '#87523f', PODHLED = '#c8b48c', ZEM = '#8a7a66';

  // ---------- natočení: +t (průčelí) po spádu terénu ----------
  let gx = 0, gy = 0;
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const z = K.vyskaF(F, Math.cos(a) * 4, Math.sin(a) * 4); gx -= Math.cos(a) * z; gy -= Math.sin(a) * z; }
  const da = Math.atan2(-gx, gy);                                   // lokální +t = (gx, gy) směr dolů
  const G = F.sub(0, 0, da);
  const zv = (s, t) => K.vyskaF(G, s, t);
  K.stromyPryc(F, 0, 0, 5.5);                                       // malá mýtinka u altánu a cesty (průhled do údolí dnes zarostlý)

  const W2 = 2.55, TS = 1.2, TF = 1.55, RA = 2.5;                   // polovina šířky, linie sloupů, čelo, poloměr apsidy
  const z0 = Math.max(zv(0, 0), zv(0, -1.5)) + 0.15;                 // podlaha v úrovni cesty (od svahu)
  const HP = 0.0, HS = 2.85, HK = HS + 0.45, HV = 1.05;               // sloupy od podlahy, kladí, výška štítu

  // ---------- podlaha a podezdívka (na svahu dolů ke spodní hraně) ----------
  const PL = [[-W2 - 0.15, -RA - 0.1], [W2 + 0.15, -RA - 0.1], [W2 + 0.15, TF + 0.05], [-W2 - 0.15, TF + 0.05]];
  const zmin = Math.min(...PL.map(([s, t]) => zv(s, t)), zv(0, TF + 0.6));
  K.hranol(G, PL, zmin - 0.5, z0, SOKL, { vicko: '#a49a8a' });
  K.pasy(G, PL[2], PL[3], zmin - 0.5, z0 - 0.05, 0.35, K.sv(SOKL, 0.85));

  // ---------- apsida: půlkruhová žlutá zeď za sloupy ----------
  const N = 10, ap = [];
  for (let i = 0; i <= N; i++) { const a = Math.PI + i / N * Math.PI; ap.push([Math.cos(a) * RA, Math.sin(a) * RA]); }
  for (let i = 0; i < N; i++) {
    const A = ap[i + 1], B = ap[i];                                 // vnějšek vpravo od A -> B (ven z apsidy)
    K.quad('X', G, [...B, z0], [...A, z0], [...A, z0 + HS], [...B, z0 + HS], ZED);
    K.quad('X', G, [...A, z0], [...B, z0], [...B, z0 + HS], [...A, z0 + HS], ZED2);      // vnitřní líc
    K.quad('X', G, [B[0] * 1.03, B[1] * 1.03, z0 - 0.02], [A[0] * 1.03, A[1] * 1.03, z0 - 0.02], [A[0] * 1.03, A[1] * 1.03, z0 + 0.35], [B[0] * 1.03, B[1] * 1.03, z0 + 0.35], ZELENA);
    const C = [A[0] * 1.04, A[1] * 1.04], D = [B[0] * 1.04, B[1] * 1.04];               // hnědé kladí po obvodu apsidy
    K.quad('X', G, [...D, z0 + HS], [...C, z0 + HS], [...C, z0 + HK], [...D, z0 + HK], HNEDA);
  }
  // nárožní pilastry apsidy (hnědé)
  for (const s of [-RA, RA]) K.box(G, s - 0.14, s + 0.14, -0.15, 0.12, z0, z0 + HS, HNEDA);
  // boční trámy kladí od apsidy ke sloupům
  for (const s of [-W2, W2]) K.box(G, s - 0.12, s + 0.12, -0.05, TF, z0 + HS, z0 + HK, HNEDA);

  // ---------- sloupy, zábradlí, kladí a štít v průčelí ----------
  const SS = [-2.25, -0.75, 0.75, 2.25];
  for (const s of SS) {
    K.box(G, s - 0.22, s + 0.22, TS - 0.22, TS + 0.22, z0, z0 + 0.32, ZELENA);                         // patka
    K.valec(G, s, TS, 0.15, z0 + 0.32, z0 + HS - 0.18, 8, SLOUP);
    K.box(G, s - 0.25, s + 0.25, TS - 0.2, TS + 0.2, z0 + HS - 0.18, z0 + HS, ZELENA);                 // hlavice
  }
  for (let i = 0; i < 3; i++) K.balustrada(G, [SS[i] + 0.22, TS], [SS[i + 1] - 0.22, TS], z0, 0.95, ZELENA, { krok: 0.16 });
  K.box(G, -W2 - 0.1, W2 + 0.1, TS - 0.25, TF, z0 + HS, z0 + HK, HNEDA);                               // kladí
  K.box(G, -W2, W2, -0.05, TS - 0.25, z0 + HS - 0.02, z0 + HS + 0.05, PODHLED);                        // podhled
  K.profil(G, [W2, TF - 0.2], [-W2, TF - 0.2], [[0, HK + z0], [W2 * 2, HK + z0], [W2, HK + z0 + HV - 0.1]], 0.12, TYMP);   // tympanon
  // ---------- střecha: sedlo nad průčelím, polokužel nad apsidou ----------
  const hE = z0 + HK, pr = 0.3;
  K.sedlo(G, -W2, W2, 0, TF, hE, HV, STR, { osa: 't', presah: pr, stit: false, tasky: false });
  // obrubná římsa štítu
  K.lem(G, [W2, TF + pr], [-W2, TF + pr], [[-pr, hE - 0.12], [W2, hE + HV + 0.02], [W2 * 2 + pr, hE - 0.12]], HNEDA, 0.12, 0.3, -0.15);
  const top = hE + HV, R2 = RA + pr + 0.05, hE2 = hE - pr * HV / W2;
  for (let i = 0; i < 12; i++) {
    const a0 = Math.PI + i / 12 * Math.PI, a1 = Math.PI + (i + 1) / 12 * Math.PI;
    K.tri('R', G, [Math.cos(a1) * R2, Math.sin(a1) * R2, hE2], [Math.cos(a0) * R2, Math.sin(a0) * R2, hE2], [0, 0, top], STR);
    K.tri('X', G, [Math.cos(a0) * R2, Math.sin(a0) * R2, hE2], [Math.cos(a1) * R2, Math.sin(a1) * R2, hE2], [0, 0, hE2 + 0.05], PODHLED);
  }
  // cesta procházející altánem (napříč, po vrstevnici)
  for (const sg of [-1, 1]) K.box(G, Math.min(sg * (W2 + 0.15), sg * (W2 + 2.2)), Math.max(sg * (W2 + 0.15), sg * (W2 + 2.2)), -0.2, 1.1, zv(sg * (W2 + 1.2), 0.45) - 0.4, Math.min(z0, zv(sg * (W2 + 1.2), 0.45) + 0.08), ZEM);
}
