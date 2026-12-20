// Vřídelní 95 (dům Pasteur), secesní nájemní dům v řadě mezi Třemi liliemi čp. 94 (SZ) a domem čp. 96 (JV).
// Vanilkově krémová fasáda k řece: parter s obchody a vstupem uprostřed, 4 patra o 5 osách (+ úzká krajní osa u věžičky),
// uprostřed rizalit s lodžiemi, balkony s kovaným zábradlím. Nahoře vlnitý trojobloukový štít s modrou keramickou
// mozaikou (velký střední oblouk s trůnící postavou, menší boční), vpravo za štítem štíhlá tmavá plechová věžička
// s jehlancem, za štítem světlá omítnutá hmota a šedá valbová střecha. Za předním domem nižší zadní hmota.
// Model podle fotek z Commons (03 a 01 čelně, 05 detail štítu a věžičky), ortofota a laseru DMP 1G (medián 20,6, p90 24,6 m).
// Nápisy obchodů a postavy mozaiky jen náznakem. Rámec G: s podél ulice od SZ rohu (Tři lilie) k JV, t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1485.8, 1221.27), ANG = Math.atan2(1211.77 - 1221.27, 1492.97 - 1485.8);
  // rámec na úrovni ulice před průčelím (M.g je střed terénu pod domem, na svahu výš než chodník)
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(6)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const L = 11.9, D = 10.5;

  const ZED = '#e9dcae', STUK = '#f3ead0', SOKL = '#a39a86', SKLO = '#3b4552', SKLO2 = '#2c343e', ZAB = '#33363a';
  const STRECHA = '#555b62', VEZ = '#3a3f45', ZADNI = '#ddd2b4', PLOCHA = '#55544f', DREVO = '#5a3a28', ATIKA = '#e4d6c4';
  const MOZ = '#3b5a9a', MOZ2 = '#4f6fae', TRAVA = '#5d8a4e', CERV = '#a8433a', ZLATO = '#c9a24e', TELO = '#e6c9a8';
  const EP = 4.8, E = 18.0, HS = 23.8;                               // parter, hlavní římsa, vrchol štítu

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const orez = (Q, d, vpred) => {
    const inn = (p) => (vpred ? p[1] <= d : p[1] >= d), out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length];
      if (inn(a)) out.push(a);
      if (inn(a) !== inn(b)) { const k = (d - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, d]); }
    }
    return out;
  };
  const PF = orez(P, D, true), PZ = orez(P, D, false);

  // ===== zadní hmota
  const HZ = 19.5;
  K.hranol(G, PZ, DNO, HZ, ZADNI, { vicko: PLOCHA });
  K.rimsa(G, PZ, HZ, 0.35, 0.05, '#cfc6ab');
  for (const e of K.hrany(G, PZ)) {
    if (e.L < 2.5 || e.soused > 0.4 || Math.abs(e.A[1] - D) + Math.abs(e.B[1] - D) < 0.2) continue;
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.5, 3.2], [6.0, 7.7], [9.4, 11.1], [12.8, 14.5], [16.2, 17.9]], sklo: SKLO, ram: null, parapet: false });
  }

  // ===== přední dům
  K.hranol(G, PF, DNO, 0.4, SOKL, { vicko: false });
  K.hranol(G, PF, 0.4, E, ZED, { vicko: false });
  K.rimsa(G, PF, EP - 0.4, 0.45, 0.25, STUK);
  K.rimsa(G, PF, E - 0.55, 0.55, 0.5, STUK);
  K.sedlo(G, 0.3, L - 0.1, 1.2, D - 0.2, E, 4.4, STRECHA, { valba: true, presah: 0.3 });
  // krátký šikmý úsek průčelí u JV souseda (zlom uliční čáry): okna
  for (const e of K.hrany(G, PF)) if (e.L > 1.5 && e.L < 3 && e.divak > 0.3 && e.soused < 0.5)
    K.okna(G, e.A, e.B, { pocet: 1, sirka: 0.8, rady: [[5.8, 7.6], [9.2, 11.0], [12.6, 14.4], [16.0, 17.4]], sklo: SKLO, ram: STUK, ramS: 0.12, parapet: false });

  const mriz = (s0, s1, t, h, v = 1.0) => {
    K.box(G, s0, s1, t - 0.05, t, h + v - 0.08, h + v, ZAB);
    K.box(G, s0, s1, t - 0.03, t, h, h + v - 0.08, K.mix(ZAB, ZED, 0.45));
    for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, t - 0.05, t, h, h + v, ZAB);
  };
  const A = [0, 0], B = [L, 0];
  // parter: výlohy, vstup uprostřed se stříškou
  K.okna(G, A, B, { pozice: [1.9, 3.9, 8.0, 10.1], pocet: 4, sirka: 1.6, rady: [[0.6, 3.5]], sklo: SKLO2, ram: STUK, ramS: 0.15, parapet: false, sviti: 0.8 });
  K.dvere(G, A, B, 6.0, 1.4, 3.0, { barva: DREVO, ram: STUK, ramS: 0.2 });
  K.box(G, 5.0, 7.0, -0.9, 0, 3.4, 3.55, '#6b6660');                 // stříška nad vstupem
  // patra: 5 os + úzká krajní u věžičky, střední rizalit s lodžiemi
  const OSY = [1.4, 3.35, 7.35, 9.3], RV = 0.35;
  const RADY = [[5.8, 7.8], [9.2, 11.2], [12.6, 14.6], [16.0, 17.4]];
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: RADY.slice(1, 3), sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: STUK });
  K.okna(G, A, B, { pozice: OSY, pocet: 4, sirka: 1.0, rady: [RADY[0], RADY[3]], oblouk: 'seg', sklo: SKLO, ram: STUK, ramS: 0.14, parapet: true, pricle: STUK });
  K.okna(G, A, B, { pozice: [11.1], pocet: 1, sirka: 0.6, rady: RADY, sklo: SKLO, ram: STUK, ramS: 0.1, parapet: false });
  K.box(G, 4.35, 6.35, -RV, 0, EP, E - 0.55, ZED);             // rizalit s lodžiemi
  K.okna(G, [4.35, -RV], [6.35, -RV], { pozice: [1.0], pocet: 1, sirka: 1.3, rady: RADY, oblouk: 'pul', sklo: SKLO2, ram: STUK, ramS: 0.18, parapet: false, sviti: 0.2 });
  K.pilastry(G, A, B, [4.35, 6.35], 0.3, RV + 0.12, EP, E - 0.55, STUK);
  K.pilastry(G, A, B, [0.15, L - 0.15], 0.3, 0.12, EP, E - 0.55, STUK);
  for (const h of [EP, 8.6, 12.0, 15.4]) K.box(G, 0.3, L - 0.3, -0.07, 0, h, h + 0.18, STUK);   // kordony
  // balkony s kovaným zábradlím (podle fotky 03)
  for (const [s0, s1, h] of [[0.6, 2.2, 8.6], [4.2, 6.5, 8.6], [8.5, 10.1, 8.6], [0.6, 4.0, 12.0], [4.2, 6.5, 12.0], [6.7, 10.1, 12.0], [0.6, 2.2, 15.4], [8.5, 10.1, 15.4]]) {
    K.box(G, s0, s1, -0.75 - (s0 > 4 && s1 < 7 ? RV : 0), 0, h - 0.18, h, STUK);
    mriz(s0, s1, -0.7 - (s0 > 4 && s1 < 7 ? RV : 0), h);
  }

  // ===== světlá hmota za štítem a mozaikový štít
  K.box(G, 2.8, 9.4, 1.6, 5.0, E, HS - 0.6, ATIKA, { top: PLOCHA });
  {
    const s0 = 0.5, s1 = 11.4, Wd = s1 - s0, A2 = [s0, 0], B2 = [s1, 0];
    // obrys: boční menší oblouky, velký střední oblouk (u = 0..Wd, h nad E)
    const obl = (u0, u1, hb, v, n) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n; return [u0 + (u1 - u0) * k, hb + Math.sin(Math.PI * k) * v]; });
    const r1 = 0.32 * Wd, r2 = 0.68 * Wd;
    const okraj = [[0, E], [Wd, E], ...obl(Wd, r2, E + 0.6, 2.6, 6).slice(0, -1), ...obl(r2, r1, E + 2.0, 3.8, 10), ...obl(r1, 0, E + 0.6, 2.6, 6).slice(1)];
    K.profil(G, A2, B2, okraj, 0.5, STUK, { od: -0.1 });
    K.lem(G, A2, B2, okraj.slice(2), K.sv(STUK, 1.02), 0.18, 0.75, -0.25);
    // modrá mozaika: tři pole uvnitř oblouků, dole zelený pás, uprostřed trůn s postavou
    const pole = (u0, u1, hb, v) => K.profil(G, A2, B2, [[u0, E + 0.15], [u1, E + 0.15], ...obl(u1, u0, hb, v, 8)], 0.05, MOZ, { od: 0.4 });
    pole(0.5, r1 - 0.3, E + 0.5, 2.3); pole(r2 + 0.3, Wd - 0.5, E + 0.5, 2.3); pole(r1 + 0.2, r2 - 0.2, E + 1.9, 3.5);
    K.box(G, s0 + r1 + 0.9, s0 + r2 - 0.9, -0.47, -0.43, E + 3.0, E + 4.4, MOZ2);
    K.box(G, s0 + 0.5, s1 - 0.5, -0.48, -0.43, E + 0.15, E + 0.8, TRAVA);
    K.box(G, s0 + Wd / 2 - 0.5, s0 + Wd / 2 + 0.5, -0.55, -0.43, E + 0.8, E + 2.7, ZLATO);   // trůn
    K.box(G, s0 + Wd / 2 - 0.25, s0 + Wd / 2 + 0.25, -0.62, -0.55, E + 1.2, E + 3.3, CERV);  // postava v rudém
    for (const u of [1.2, 2.1, 3.6, 4.2, 6.9, 7.6, 8.8, 9.6]) K.box(G, s0 + u - 0.13, s0 + u + 0.13, -0.5, -0.43, E + 0.8, E + 2.1, TELO);   // postavy (náznak)
    for (const u of [r1, r2]) K.koule(G, s0 + u, -0.65, E + 2.4, 0.3, STUK);
  }
  // štíhlá tmavá věžička s jehlancem vpravo za štítem
  K.box(G, 10.4, 11.6, 0.6, 1.8, E, 21.4, VEZ);
  K.jehlan(G, 11.0, 1.2, 0.85, 0.45, 21.4, 22.4, 8, VEZ);
  K.jehlan(G, 11.0, 1.2, 0.45, 0, 22.4, 27.0, 8, VEZ);
  // komíny
  K.box(G, 1.4, 2.0, 7.0, 7.6, 21.0, 23.4, '#cfc6ab', { top: '#4e4a45' });
  K.box(G, 9.6, 10.2, 7.6, 8.2, 21.0, 23.2, '#cfc6ab', { top: '#4e4a45' });
}
