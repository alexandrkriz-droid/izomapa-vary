// Středovlnný vysílač Karlovy Vary (Stará Role), velký kotvený stožár u Svobodovy ulice. Modelář: modelar-r.
// Příhradový stožár čtvercového průřezu (OSM 107 m), střídavě červené a bílé sekce, nahoře osmiramenná kapacitní
// „hvězda“, dvě úrovně kotevních lan do tří směrů (jen naznačené), u paty ladicí domek v oplocení (ortofoto).
// Podle fotek z Commons (01, 02), ortofota (poloha paty, hvězda, domek; dlouhý stín k severu). Malý stožár (fotka 03)
// není na ortofotu v okolí vidět, proto vynechán. Rámec K.F: s = východ, t = sever, střed v patě stožáru.
export default function (M, K) {
  const F = K.F;
  const CER = '#b04a3e', BIL = '#e4e0d8', TMA = '#7a3a34', LANO = '#8a8c8e', BETON = '#a9a69e';
  const z = K.vyskaF(F, 0, 0);
  const H = 107, HH = 101.5;                   // celková výška, výška hvězdy
  const a = 1.1;                               // polovina šířky dříku

  // ---------- dřík: 4 nohy, vodorovné pásy a diagonály, barva po sekcích ----------
  K.box(F, -1.6, 1.6, -1.6, 1.6, z - 0.5, z + 0.6, BETON);                 // základ
  const nSek = 10, hSek = (HH - 0.6) / nSek, kr = hSek / 3;
  const roh = [[-a, -a], [a, -a], [a, a], [-a, a]];
  for (let k = 0; k < nSek; k++) {
    const h0 = z + 0.6 + k * hSek, h1 = h0 + hSek, col = k % 2 === 0 ? CER : BIL;
    for (const [s, t] of roh) K.tram(F, [s, t, h0], [s, t, h1], 0.22, 0.22, col);
    for (let j = 0; j < 3; j++) {
      const q0 = h0 + j * kr, q1 = q0 + kr;
      for (let i = 0; i < 4; i++) {
        const A = roh[i], B = roh[(i + 1) % 4];
        K.tram(F, [A[0], A[1], q1], [B[0], B[1], q1], 0.12, 0.12, col);
        const [P, Q] = j % 2 ? [A, B] : [B, A];
        K.tram(F, [P[0], P[1], q0], [Q[0], Q[1], q1], 0.1, 0.1, col);
      }
    }
  }
  // vrchol nad hvězdou: zúžený nástavec s hromosvodem
  K.box(F, -0.4, 0.4, -0.4, 0.4, z + HH, z + H - 1.5, TMA);
  K.box(F, -0.06, 0.06, -0.06, 0.06, z + H - 1.5, z + H, TMA);

  // ---------- kapacitní hvězda: 8 příhradových ramen, mírně skloněných, obvodové lano ----------
  const R = 8.0, N = 8, tips = [];
  for (let i = 0; i < N; i++) {
    const f = i / N * Math.PI * 2 + Math.PI / 8, tip = [Math.cos(f) * R, Math.sin(f) * R, z + HH - 1.2];
    tips.push(tip);
    K.tram(F, [Math.cos(f) * a, Math.sin(f) * a, z + HH + 0.4], tip, 0.2, 0.2, TMA);
    K.tram(F, [Math.cos(f) * a, Math.sin(f) * a, z + HH - 1.0], tip, 0.14, 0.14, TMA);
  }
  for (let i = 0; i < N; i++) K.tram(F, tips[i], tips[(i + 1) % N], 0.06, 0.06, LANO);

  // ---------- kotevní lana: 2 úrovně × 3 směry (jen naznačené, tenká) ----------
  for (const az of [24, 144, 264]) {
    const f = (90 - az) * Math.PI / 180, ra = 46, s = Math.cos(f) * ra, t = Math.sin(f) * ra, zk = K.vyskaF(F, s, t);
    K.box(F, s - 0.8, s + 0.8, t - 0.8, t + 0.8, zk - 0.4, zk + 0.5, BETON);            // kotevní blok
    for (const hk of [46, 93]) K.tram(F, [Math.cos(f) * a, Math.sin(f) * a, z + hk], [s, t, zk + 0.5], 0.07, 0.07, LANO, { aw: [0, 1, 0, 0] });
  }

  // ---------- ladicí domek a oplocení u paty (ortofoto: západně od stožáru) ----------
  {
    const G = F.sub(-4.5, -0.3, 0), zd = K.vyskaF(G, 0, 0);
    K.box(G, -2.3, 2.3, -3.1, 3.1, zd - 0.5, zd + 2.6, '#bdb8ad');
    K.box(G, -2.5, 2.5, -3.3, 3.3, zd + 2.6, zd + 2.85, '#5c5f63');
    K.dvere(G, [2.3, -3.1], [2.3, 3.1], 3.1, 1.0, 2.1, { barva: '#4a4f55', ram: null });
    const P = [[-9.3, -9.3], [6.9, -9.3], [6.9, 4.1], [-9.3, 4.1]];                       // plot (vůči patě stožáru)
    for (let i = 0; i < 4; i++) {
      const A = P[i], B = P[(i + 1) % 4], zA = K.vyskaF(F, ...A);
      K.balustrada(F, A, B, zA, 1.6, '#6e7073', { krok: 2.5, sokl: false });
    }
  }
}
