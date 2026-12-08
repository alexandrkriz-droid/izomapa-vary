// Penny, Západní 1807, Karlovy Vary – přízemní prodejna. BEZ FOTKY – podle orta a laseru (jediná fotka z hledání byla
// z Nejdku, vyřazena). Střecha podle orta a mračna DMP 1G: na západě plochý pás (~5,2 m, sahá dál k jihu), uprostřed
// mělké sedlo s hřebenem podél delší osy (~8 m, řada větracích hlavic), na východě pultová část od úžlabí (~6,6 m) k okapu
// (~5 m) a úzký plochý pás. Fasády střídmě: světlý plechový obklad, tmavý sokl, výlohy k parkovišti (V) a k jihu. Bez nápisů.
export default function (M, K) {
  const F = K.F, D0 = K.dno;
  const ZED = '#c8c8c2', ZED2 = '#aeb1b0', SOKL = '#6e7378', STR = '#8e9398', STR2 = '#a3a7aa', SKLO = '#3b4651';
  const P = K.pudorys(0, F, 0.4), HO = 5.0;
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const pas = (A, B, h0, h1, col, od = 0.03) => K.profil(F, A, B, [[0, h0], [delka(A, B), h0], [delka(A, B), h1], [0, h1]], 0.05, col, { od });
  // obvodové zdi a plochá střecha (západní pás a podklad pod šikmými částmi)
  K.hranol(F, P, D0, HO + 0.3, ZED, { vicko: false });
  K.deska(F, K.odsad(P, -0.25), HO + 0.15, STR2);
  K.rimsa(F, P, HO, 0.35, 0.12, ZED2);
  // rozsah sedla a pultu (v s) z půdorysu v pásu t < 8
  const mid = P.filter((q) => q[1] < 8.4), sN = Math.max(...mid.map((q) => q[0])) - 0.3, sS = Math.min(...mid.map((q) => q[0])) + 0.3;
  const tW = 8.6, tV = -3.1, tE = -13.2, HH = 8.0, HV = 6.6;
  // mělké sedlo uprostřed (hřeben podél s)
  K.box(F, sS, sN, tV, tW, HO + 0.15, HO + 0.6, ZED2);
  K.sedlo(F, sS, sN, tV, tW, HO + 0.6, HH - HO - 0.6, STR, { osa: 's', presah: 0.15, stit: ZED, tasky: false });
  const tr = (tV + tW) / 2;
  for (let s = sS + 3; s < sN - 2; s += 4) K.box(F, s - 0.35, s + 0.35, tr - 0.35, tr + 0.35, HH - 0.1, HH + 0.45, '#b9bcbe');
  // pultová část na východě: od úžlabí (HV) k okapu (HO + 0.6)
  const h0 = HO + 0.6;
  K.quad('R', F, [sS, tE, h0], [sN, tE, h0], [sN, tV, HV], [sS, tV, HV], STR);
  for (const s of [sS, sN]) {
    const A = s === sS ? [s, tV] : [s, tE], B = s === sS ? [s, tE] : [s, tV];
    K.tri('X', F, [s, tE, HO + 0.15], [s, tV, HO + 0.15], [s, tV, HV], ZED);
    K.tri('X', F, [s, tE, HO + 0.15], [s, tV, HV], [s, tE, h0], ZED);
  }
  K.box(F, sS, sN, tE, tV, HO + 0.15, h0, ZED2);
  // fasády: sokl, spáry, okna a výlohy na delších volných hranách
  for (const e of K.hrany(F, P)) {
    if (e.L < 2) continue;
    pas(e.A, e.B, D0, 0.5, SOKL, 0.04);
    const us = []; for (let u = 2; u < e.L - 1; u += 3) us.push(u);
    K.pilastry(F, e.A, e.B, us, 0.12, 0.05, 0.5, HO - 0.1, ZED2);
    if (e.L < 6 || e.soused > 0.5) continue;
    if (e.n[1] < -0.8 || e.n[0] < -0.8) K.okna(F, e.A, e.B, { rady: [[0.5, 3.2]], rozestup: 3.4, sirka: 2.8, okraj: 2.5, sklo: SKLO, ram: '#8a9096', ramS: 0.1, parapet: false, sviti: 0.5 });
    else K.okna(F, e.A, e.B, { rady: [[3.4, 4.3]], rozestup: 5, sirka: 3.0, okraj: 2.5, sklo: SKLO, ram: null, parapet: false, sviti: 0.2 });
  }
  // stříška nad vstupem v JV rohu (světlý pruh na jižním okraji na ortu)
  K.box(F, sS - 2.2, sS + 0.2, tE - 2.0, tV + 2, 3.4, 3.75, '#d9dad6', { top: '#c4c6c3' });
}
