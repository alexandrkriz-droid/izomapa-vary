// Základní škola Truhlářská (Truhlářská 681 a navazující budovy), Stará Role. Modelář: modelar-u.
// Podle Alexovy fotky (poslaná jako „sokolovna“) z dlážděného dvora na západní straně: vlevo třípodlažní severní křídlo, vpravo
// dvoupodlažní východní křídlo Truhlářská 681 s plnou zdí v patře u nároží, mezi nimi nízký prosklený vstupní trakt s nadpražím
// (cedule vynechána). Ortofoto ČÚZK a laser DMP 1G (severní křídlo ~12 m, vstupní trakt a spojovací trakt na sever ~5 m,
// chodba na východ ~3 m, tělocvična na východě ~6,5–7 m, křídlo 681 ~9 m, jižní budova Truhlářská 888 ~6,2 m s technikou na střeše).
// Ploché střechy, šedobéžová omítka, bílá okna s příčlemi, tmavší sokl. Strany bez fotky (jih, sever, tělocvična, jižní budova)
// dopočítané ve stylu dvorních fasád. Souřadnice ze světových (json) přes posun M.data.ram − M.ram, rámec K.svet (s = východ, t = sever).
export default function (M, K) {
  const F = K.svet, D = K.dno;
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const W = (P) => P.map(([x, y]) => [x - OX, y - OY]);
  const ZED = '#c6bfb0', ZED2 = '#cfc9bb', SOKL = '#8e877c', ATIKA = '#d8d2c4', STRECHA = '#b3b2ad', SKLO = '#46525d', RAM = '#f1efe9';
  const HLINIK = '#a7abad', TECH = '#9a9da0';
  const gT = (P) => { const n = P.length; let x = 0, y = 0; for (const [a, b] of P) { x += a; y += b; } return K.vyska(x / n, y / n) - M.g; };

  // části: půdorys (světové souřadnice), výška nad terénem, řady oken
  const casti = [];
  const cast = (Pw, h, o = {}) => { const P = K.ccw(W(Pw)), g = gT(P); const c = { P, g, top: g + h, ...o }; casti.push(c); return c; };
  // volná strana: bod těsně za zdí neleží v jiné části vyšší než h (absolutně nad M.g)
  const volno = (x, y, h) => !casti.some((c) => c.top > h && K.vPolygonu(x, y, c.P)) && !(M.okoli || []).some((q) => K.vPolygonu(x, y, q.p));
  const blok = (c, barva = ZED) => {
    K.hranol(F, c.P, D, c.g + 0.5, SOKL, { vicko: false });
    K.hranol(F, c.P, c.g + 0.5, c.top, barva, { vicko: false });
    K.deska(F, c.P, c.top - 0.12, STRECHA, { buf: 'R' });
    K.rimsa(F, c.P, c.top - 0.45, 0.45, 0.12, ATIKA, { top: K.sv(ATIKA, 0.92) });
  };
  // okna na hraně e po řadách; okno vynechá, když je za ním jiná vyšší část
  const okna = (c, e, rady, o = {}) => {
    const L = e.L, w = o.sirka ?? 2.0, rz = o.rozestup ?? 3.4, ok = o.okraj ?? 1.5;
    const n = Math.max(0, Math.floor((L - 2 * ok - w) / rz) + 1); if (!n) return;
    const a0 = (L - rz * (n - 1)) / 2, d = [(e.B[0] - e.A[0]) / L, (e.B[1] - e.A[1]) / L];
    rady.forEach(([h0, h1], ri) => {
      const poz = [];
      for (let i = 0; i < n; i++) {
        const u = a0 + i * rz, x = e.A[0] + d[0] * u + e.n[0] * 0.8, y = e.A[1] + d[1] * u + e.n[1] * 0.8;
        if (o.vynech && o.vynech(u, ri)) continue;
        if (volno(x, y, c.g + h0)) poz.push(u);
      }
      if (poz.length) K.okna(F, e.A, e.B, { pozice: poz, pocet: poz.length, rady: [[c.g + h0, c.g + h1]], sirka: w, sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false, sviti: 0.3, od: 0.05 });
    });
  };
  const hrany = (c) => K.hrany(F, c.P).filter((e) => e.L > 3);
  const sv = (e, ...strany) => strany.includes(e.sv);

  // ---------- části (od nejvyšší) ----------
  const sever = cast([[-1944.3, 3051.4], [-1900.0, 3050.9], [-1900.0, 3064.7], [-1905.7, 3064.7], [-1905.7, 3066.8], [-1909.6, 3066.9],
    [-1909.6, 3064.8], [-1931.3, 3065.2], [-1931.3, 3067.5], [-1935.1, 3067.6], [-1935.1, 3065.2], [-1944.1, 3065.4]], 12.0);
  const k681 = cast([[-1888.95, 2996.68], [-1888.33, 3021.17], [-1886.32, 3021.14], [-1886.17, 3025.05], [-1888.23, 3025.22], [-1887.92, 3034.05],
    [-1901.92, 3034.44], [-1903.14, 2984.35], [-1889.29, 2983.86], [-1889.05, 2992.74], [-1886.97, 2992.7], [-1886.85, 2996.62]], 9.0);
  const telo = cast([[-1857.7, 3033.1], [-1830.3, 3032.3], [-1830.1, 3035.0], [-1827.1, 3035.0], [-1827.0, 3047.6], [-1830.3, 3047.7],
    [-1830.2, 3054.5], [-1857.6, 3055.0]], 6.8);
  const jih = cast([[-1903.29, 2975.18], [-1903.02, 2988.94], [-1938.71, 2989.9], [-1939.21, 2976.04]], 6.2);
  const trakt = cast([[-1901.9, 3034.4], [-1887.9, 3034.1], [-1887.9, 3064.4], [-1900.0, 3064.6], [-1900.0, 3050.9]], 4.8);
  const chodba = cast([[-1887.9, 3042.5], [-1857.7, 3042.2], [-1857.6, 3057.7], [-1887.9, 3058.4]], 3.3);

  // ---------- severní třípodlažní křídlo ----------
  blok(sever);
  for (const e of hrany(sever)) {
    if (e.L < 6) { okna(sever, e, [[4.7, 6.3], [8.2, 9.8]], { sirka: 1.0, rozestup: 2.0, okraj: 1.0 }); continue; }   // schodišťové rizality
    okna(sever, e, [[1.2, 2.9], [4.7, 6.5], [8.2, 10.0]], { sirka: 1.9, rozestup: 3.3, okraj: 1.4 });
  }

  // ---------- vstupní a spojovací trakt (nízký, do dvora prosklený pod nadpražím) ----------
  { const c = trakt, H = c.top, g = c.g, z = 2.4;                       // prosklená stěna zapuštěná o z pod nadpraží
    const x0 = -1901.9 - OX, x1 = x0 + z, y0 = 3034.6 - OY, y1 = 3050.9 - OY;
    const P = c.P.map(([x, y]) => [x < x1 && y < y1 + 0.2 ? x1 : x, y]);
    K.hranol(F, P, D, g + 0.3, SOKL, { vicko: false });
    K.hranol(F, P, g + 0.3, H, ZED2, { vicko: false });
    K.deska(F, c.P, H - 0.1, STRECHA, { buf: 'R' });
    K.rimsa(F, c.P, g + 3.3, H - g - 3.3, 0.05, ATIKA, { top: K.sv(ATIKA, 0.92) });         // nadpraží po obvodu (i nad zapuštěním)
    K.box(F, x0, x1, y0, y1, g + 3.3, g + 3.32, K.sv(ATIKA, 0.85));                          // podhled
    K.deska(F, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], g + 3.32, K.sv(ATIKA, 0.7));
    // prosklená stěna s hliníkovými sloupky a dveřmi uprostřed
    const A = [x1, y0], B = [x1, y1], L = y1 - y0;
    K.profil(F, B, A, [[0, g + 0.3], [L, g + 0.3], [L, g + 3.3], [0, g + 3.3]], 0.04, SKLO, { od: 0.02, aw: [0.35, 1, 0, 0] });
    for (let u = 0; u <= L + 0.01; u += L / 9) K.profil(F, B, A, [[u - 0.06, g + 0.3], [u + 0.06, g + 0.3], [u + 0.06, g + 3.3], [u - 0.06, g + 3.3]], 0.04, HLINIK, { od: 0.06 });
    K.profil(F, B, A, [[0, g + 2.35], [L, g + 2.35], [L, g + 2.45], [0, g + 2.45]], 0.04, HLINIK, { od: 0.06 });
    K.profil(F, B, A, [[L / 2 - 1.2, g + 0.3], [L / 2 + 1.2, g + 0.3], [L / 2 + 1.2, g + 2.35], [L / 2 - 1.2, g + 2.35]], 0.04, '#2f3a44', { od: 0.08 });
    K.box(F, x0 - 0.2, x1, y0 + L / 2 - 2.5, y0 + L / 2 + 2.5, g - 0.3, g + 0.3, '#9c978d');  // nástupní plocha
    for (const e of hrany(c)) if (!sv(e, 'Z', 'JZ', 'SZ') || e.A[1] > y1 + 1) okna(c, e, [[1.3, 3.0]], { sirka: 1.8, rozestup: 3.6, okraj: 1.6 }); }

  // ---------- východní dvoupodlažní křídlo Truhlářská 681 ----------
  blok(k681);
  for (const e of hrany(k681)) {
    if (e.L < 6) continue;
    // dvorní (západní) strana: v patře u severního nároží plná zeď (podle fotky), jinak okna po celé délce
    const zap = sv(e, 'Z');
    okna(k681, e, [[1.4, 3.3], [5.0, 6.9]], { sirka: 2.3, rozestup: 3.4, okraj: 1.4, vynech: zap ? (u, ri) => ri === 1 && u < 8.5 : null });
  }

  // ---------- jižní budova Truhlářská 888 (bez fotky) ----------
  blok(jih, ZED2);
  for (const e of hrany(jih)) okna(jih, e, [[1.2, 2.8], [4.0, 5.4]], { sirka: 2.2, rozestup: 3.6, okraj: 1.8 });
  { const g = jih.top; for (const [x, y, a, b] of [[-1936.0, 2981.0, 4.0, 3.0], [-1930.5, 2982.0, 2.5, 2.0]]) { const [px, py] = [x - OX, y - OY];
      K.box(F, px - a / 2, px + a / 2, py - b / 2, py + b / 2, g - 0.15, g + 1.3, TECH, { top: K.sv(TECH, 1.08) }); } }

  // ---------- chodba a tělocvična (bez fotky) ----------
  blok(chodba, ZED2);
  for (const e of hrany(chodba)) okna(chodba, e, [[1.0, 2.5]], { sirka: 2.0, rozestup: 3.0, okraj: 1.2 });
  blok(telo);
  for (const e of hrany(telo)) {
    if (e.L < 6) continue;
    okna(telo, e, [[3.6, 5.9]], { sirka: 3.2, rozestup: 4.4, okraj: 2.0 });                    // vysoký pás oken tělocvičny
    okna(telo, e, [[0.9, 2.2]], { sirka: 1.4, rozestup: 4.4, okraj: 2.0 });
  }
}
