// Svatošské skály (NPP), žulové skalní věže na pravém (severním) břehu Ohře naproti restauraci Jan Svatoš. Modelář: modelar-c.
// Podle ortofota ČÚZK (5 skupin skal podél řeky v pásu ~200 m, výřez orto_110m.jpg: 6,364 px/m, střed = M.ram) a fotek
// z Commons (02, 05, 07, 10: štíhlé sloupcovité věže s rozpukanými hlavami, šedá žula, západní skupina nejvyšší).
// Laser DMP 1G skály nerozlišuje (svah je celý třída 5 vegetace), výšky věží odhadem z fotek a ZÁMĚRNĚ PŘEHNANÉ, aby
// věže na mapě vyčnívaly nad koruny lesa (Alex dává přednost viditelnosti). Stromy na skalách a v úzkém pruhu před nimi pryč.
// Bod (M.bod) leží na západní skupině 31 m od švu s čtvercem -2,-1, aby se model kreslil i tam. Rámec G: s = východ, t = sever.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, 0);
  const px = ([x, y]) => [(x - 700) / 6.364, (700 - y) / 6.364];
  const ZULA = ['#8f8c86', '#84827d', '#9a968e', '#7b7a76', '#a29e95'], STIN = '#6c6b68', LISEJ = '#7f8576';
  const b0 = (i) => i * 3.7 + 1.1;
  const rnd = (a, b) => K.hash(a * 1.37 + b * 0.71, b * 2.13 - a * 0.31);

  // skupiny skal (obrysy z ortofota) a výšky věží nad patou skupiny [min, max]
  const SKUPINY = [
    { n: 'západní (Svatba)', P: [[155, 420], [240, 400], [330, 370], [360, 330], [440, 280], [500, 300], [530, 350], [520, 410], [460, 440], [380, 440], [320, 470], [290, 500], [240, 505], [160, 490]], h: [24, 36], krok: 3.0, veze: [[[185, 455], 3], [[300, 425], 0], [[430, 320], 2], [[470, 360], -1]] },
    { n: 'střední horní', P: [[610, 450], [700, 430], [770, 425], [790, 460], [720, 490], [630, 490]], h: [20, 29], krok: 3.2 },
    { n: 'střední dolní', P: [[630, 590], [720, 560], [820, 585], [830, 630], [760, 640], [680, 690], [640, 680]], h: [22, 32], krok: 3.0, veze: [[[700, 610], 1], [[790, 600], -1]] },
    { n: 'východní', P: [[855, 720], [930, 700], [1000, 710], [1010, 760], [950, 790], [890, 815], [860, 780]], h: [20, 29], krok: 3.2, veze: [[[930, 745], 1]] },
    { n: 'nejvýchodnější', P: [[1040, 910], [1110, 895], [1200, 940], [1260, 990], [1240, 1030], [1160, 1010], [1080, 990], [1045, 960]], h: [18, 26], krok: 3.4, veze: [[[1150, 950], 0]] },
  ].map((o) => ({ ...o, P: o.P.map(px) }));

  // jeden skalní sloup: 2–3 navršené nepravidelné hranoly (5–6 stran), mírně ujeté a zúžené, hlava zaoblená / rozpukaná
  const sloup = (s, t, r, z0, z1, k) => {
    const n = rnd(s, t) > 0.5 ? 6 : 5, seg = z1 - z0 > 14 ? 3 : 2, col = ZULA[Math.floor(rnd(t, s) * ZULA.length) % ZULA.length];
    let cs = s, ct = t, rr = r, h = z0;
    for (let i = 0; i < seg; i++) {
      const h1 = i === seg - 1 ? z1 : z0 + (z1 - z0) * (i + 1) / seg * (0.9 + 0.2 * rnd(s + i, t)), r1 = rr * (0.78 + 0.16 * rnd(t + i, s));
      const c = i === 0 ? K.mix(K.sv(col, 0.88), LISEJ, 0.25) : K.mix(K.sv(col, 0.86 + 0.22 * rnd(s * 3 + i, t)), '#9a8a78', rnd(t * 3, s + i) > 0.8 ? 0.35 : 0);
      K.jehlan(G, cs, ct, rr, r1, h, h1, n, c, { buf: 'X', rot: rnd(s, t + i) * 3 });
      const ds = (rnd(s + 7 * i, t) - 0.5) * 0.5, dt = (rnd(s, t + 7 * i) - 0.5) * 0.5;   // spára: další blok o kousek vedle a užší
      cs += ds; ct += dt; rr = r1 * 0.96; h = h1 - 0.05;
    }
    // hlava: nízký komolý jehlan (zaoblené balvany na vrcholu), občas dva menší bloky
    const hc = K.sv(col, 1.08);
    if (rnd(s * 5, t) > 0.35) K.jehlan(G, cs, ct, rr, rr * 0.45, h, h + Math.min(2.4, rr * 1.1), n, hc, { buf: 'X', rot: rnd(t, s) * 2, vicko: true });
    else for (const q of [-0.45, 0.45]) K.jehlan(G, cs + q * rr, ct - q * rr * 0.4, rr * 0.55, rr * 0.25, h, h + 1.6 + rnd(s + q, t) * 1.4, 5, hc, { buf: 'X', rot: q, vicko: true });
  };

  // u švu se model kreslí i do sousedního čtverce: tam jen to, co leží v pásu sousedů (80 m), dál by výška terénu nebyla správně
  const vPasu = (s, t) => { const [x, y] = G.xy(s, t); return Math.abs(x) < 1228 && Math.abs(y) < 1228; };
  for (const o of SKUPINY) {
    if (!o.P.some(([s, t]) => vPasu(s, t))) continue;
    let s0 = Infinity, s1 = -Infinity, t0 = Infinity, t1 = -Infinity;
    for (const [s, t] of o.P) { s0 = Math.min(s0, s); s1 = Math.max(s1, s); t0 = Math.min(t0, t); t1 = Math.max(t1, t); }
    // pata skupiny = nejnižší terén pod obrysem (skály vyrůstají ze svahu nad řekou)
    let pata = Infinity;
    for (let s = s0; s <= s1; s += 2) for (let t = t0; t <= t1; t += 2) if (K.vPolygonu(s, t, o.P)) pata = Math.min(pata, K.vyskaF(G, s, t));
    for (const [s, t] of o.P) pata = Math.min(pata, K.vyskaF(G, s, t));
    // stromy na skalách a těsně kolem pryč
    for (let s = s0 - 4; s <= s1 + 4; s += 4) for (let t = t0 - 4; t <= t1 + 4; t += 4) {
      if (K.vPolygonu(s, t, o.P) || o.P.some(([a, b]) => Math.hypot(a - s, b - t) < 3)) K.stromyPryc(G, s, t, 3.5);
    }
    // sloupy po mřížce s náhodným posunem; uvnitř obrysu vyšší, u okraje nižší
    const k = o.krok;
    for (let s = s0; s <= s1; s += k) for (let t = t0; t <= t1; t += k) {
      const cs = s + (rnd(s, t) - 0.5) * k * 0.8, ct = t + (rnd(t, s) - 0.5) * k * 0.8;
      if (!K.vPolygonu(cs, ct, o.P) || !vPasu(cs, ct)) continue;
      let dOkr = Infinity;
      for (let i = 0; i < o.P.length; i++) {
        const [ax, ay] = o.P[i], [bx, by] = o.P[(i + 1) % o.P.length], vx = bx - ax, vy = by - ay;
        const u = Math.max(0, Math.min(1, ((cs - ax) * vx + (ct - ay) * vy) / (vx * vx + vy * vy)));
        dOkr = Math.min(dOkr, Math.hypot(ax + vx * u - cs, ay + vy * u - ct));
      }
      const zt = K.vyskaF(G, cs, ct), vnitrek = Math.min(1, dOkr / 7);
      const hv = o.h[0] + (o.h[1] - o.h[0]) * Math.pow(rnd(cs * 2, ct * 2), 1.6);
      const top = Math.max(zt + 6, pata + hv * (0.45 + 0.55 * vnitrek) * (0.8 + 0.25 * rnd(ct * 3, cs)));
      sloup(cs, ct, 1.8 + rnd(ct, cs * 3) * 1.8, Math.min(zt, pata) - 3, top, o);
    }
    // výrazné štíhlé věže (podle fotek), o kus vyšší než ostatní
    for (const [q, dh] of o.veze || []) {
      const [s, t] = px(q), zt = K.vyskaF(G, s, t);
      if (!vPasu(s, t)) continue;
      sloup(s, t, 3.0, Math.min(zt, pata) - 3, pata + o.h[1] + dh, o);
    }
    // keře a nízké stromy u paty mezi skalami (ať holina kolem skal nepůsobí uměle)
    for (let i = 0; i < 5; i++) {
      const [a, b] = o.P[Math.floor(rnd(b0(i), o.P.length * 3) * o.P.length) % o.P.length], s = a + (rnd(i, a) - 0.5) * 6, t = b - 2 - rnd(i, b) * 4;
      if (!K.vPolygonu(s, t, o.P)) K.strom(G, s, t, 4 + rnd(s, t) * 4, rnd(t, s) > 0.6);
    }
    // suť a balvany pod skupinou (u paty, k řece)
    for (let i = 0; i < 6; i++) {
      const [a, b] = o.P[Math.floor(rnd(i, o.P.length) * o.P.length) % o.P.length], s = a + (rnd(a, i) - 0.5) * 4, t = b - 1.5 - rnd(b, i) * 3;
      const z = K.vyskaF(G, s, t);
      K.jehlan(G, s, t, 0.9 + rnd(s, t), 0.4, z - 0.6, z + 0.8 + rnd(t, s) * 1.2, 5, K.mix(STIN, LISEJ, rnd(s, i)), { buf: 'X', rot: i, vicko: true });
    }
  }
}
