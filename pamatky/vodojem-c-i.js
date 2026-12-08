// Vodojem č. I (Svahová 2038), Karlovy Vary – historizující podzemní vodojem ve svahu v lese nad Svahovou.
// Modelář: modelar-y. Vodní komora je zasypaná pod zemí (dlouhý travnatý val podle půdorysu z dat, 77 m), vidět je jen
// kamenné vstupní průčelí na východním konci: štít z kyklopského zdiva, rustikovaný oblouk kolem dveří, kordonová římsa,
// nárožní pilíře s koulemi a kuželková atika na vrcholu štítu (fotky 01, 02 z Commons „vodojem-střelnice“). Západní
// konec jen nízká kamenná čelní zeď (fotka chybí). Rámec F = K.F: +s ≈ východ (průčelí), +t ≈ sever.
export default function (M, K) {
  const F = K.F;
  const KAMEN = '#8e8a80', KAMEN2 = '#a29e93', RUST = '#b0aca1', DVERE = '#5a3c2a', TRAVA = '#5d7444';
  const g = (s, t) => K.vyskaF(F, s, t);

  // ===== zasypaný val nad vodní komorou =====
  {
    const s0 = -38.3, s1 = 36.3, T0 = -5.6, T1 = 4.6, tt0 = -3.2, tt1 = 2.2, n = 19;
    const sek = [];
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n, gl = g(s, T0), gr = g(s, T1), top = Math.max(gl, gr, g(s, 0)) + 1.6;
      sek.push([[s, T0, gl - 0.3], [s, tt0, top], [s, tt1, top], [s, T1, gr - 0.3]]);
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
      const a = sek[i], b = sek[i + 1];
      K.quad('X', F, a[k], b[k], b[k + 1], a[k + 1], K.sv(TRAVA, k === 1 ? 1.06 : 0.96));
    }
    // čela valu (konce) – západní konec kamenná zeď
    const w = sek[0];
    K.quad('X', F, [s0, T0, K.dno], [s0, T1, K.dno], w[3], w[0], KAMEN);
    K.tri('X', F, w[0], w[3], w[2], KAMEN); K.tri('X', F, w[0], w[2], w[1], KAMEN);
    K.box(F, s0 - 0.3, s0 + 0.2, T0, T1, Math.max(w[0][2], w[3][2]) - 0.2, Math.max(w[1][2], w[2][2]) + 0.35, KAMEN2);
    const e = sek[n];
    K.quad('X', F, [s1, T1, K.dno], [s1, T0, K.dno], e[0], e[3], KAMEN);
    K.tri('X', F, e[3], e[0], e[1], KAMEN); K.tri('X', F, e[3], e[1], e[2], KAMEN);
  }

  // ===== kamenné vstupní průčelí (východ) =====
  {
    const z = g(38.9, 0);                         // terén před průčelím
    const FS = 38.4, BS = 36.2, HW = 5.0, KOR = z + 4.1, VR = z + 7.0;
    const G = F.sub(0, 0, 0, 0);
    K.box(G, BS, FS, -HW, HW, K.dno, KOR, KAMEN);                              // zeď s kordonem
    K.box(G, BS, FS + 0.12, -HW, HW, K.dno, z + 0.45, KAMEN2);                 // sokl
    K.box(G, BS, FS + 0.25, -HW - 0.1, HW + 0.1, KOR, KOR + 0.3, KAMEN2);      // kordonová římsa
    // štít z kyklopského zdiva s lemovou římsou
    const A = [FS, -HW], B = [FS, HW];
    K.profil(G, A, B, [[0, KOR + 0.3], [HW - 1.6, VR], [HW + 1.6, VR], [2 * HW, KOR + 0.3]], FS - BS, KAMEN, { od: -(FS - BS) });
    K.lem(G, A, B, [[0, KOR + 0.3], [HW - 1.6, VR], [HW + 1.6, VR], [2 * HW, KOR + 0.3]], KAMEN2, 0.25, 0.4, -0.15);
    // kuželková atika na vrcholu štítu
    K.box(G, BS + 0.6, FS + 0.1, -1.8, 1.8, VR, VR + 0.25, KAMEN2);
    K.box(G, BS + 0.6, FS + 0.1, -1.8, -1.3, VR + 0.25, VR + 1.25, KAMEN2);
    K.box(G, BS + 0.6, FS + 0.1, 1.3, 1.8, VR + 0.25, VR + 1.25, KAMEN2);
    K.balustrada(G, [FS - 0.1, -1.3], [FS - 0.1, 1.3], VR + 0.25, 0.95, KAMEN2, { krok: 0.42, sokl: false });
    K.box(G, BS + 0.6, FS + 0.15, -1.9, 1.9, VR + 1.2, VR + 1.4, KAMEN2);
    // dveře v hlubokém oblouku s rustikou (kvádry střídavě vystupují)
    K.dvere(G, A, B, HW, 1.4, z + 2.4, { h0: z + 0.2, oblouk: 'pul', barva: DVERE, ram: KAMEN2, ramS: 0.6 });
    const rc = z + 3.2, r0 = 1.45, r1 = 2.15;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * i / 10, c = Math.cos(a), sn = Math.sin(a), rr = i % 2 ? r1 : r1 + 0.2;
      K.tram(G, [FS + 0.11, -c * r0, rc + sn * r0], [FS + 0.11, -c * rr, rc + sn * rr], 0.5, 0.24, RUST);
    }
    for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) {                    // rustikované ostění pod obloukem
      const h0 = z + 0.6 + i * 0.52, w = i % 2 ? 0.5 : 0.75;
      K.box(G, FS, FS + 0.22, sd > 0 ? 1.5 : -1.5 - w, sd > 0 ? 1.5 + w : -1.5, h0, h0 + 0.38, RUST);
    }
    // nárožní pilíře s koulemi
    for (const sd of [-1, 1]) {
      const t = sd * (HW + 0.6);
      K.box(G, BS + 0.3, FS + 0.3, t - 0.6, t + 0.6, K.dno, KOR + 0.6, KAMEN);
      for (let i = 0; i < 5; i++) K.box(G, BS + 0.3, FS + 0.42, t - 0.66, t + 0.66, z + 1.2 + i * 0.55, z + 1.55 + i * 0.55, RUST);
      K.box(G, BS + 0.15, FS + 0.45, t - 0.75, t + 0.75, KOR + 0.6, KOR + 0.85, KAMEN2);
      K.jehlan(G, (BS + FS) / 2 + 0.3, t, 0.5, 0.3, KOR + 0.85, KOR + 1.15, 4, KAMEN2, { buf: 'X' });
      K.koule(G, (BS + FS) / 2 + 0.3, t, KOR + 1.15, 0.38, KAMEN2);
    }
    K.box(G, FS, FS + 1.4, -1.0, 1.0, K.dno, z + 0.2, KAMEN2);                 // práh / stupeň
  }
}
