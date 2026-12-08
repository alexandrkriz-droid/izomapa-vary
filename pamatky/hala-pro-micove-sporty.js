// Hala pro míčové sporty u KV Areny, Karlovy Vary. BEZ FOTKY – podle orta (laser DMP 1G je starší než stavba, má jen 6 bodů
// terénu/staveniště). Tvar podle orta: obdélník ~72 × 48 m natočený jako rám, delší osa SV–JZ. Na JZ hlavní hala s bílou
// plochou střechou (výška ODHADEM ~12 m ze stínu na SZ straně, nejisté ±3 m), na SV nižší křídlo (~8,5 m) s bílou střechou
// a technikou a uprostřed křídla tmavší snížená střecha (~6 m) s potrubím. Data mapy mají půdorys o 2–4 m menší
// (bez SV a JV okraje) → model kreslí obrys podle orta. Fasády střídmě: šedý plech, tmavý sokl, pásy oken. Bez nápisů.
export default function (M, K) {
  const F = K.F, D0 = K.dno;
  const STR = '#d9dad6', ATIKA = '#bcbebd', PLECH = '#b0b4b6', PLECH2 = '#9a9fa3', SOKL = '#6f7479', SKLO = '#36414d', TMAVA = '#8b8f90';
  const S0 = -34.5, S1 = 38.0, T0 = -24.0, T1 = 23.5, SK = 16.0, HH = 12.0, HK = 8.5, HD = 6.0;
  const dno = Math.min(D0, ...[[S0, T0], [S1, T0], [S1, T1], [S0, T1]].map(([s, t]) => K.vyskaF(F, s, t))) - 0.3;
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const pas = (A, B, h0, h1, col, od = 0.03) => K.profil(F, A, B, [[0, h0], [delka(A, B), h0], [delka(A, B), h1], [0, h1]], 0.05, col, { od });
  const hmota = (Q, h, col, strecha = STR) => {
    const In = K.odsad(Q, -0.35), n = Q.length;
    K.hranol(F, Q, dno, h + 0.5, col, { vicko: false });
    K.deska(F, In, h, strecha);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      K.quad('X', F, [...Q[i], h + 0.5], [...Q[j], h + 0.5], [...In[j], h + 0.5], [...In[i], h + 0.5], ATIKA);
      K.quad('X', F, [...In[j], h], [...In[i], h], [...In[i], h + 0.5], [...In[j], h + 0.5], K.sv(ATIKA, 0.88));
    }
  };
  const HALA = [[S0, T0], [SK, T0], [SK, T1], [S0, T1]], KR = [[SK, T0], [S1, T0], [S1, T1], [SK, T1]];
  hmota(HALA, HH, PLECH);
  hmota(KR, HK, PLECH);
  // snížená tmavší střecha uprostřed křídla s potrubím
  K.box(F, SK + 0.4, 33, -4.5, 15.5, HD, HK + 0.05, PLECH2, { top: TMAVA });
  K.box(F, SK + 3, SK + 4.2, -2, 13, HD, HD + 1.4, '#c3c6c8', { top: '#aeb2b5' });
  K.box(F, SK + 4.2, 30, 9, 10.2, HD, HD + 1.1, '#c3c6c8', { top: '#aeb2b5' });
  // technika na střechách (orto)
  for (const [s, t, l, w, h0] of [[27, -12, 5, 2.5, HK], [33, -16, 3, 2, HK], [22, -18, 3, 2.5, HK], [3, -19, 6, 2.2, HH]]) K.box(F, s - l / 2, s + l / 2, t - w / 2, t + w / 2, h0, h0 + 1.3, '#c6c9cb', { top: '#a9adb0' });
  for (const [s, t] of [[-24, 12], [-14, 4], [-4, 14], [-20, -6], [-6, -8], [6, 2], [-28, -14], [10, 16]]) K.box(F, s - 0.5, s + 0.5, t - 0.5, t + 0.5, HH, HH + 0.5, '#9ea3a6');
  // fasády: sokl, spáry, pásy oken (hala vysoko, křídlo ve dvou podlažích), vstup na SZ k parkovišti
  for (const [Q, h] of [[HALA, HH], [KR, HK]]) for (let i = 0; i < 4; i++) {
    const A = Q[i], B = Q[(i + 1) % 4], L = delka(A, B), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    if (Math.abs(A[0] - SK) < 0.1 && Math.abs(B[0] - SK) < 0.1) continue;                // vnitřní stěna mezi díly
    pas(A, B, dno, 0.6, SOKL, 0.04);
    pas(A, B, h - 0.7, h + 0.5, ATIKA, 0.03);
    const us = []; for (let u = 2.5; u < L - 1; u += 3.5) us.push(u);
    K.pilastry(F, A, B, us, 0.14, 0.05, 0.6, h - 0.7, PLECH2);
    if (Q === HALA) K.okna(F, A, B, { rady: [[HH - 3.4, HH - 1.6]], rozestup: 4.5, sirka: 3.6, okraj: 2.5, sklo: SKLO, ram: null, parapet: false, sviti: 0.4 });
    else K.okna(F, A, B, { rady: [[1.2, 3.0], [4.6, 6.4]], rozestup: 3.2, sirka: 2.4, okraj: 2, sklo: SKLO, ram: null, parapet: false, sviti: 0.4 });
    if (Q === KR && n[1] > 0.8) {                                                             // prosklený vstup k parkovišti
      K.box(F, SK + 2, SK + 12, T1, T1 + 0.2, 0, 3.6, SKLO);
      K.box(F, SK + 1, SK + 13, T1, T1 + 3.0, 3.6, 4.0, '#d4d5d2', { top: '#c0c2bf' });
    }
  }
}
