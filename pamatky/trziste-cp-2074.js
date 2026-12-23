// Tržiště 2074: dva přízemní krámky na jižním konci řady pod skalní zdí, jižní stěnou těsně u Tržní kolonády
// (vlastní model), na severu navazuje čp. 2073. Výlohy jen do ulice (východ), nad nimi pás s nadsvětlíky a bílá dřevěná lišta
// s vykrajovanými zuby, plochá světle šedá střecha (ortofoto). Fotka chybí: odhad podle sousedního krámku 2073 (Commons 010)
// a laseru (sever 6,5 m, jih 5,5 m; maximum 7,9 m na jižní hraně patří střeše kolonády).
// Pomocná funkce: řada přízemních krámků (půdorysy z dat, plochá střecha s atikou, výlohy a bílá dřevěná ozdobná lišta
// s vykrajovanými zuby na stranách do ulice). o.dily[i] = {h (vršek nad chodníkem), strecha, zed, vyloha (barva rámu výloh),
// ulice: ['V', 'J', …] světové strany stěn s výlohami, slepe: strany s okny bez výloh}. Výšky nad nejnižším terénem u krámku.
function kramky(M, K, o) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  let zs = 0;
  for (const b of M.budovy) for (const [x, y] of b.p) zs = Math.min(zs, K.vyska(x, y) - M.g);
  for (const [x, y] of (o.chodnik || [])) zs = Math.min(zs, K.vyska(x - OX, y - OY) - M.g);
  const G = K.svet.sub(0, 0, 0, zs), DNO = Math.min(K.dno - zs, -0.5);
  const BILA = '#f1ede4', SKLO = '#2c343e', SOKL = '#8f8a84';
  M.budovy.forEach((b, i) => {
    const d = o.dily[i] || o.dily[0];
    const P = K.zjednodus(K.ccw(b.p), 0.2), H = d.h;
    K.hranol(G, P, DNO, 0.3, SOKL, { vicko: false });
    K.hranol(G, P, 0.3, H, d.zed || '#e9e2d4', { vicko: d.strecha || '#8a8784' });
    K.rimsa(G, P, H - 0.25, 0.32, 0.06, d.atika || BILA, { top: K.sv(d.atika || BILA, 0.9) });
    for (const e of K.hrany(G, P)) {
      if (e.L < 1.4) continue;
      const vyl = (d.ulice || []).includes(e.sv), sl = (d.slepe || []).includes(e.sv);
      if (!vyl && !sl) continue;
      const n = Math.max(1, Math.round((e.L - 0.6) / 2.3)), poz = Array.from({ length: n }, (_, k) => e.L * (k + 0.5) / n);
      if (sl) { K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 0.9, rady: [[1.1, 2.4]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false }); continue; }
      const sw = Math.min(1.9, e.L / n - 0.45), V = d.vyloha || '#6b4a32';
      K.box(G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), 0.05, e.L - 0.05, -0.08, 0.02, 0.3, 2.95, V);   // rám parteru
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: sw, rady: [[0.45, 2.75]], sklo: SKLO, ram: null, parapet: false, sviti: 0.7, od: 0.1 });
      if (H > 4.6) K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: sw, rady: [[3.2, H - 1.35]], sklo: SKLO, ram: null, parapet: false, sviti: 0.4, od: 0.04 });   // nadsvětlíky / mezanin
      // bílá dřevěná lišta s vykrajovanými zuby
      const h1 = H - 0.4, h0 = H - 1.2, kr = 0.42, m = Math.max(2, Math.round(e.L / kr)), prof = [[0, h1], [e.L, h1], [e.L, h0]];
      for (let k = m; k > 0; k--) { const u = e.L * k / m; prof.push([u - e.L / m / 2, h0 + 0.18]); prof.push([u - e.L / m, h0]); }
      K.profil(G, e.A, e.B, prof, 0.1, BILA, { od: 0.02 });
      K.box(G.sub(e.A[0], e.A[1], Math.atan2(e.B[1] - e.A[1], e.B[0] - e.A[0])), -0.05, e.L + 0.05, -0.3, 0.02, h1, h1 + 0.12, BILA);   // stříška nad lištou
    }
  });
  return { G, zs };
}
export default function (M, K) {
  const dily = M.budovy.map((b) => (b.p.length === 5
    ? { h: 5.6, strecha: '#c4c1ba', zed: '#e8e1d3', vyloha: '#3a4a40', ulice: ['V', 'SV', 'JV'] }
    : { h: 6.3, strecha: '#cbc8c1', zed: '#ebe4d6', vyloha: '#5a3c2c', ulice: ['V', 'SV', 'JV'] }));
  kramky(M, K, { chodnik: [[1539.6, 1049.0]], dily });
}
