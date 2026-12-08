// Hotel Lafonte, Majakovského 707, Karlovy Vary-Rybáře: pětipodlažní hotel s plochou střechou. Západní fasáda k ulici:
// béžové přízemí s okny a nad ním prosklená obvodová stěna (modrošedé sklo v rastru) přes 2.–5. podlaží; jižní třetina
// domu vystupuje ~1,2 m k ulici jako omítnutý blok s okny. Na střeše dvě pole fotovoltaiky (ortofoto).
// Rámec F: s = sever (a = 89,7°), t = západ (+t k ulici). Výšky z laseru DMP 1G: střecha 17,5 m, atika ~17,8.
// Sever je přilepený k vyššímu hotelu (Majakovského 1032) – štítová zeď bez oken. Bez nápisů.
export default function (M, K) {
  const F = K.F, D = K.dno;
  const OM = '#d9cfae', OM_SV = '#e6dfc6', SOKL = '#a59d86', SKLO = '#7389a0', SKLO_TM = '#55687b', RAM = '#8b9299', STR = '#b9b9b4';
  const N = 17.2, J = -17.2, V = -4.8, Z1 = 6.0, Z2 = 7.3, SK = -2.0, HS = 17.4;   // sever, jih, východ, západ sev./již. části, předěl, střecha
  // ---------- hmota ----------
  const P = [[J, V], [N, V], [N, Z1], [SK, Z1], [SK, Z2], [J, Z2]];          // proti směru hodin (s, t)
  K.hranol(F, P, D, 0.6, SOKL, { vicko: false });
  K.hranol(F, P, 0.6, HS, OM, { vicko: STR, vickoBuf: 'R' });
  K.box(F, -7.6, -1.9, -7.2, V + 0.05, D, HS + 0.6, OM, { top: STR });      // schodiště na východě
  K.rimsa(F, P, HS, 0.45, 0.15, OM_SV);
  const rady5 = [[1.1, 2.7], [4.6, 6.2], [7.9, 9.5], [11.2, 12.8], [14.4, 15.9]];
  // ---------- západ: prosklená stěna severní části ----------
  const A = [N, Z1], B = [SK, Z1];                                          // vnějšek vpravo = +t (západ)
  K.okna(F, A, B, { rady: [[0.9, 3.0]], rozestup: 3.2, sirka: 2.1, okraj: 1.2, sklo: SKLO_TM, ram: OM_SV, ramS: 0.12, parapet: false, sviti: 0.3 });
  K.box(F, SK + 0.3, N - 0.6, Z1, Z1 + 0.35, 3.55, 3.85, OM_SV);           // markýza / římsa nad přízemím
  K.box(F, SK + 0.3, N - 0.6, Z1, Z1 + 0.18, 3.85, HS - 0.15, SKLO, { top: RAM });
  for (let s = SK + 0.3; s <= N - 0.55; s += 1.5) K.box(F, s - 0.05, s + 0.05, Z1 + 0.18, Z1 + 0.24, 3.85, HS - 0.15, RAM);
  for (let h = 3.85 + 1.65; h < HS - 0.3; h += 1.65) K.box(F, SK + 0.3, N - 0.6, Z1 + 0.18, Z1 + 0.22, h - 0.04, h + 0.04, RAM);
  K.pasy(F, B, A, 3.85, HS - 0.15, 3.3, SKLO_TM, { od: 0.2 });
  // ---------- jižní blok a ostatní strany s okny ----------
  const okna = (A, B, o = {}) => K.okna(F, A, B, { rady: rady5, sirka: 1.3, rozestup: 3.0, okraj: 1.2, ram: null, sklo: '#3f4b58', parapet: true, ...o });
  okna([SK, Z2], [J, Z2]);                                                   // západ jižního bloku
  okna([J, Z2], [J, V]);                                                     // jih
  okna([J, V], [-7.6, V], { okraj: 1.4 });                                   // východ
  okna([-1.9, V], [N, V], { okraj: 1.4 });
  okna([SK, Z1], [SK, Z2], { pocet: 1, okraj: 0.2, sirka: 0.6 });
  // ---------- střecha: fotovoltaika ----------
  const fve = (s0, s1, t0, t1) => { for (let s = s0; s < s1 - 0.5; s += 1.75) K.box(F, s, Math.min(s + 1.6, s1), t0, t1, HS + 0.15, HS + 0.45, '#2f3a4b', { top: '#36465c' }); };
  fve(0.7, 11.9, -3.0, 5.2);
  fve(-16.6, -2.4, -3.0, 5.2);
  for (const [s, t] of [[13.5, 2.0], [14.6, -1.2], [-0.8, 1.0]]) K.box(F, s - 0.6, s + 0.6, t - 0.6, t + 0.6, HS, HS + 1.0, '#c9cac6');
}
