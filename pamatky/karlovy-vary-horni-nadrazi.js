// Karlovy Vary horní nádraží (Nákladní 83), nová staniční budova: dvě křídla se stříbrnou žebrovanou klenbou (vysoká zeď
// k náměstí, klenba klesá ke kolejím), prosklená střední hala se vstupem, přístřešek nástupiště 1 podél budovy a dál
// na východ, ostrovní přístřešek mezi kolejemi. Podle fotek Commons 01, 05, 07 (jižní fasáda), 10 (od kolejí), ortofota.
// Rámec G: počátek v SZ rohu budovy, +s podél kolejí k VSV, +t k SSZ (ke kolejím); jižní fasáda t ≈ −26,4.
export default function (M, K) {
  const ox = M.ram.x - M.data.ram.x, oy = M.ram.y - M.data.ram.y;
  const G = K.ramec(319.74 + ox, 2328.79 + oy, M.g, 0.4967);
  const DNO = K.dno;
  const SILVER = '#c3c7ca', SILVER2 = '#b0b5b9', ROOF1 = '#c8ccce', ROOF2 = '#b4b9bc', GLASS = '#5b7690', GLASSD = '#3d5164';
  const FRAME = '#d8dbdd', GREY = '#9da2a6', DARK = '#55595d', BLUE = '#2d4f8c', CANOPY = '#a6aaad', CANOPY2 = '#6c7074';
  const Q = (B, a, b, c, d, col, aw) => K.quad(B, G, a, b, c, d, col, aw);

  // ---------- pomocné ----------
  const chaikin = (P, n) => {
    for (let k = 0; k < n; k++) {
      const o = [P[0]];
      for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }
      o.push(P[P.length - 1]); P = o;
    }
    return P;
  };
  const resample = (P, d) => {
    const c = [0]; for (let i = 1; i < P.length; i++) c.push(c[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const tot = c[c.length - 1], n = Math.max(1, Math.round(tot / d)), out = [];
    for (let j = 0, i = 0; j <= n; j++) {
      const L = tot * j / n; while (i < P.length - 2 && c[i + 1] < L) i++;
      const k = (L - c[i]) / ((c[i + 1] - c[i]) || 1); out.push([P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]);
    }
    return out;
  };

  // ===================== 1) křídla se žebrovanou klenbou =====================
  const TN = -2.5, HN = 3.9, HTOP = 6.2;            // klenba: severní okraj (ke kolejím) a vrchol nad jižní fasádou
  const M0 = 17.5, M1 = 29.5;                        // střední prosklená hala s M0..M1
  // průřez klenby v řezu s: od jižního okraje tDom k TN; tRef = kde je vrchol (u štítu konstantní)
  const rez = (s, tDom, tRef, m = 7) => {
    const u0 = Math.min(1, Math.max(0, (tDom - tRef) / (TN - tRef))), th0 = Math.asin(u0), out = [];
    for (let k = 0; k <= m; k++) { const th = th0 + (Math.PI / 2 - th0) * k / m; out.push([s, tRef + (TN - tRef) * Math.sin(th), HN + (HTOP - HN) * Math.cos(th)]); }
    return out;
  };
  const strecha = (R) => {
    for (let i = 0; i + 1 < R.length; i++) {
      const a = R[i], b = R[i + 1], col = i % 2 ? ROOF1 : ROOF2;
      for (let k = 0; k + 1 < a.length; k++) Q('R', a[k], b[k], b[k + 1], a[k + 1], col);
    }
  };
  const cap = (r, col = SILVER2) => { for (let k = 0; k + 1 < r.length; k++) Q('X', [r[k][0], r[k][1], DNO], [r[k + 1][0], r[k + 1][1], DNO], r[k + 1], r[k], col); };
  // jižní / oblá fasáda: stříbrné pásy (zeď se mírně naklání ven), nahoře pás oken, nad ním zaoblený okraj klenby
  const fasada = (C) => {
    const n = C.length, nv = [];
    for (let i = 0; i < n; i++) {
      const a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      nv.push([(b[1] - a[1]) / L, -(b[0] - a[0]) / L]);
    }
    const H0 = HTOP - 1.6, H1 = HTOP - 0.35, lean = 0.6;
    for (let i = 0; i + 1 < n; i++) {
      const A = C[i], B = C[i + 1], nA = nv[i], nB = nv[i + 1];
      const Ab = [A[0] - nA[0] * lean, A[1] - nA[1] * lean], Bb = [B[0] - nB[0] * lean, B[1] - nB[1] * lean];
      Q('X', [...Ab, DNO], [...Bb, DNO], [...B, H0], [...A, H0], i % 2 ? SILVER : SILVER2);
      Q('X', [...A, H0], [...B, H0], [...B, H1], [...A, H1], GLASSD, [0.5, 1, 0, 0]);
      Q('X', [...A, H1], [...B, H1], [...B, HTOP], [...A, HTOP], FRAME);
      const o = 0.04, mA = [A[0] + nA[0] * o, A[1] + nA[1] * o], d = [(B[0] - A[0]), (B[1] - A[1])], L = Math.hypot(...d), e = [d[0] / L * 0.07, d[1] / L * 0.07];
      Q('X', [mA[0] - e[0], mA[1] - e[1], H0], [mA[0] + e[0], mA[1] + e[1], H0], [mA[0] + e[0], mA[1] + e[1], H1], [mA[0] - e[0], mA[1] - e[1], H1], FRAME);
      // zaoblený okraj klenby (žebra přetažená přes hranu)
      const r = 0.5;
      Q('R', [A[0] + nA[0] * r, A[1] + nA[1] * r, HTOP - 0.45], [B[0] + nB[0] * r, B[1] + nB[1] * r, HTOP - 0.45], [...B, HTOP], [...A, HTOP], i % 2 ? ROOF1 : ROOF2);
      Q('X', [...A, H1 - 0.05], [...B, H1 - 0.05], [B[0] + nB[0] * r, B[1] + nB[1] * r, HTOP - 0.45], [A[0] + nA[0] * r, A[1] + nA[1] * r, HTOP - 0.45], '#9aa0a4');
    }
  };

  // západní křídlo: šikmý štít (0,44; −2,5) → (2,68; −15,29), pak oblá jižní fasáda k hale
  {
    const tR = -15.29, R = [];
    for (let j = 0; j <= 4; j++) { const k = j / 4, s = 0.44 + 2.24 * k, t = -2.5 - 12.79 * k; R.push(rez(s, t, tR)); }
    for (let j = 0; j < 4; j++) { const a = R[j][0], b = R[j + 1][0]; Q('X', [a[0], a[1], DNO], [b[0], b[1], DNO], b, a, j % 2 ? SILVER : SILVER2); }   // štít
    const C = resample(chaikin([[2.68, -15.29], [4.95, -21.1], [7.27, -24.72], [11.53, -27.03], [15.21, -27.39], [M0, -26.6]], 2), 1.15);
    for (let i = 1; i < C.length; i++) R.push(rez(C[i][0], C[i][1], C[i][1]));
    strecha(R);
    fasada(C);
    cap(R[R.length - 1]);
  }
  // východní křídlo: oblá fasáda od haly k východnímu štítu (s 46,36)
  {
    const C = resample(chaikin([[M1, -26.4], [33.73, -27.56], [38.59, -26.91], [42.66, -23.81], [44.9, -19.39], [46.36, -14.54]], 2), 1.15);
    const R = C.map(([s, t]) => rez(s, t, t));
    strecha(R);
    fasada(C);
    cap(R[0].map((p) => p).reverse());
    cap(R[R.length - 1]);
  }
  // nízký pás podél nástupiště 1 (pod přístřeškem): šedé zdi, tmavá okna a dveře k nástupišti
  for (const P of [[[0, 0], [0.44, -2.5], [M0, -2.5], [M0, 0]], [[M1, 0], [M1, -2.5], [46.36, -2.5], [46.27, 0]]]) {
    K.hranol(G, P, DNO, HN, GREY, { vicko: '#8c9195' });
    const A = P[3], B = P[0];
    K.okna(G, A[0] > B[0] ? A : B, A[0] > B[0] ? B : A, { rady: [[0.6, 3.0]], rozestup: 2.4, sirka: 1.8, okraj: 0.6, sklo: GLASSD, ram: null, parapet: false });
  }

  // ===================== 2) prosklená střední hala =====================
  const HM = 5.5, TF = -26.35, ZEM = -2.1;          // vršek haly, jižní fasáda, terén náměstí
  K.box(G, M0 + 0.05, M1 - 0.05, TF, TN, DNO, HM, GLASS, { top: '#87929a' });
  K.box(G, M0, M1, TF - 0.05, TF + 0.25, HM - 0.25, HM + 0.1, FRAME, { top: '#b3b8bb' });
  K.box(G, M0, M1, TN - 0.25, TN + 0.05, HM - 0.25, HM + 0.1, FRAME, { top: '#b3b8bb' });   // lem střechy
  // střešní světlíky (ortofoto: tři dvojice)
  for (const t of [-20, -14, -8]) for (const s of [21.3, 25.7]) K.box(G, s - 1.6, s + 1.6, t - 1.2, t + 1.2, HM - 0.05, HM + 0.2, '#b7c3cc', { top: '#aebfcc' });
  // jižní fasáda: rám se skleněnými tabulemi
  const FA = [M0, TF], FB = [M1, TF];
  Q('X', [M0, TF - 0.03, DNO], [M1, TF - 0.03, DNO], [M1, TF - 0.03, HM], [M0, TF - 0.03, HM], FRAME);
  K.okna(G, FA, FB, { pocet: 4, sirka: 2.75, okraj: 1.55, rady: [[0.95, 2.4], [2.55, 3.95], [4.1, 5.25]], sklo: GLASS, ram: null, parapet: false, od: 0.06, sviti: 0.4 });
  K.okna(G, FA, FB, { pozice: [1.55, 10.45], pocet: 2, sirka: 2.75, rady: [[ZEM + 0.15, -0.55], [-0.4, 0.75]], sklo: GLASS, ram: null, parapet: false, od: 0.06, sviti: 0.4 });
  // vstup: dvoje dveře, sloupek, stříška a modrá tabule s názvem stanice
  K.okna(G, FA, FB, { pozice: [4.85, 7.15], pocet: 2, sirka: 1.9, rady: [[ZEM, 0.55]], sklo: '#2e3a45', ram: null, parapet: false, od: 0.06, sviti: 0.6 });
  K.box(G, M0 + 3.4, M0 + 8.6, TF - 1.4, TF, 0.6, 0.85, '#e4e6e7', { top: '#cfd2d4' });
  K.box(G, M0 + 3.9, M0 + 6.9, TF - 0.16, TF - 0.04, 1.05, 1.7, BLUE);
  K.box(G, M0 + 4.15, M0 + 6.65, TF - 0.2, TF - 0.15, 1.27, 1.48, '#e8ecf2');

  // ===================== 3) přístřešek nástupiště 1 (effd10bd) =====================
  const HP = 4.46, sloup = (s, t, h1, col = DARK) => K.box(G, s - 0.13, s + 0.13, t - 0.13, t + 0.13, K.vyskaF(G, s, t) - 0.3, h1, col);
  // podél budovy (s 0..62, t −2,5..3,84), nad halou prosklený
  K.box(G, -0.18, M0, -2.5, 3.84, HP - 0.32, HP, CANOPY2, { top: CANOPY });
  K.box(G, M0, M1, -2.5, 3.84, HP - 0.32, HP, CANOPY2, { top: '#8ea1ae' });
  K.box(G, M1, 62.1, -2.5, 3.84, HP - 0.32, HP, CANOPY2, { top: CANOPY });
  // na východ od budovy (s 62..124, t −11,4..3,84): tmavá střecha nad nástupištěm a nízkou budovou čekáren
  K.box(G, 62.1, 124, -11.4, 3.84, HP - 0.32, HP, CANOPY2, { top: '#74787c' });
  for (let s = 3; s < 123; s += 6.2) sloup(s, 3.35, HP - 0.32);
  {
    const P = [[63, -10.9], [123, -10.9], [123, -3.2], [63, -3.2]];
    K.hranol(G, P, DNO, 3.3, '#8e9397', { vicko: '#7d8286' });
    K.okna(G, P[0], P[1], { rady: [[0.7, 2.7]], rozestup: 3.1, sirka: 2.2, okraj: 1.2, sklo: GLASSD, ram: null, parapet: false });
    K.okna(G, P[2], P[3], { rady: [[0.3, 2.8]], rozestup: 3.1, sirka: 2.4, okraj: 1.2, sklo: GLASSD, ram: null, parapet: false, sviti: 0.5 });
  }

  // ===================== 4) ostrovní přístřešek mezi kolejemi (5580e8c7) =====================
  {
    const s0 = -0.2, s1 = 79.8, t0 = 12.15, t1 = 20.8, tm = (t0 + t1) / 2, HO = 6.0, HC = 5.65, n = 9, d = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * d, b = a + d, c = [(a + b) / 2, tm, HC];
      const p = [[a, t0, HO], [b, t0, HO], [b, t1, HO], [a, t1, HO]];
      for (let k = 0; k < 4; k++) K.tri('R', G, p[k], p[(k + 1) % 4], c, k % 2 ? '#b9bdc0' : '#a8adb1');
      sloup(c[0], tm, HC, '#5f6367');
      K.box(G, c[0] - 0.12, c[0] + 0.12, t0 + 0.6, t1 - 0.6, HC - 0.35, HC - 0.1, '#5f6367');   // příčný nosník
    }
    // obvodový lem
    K.box(G, s0, s1, t0 - 0.05, t0 + 0.12, HO - 0.4, HO + 0.05, '#8f9498');
    K.box(G, s0, s1, t1 - 0.12, t1 + 0.05, HO - 0.4, HO + 0.05, '#8f9498');
    K.box(G, s0 - 0.05, s0 + 0.12, t0, t1, HO - 0.4, HO + 0.05, '#8f9498');
    K.box(G, s1 - 0.12, s1 + 0.05, t0, t1, HO - 0.4, HO + 0.05, '#8f9498');
  }
}
