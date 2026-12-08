// Kino Čas, T. G. Masaryka 541, Karlovy Vary. Modelář: modelar-z. Dlouhý historizující nájemní dům mezi poštou (na východě)
// a mentolovým domem T. G. Masaryka 697 (na západě): světle okrová omítka s bílými lizénami a štukem, 4 podlaží, ~18 os do ulice,
// okna 1. patra s trojúhelníkovými frontony a balkonky, 2. patra s rovnými nadokenními římsami, výrazná hlavní římsa,
// břidlicová mansarda s hustou řadou bílých štítových vikýřů (do ulice i do dvora). V přízemí výlohy a obloukové vjezdy pasáží.
// Ve dvoře na jihu nízký plochostřechý kinosál (střecha jen ~4,4 m nad ulicí, zapuštěný do svahu).
// Podle Alexovy fotky (fotky/kino-cas, pohled od pošty po ulici), ortofota ČÚZK a laseru DMP 1G (střecha uličního domu
// 16,7–17,3 m nad ulicí, střecha sálu −4,8 m pod terénem svahu = ~4,4 m nad ulicí).
// Rámec G: +s ≈ východ (k poště), +t ≈ sever (uliční průčelí). Mapa (od JZ) vidí hlavně dvorní (jižní) stranu, střechu a sál.
export default function (M, K) {
  const ZED = '#e2cf98', BILA = '#ece6d6', SOKL = '#9d968a', BRID = '#4c535c', BRID2 = '#555c66', SKLO = '#3e4855', VYLOHA = '#2f3b4a';
  const DVUR = '#d9cfb4', SAL = '#bdb9b0', SALZED = '#a8a296';

  // ---------- rámec uličního domu (budova 0 = T. G. Masaryka 541) ----------
  const U = M.budovy[0], p = U.p;
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  const a = -0.0174;                                            // uliční čára (z dat: 46,1 m, odklon 0,8 m)
  const G0 = K.ramec((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, U.g, a);
  const PU = K.pudorys(0, G0, 0.6);
  const s0 = Math.min(...PU.map((q) => q[0])), s1 = Math.max(...PU.map((q) => q[0]));
  const t0 = Math.min(...PU.map((q) => q[1])), t1 = Math.max(...PU.map((q) => q[1]));
  // výšky od chodníku v ulici (dvůr a svah za domem jsou výš)
  const zs = Math.min(...[-0.4, 0, 0.4].map((k) => K.vyska(...G0.xy(k * (s1 - s0), t1 + 1.5))));
  const G = K.ramec(G0.x, G0.y, zs, a);
  const D = Math.min(U.b, zs - 0.5) - zs, L = s1 - s0;
  const EH = 13.8, V1 = 3.0, KM = 1.5, V2 = 0.5;               // hlavní římsa, mansarda (laser 16,7–17,3 m nad ulicí)

  // ---------- hmota ----------
  const P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
  K.hranol(G, P, D, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, EH, ZED, { vicko: ZED });
  K.rimsa(G, P, 4.3, 0.35, 0.2, BILA);                          // kordon nad přízemím
  K.rimsa(G, P, 7.9, 0.2, 0.1, BILA);                           // parapetní římsa 2. patra
  K.rimsa(G, P, EH - 0.7, 0.7, 0.6, BILA);                      // hlavní římsa
  K.rimsa(G, P, EH - 1.15, 0.22, 0.12, ZED);                    // kladí

  // fronton nad oknem (trojúhelníkový / rovná římsa) na zdi A -> B
  const fronton = (A, B, u, w, h, troj) => {
    if (troj) K.profil(G, A, B, [[u - w / 2 - 0.2, h], [u + w / 2 + 0.2, h], [u, h + 0.55]], 0.18, BILA, { od: 0 });
    else K.profil(G, A, B, [[u - w / 2 - 0.2, h], [u + w / 2 + 0.2, h], [u + w / 2 + 0.2, h + 0.22], [u - w / 2 - 0.2, h + 0.22]], 0.2, BILA, { od: 0 });
  };
  const osy = (n, okr) => { const sp = (L - 2 * okr) / (n - 1); return Array.from({ length: n }, (_, i) => okr + i * sp); };

  // ---------- uliční průčelí (sever, A = východ u pošty -> B = západ) ----------
  {
    const A = [s1, t1], B = [s0, t1], N = 18, OS = osy(N, 1.6), w = 1.15;
    const pasaz = [3, 12];                                       // obloukové vjezdy do pasáží (osy od pošty)
    // přízemí: výlohy a vjezdy
    K.okna(G, A, B, { pozice: OS, pocet: N, vynech: pasaz, sirka: 1.7, rady: [[0.7, 3.5]], sklo: VYLOHA, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.6 });
    for (const i of pasaz) K.dvere(G, A, B, OS[i], 2.6, 3.0, { oblouk: 'pul', barva: '#3a342e', ram: BILA, ramS: 0.3 });
    K.pasy(G, A, B, 0.6, 4.3, 0.5, K.sv(ZED, 0.9));
    // patra
    K.okna(G, A, B, { pozice: OS, pocet: N, sirka: w, rady: [[5.2, 7.4]], sklo: SKLO, ram: BILA, ramS: 0.15, pricle: BILA });
    K.okna(G, A, B, { pozice: OS, pocet: N, sirka: w, rady: [[8.5, 10.5], [11.2, 12.4]], sklo: SKLO, ram: BILA, ramS: 0.14, pricle: BILA });
    OS.forEach((u, i) => { fronton(A, B, u, w, 7.6, i % 2 === 0); fronton(A, B, u, w, 10.7, false); });
    // balkonky v 1. patře
    for (const i of [1, 5, 8, 9, 13, 16]) {
      const s = s1 - OS[i];
      K.box(G, s - 0.95, s + 0.95, t1, t1 + 0.7, 4.95, 5.15, BILA);
      K.balustrada(G, [s - 0.95, t1 + 0.62], [s + 0.95, t1 + 0.62], 5.15, 0.85, BILA, { krok: 0.32 });
    }
    // bílé lizény (nároží a členění po šesti osách)
    K.pilastry(G, A, B, [0.3, (OS[5] + OS[6]) / 2, (OS[11] + OS[12]) / 2, L - 0.3], 0.55, 0.12, 4.65, EH - 1.15, BILA);
  }

  // ---------- dvorní průčelí (jih, k divákovi mapy) ----------
  {
    const A = [s0, t0], B = [s1, t0], N = 17, OS = osy(N, 1.8);
    K.okna(G, A, B, { pozice: OS, pocet: N, sirka: 1.05, rady: [[1.2, 3.2], [5.2, 7.2], [8.5, 10.4], [11.2, 12.4]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
    K.pilastry(G, A, B, [0.3, L - 0.3], 0.5, 0.1, 0.6, EH - 1.15, BILA);
  }
  // štítové zdi u sousedů (pošta na východě, T. G. Masaryka 697 na západě) bez oken

  // ---------- mansarda s vikýři ----------
  K.mansarda(G, s0, s1, t0, t1, EH, V1, KM, V2, BRID, { presah: 0.25, horni: BRID2 });
  {
    const n = 14, sp = (L - 4) / (n - 1);
    for (let i = 0; i < n; i++) {
      const s = s0 + 2 + i * sp;
      K.vikyr(G, s, t1 - 0.35, 0, 1.2, 1.3, EH + 0.4, 1.5, BILA, BRID2, { ram: BILA });          // do ulice
      K.vikyr(G, s, t0 + 0.35, Math.PI, 1.1, 1.3, EH + 0.4, 1.4, BILA, BRID2, { ram: BILA });    // do dvora
    }
    for (const s of [s0 + 8, s0 + 20, s0 + 33, s1 - 4]) K.box(G, s - 0.4, s + 0.4, -0.4, 0.4, EH + V1, EH + V1 + V2 + 1.2, '#8a5a48');   // komíny
  }

  // ---------- kinosál ve dvoře (budova 1): plochá střecha ~4,4 m nad ulicí, zapuštěný do svahu ----------
  if (M.budovy[1]) {
    const S = M.budovy[1], PS = K.pudorys(1, K.svet, 0.3);
    // laser: střecha ~4,4 m nad ulicí; terén mapy ji místy kryje, proto nejméně 0,4 m nad nejvyšším terénem v obrysu
    const hTop = Math.max(zs + 4.4, ...PS.map(([x, y]) => K.vyska(x, y) + 0.4)) - M.g;
    K.hranol(K.svet, PS, S.b - M.g, hTop, SALZED, { vicko: SAL });
    K.rimsa(K.svet, PS, hTop, 0.35, 0.05, DVUR);
    // světlíky / vzduchotechnika na střeše
    const c = PS.reduce((q, r) => [q[0] + r[0] / PS.length, q[1] + r[1] / PS.length], [0, 0]);
    K.box(K.svet, c[0] - 1.5, c[0] + 1.5, c[1] - 6, c[1] - 3.5, hTop, hTop + 0.9, '#8f9196');
    K.box(K.svet, c[0] - 1.2, c[0] + 1.2, c[1] + 4, c[1] + 6, hTop, hTop + 0.7, '#8f9196');
  }
}
