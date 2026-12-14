// Hasičská zbrojnice Březová (Hamerská 170). Modelář: modelar-a.
// Přízemní budova s plochou střechou, na SV přiléhá k obecnímu úřadu. Šedá omítka, nahoře pod atikou výrazný červený
// pás, červený sokl, do Hamerské (JV) velká sekční garážová vrata (světle šedá s pásem oken nahoře). Pruh podél
// obecního úřadu kryje tmavá plechová pultová stříška (ortofoto). Bez nápisů a vývěsek.
// Podle fotek z Commons 02 a 03 (zbrojnice v popředí fotek obecního úřadu, 2019: uliční průčelí u úřadu, vrata, pásy),
// ortofota a laseru (4,9–5,1 m). JZ čelo, zadní strana a vrata dál od úřadu na fotkách nejsou: odhad ve stylu
// viditelného průčelí. Rámec K.F: s podél ulice (+s = SV k úřadu), t napříč (−t = JV, ulice).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const SEDA = '#8f9396', CERV = '#b2322e', STR = '#b9bab6', PLECH = '#5a4038', VRATA = '#c9ccce', SKLO = '#3a434d';
  const S0 = -8.57, S1 = 8.4, T0 = -5.48, T1 = 5.48, H = 5.0;

  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, P, D, 0.45, CERV, { vicko: false });            // červený sokl
  K.hranol(F, P, 0.45, H - 1.05, SEDA, { vicko: false });
  K.hranol(F, P, H - 1.05, H, CERV, { vicko: false });        // červený pás pod atikou
  K.rimsa(F, P, H - 0.08, 0.12, 0.06, '#d9d9d6');             // oplechování atiky
  K.deska(F, K.odsad(P, -0.25), H - 0.25, STR, { buf: 'R' });  // plochá střecha za atikou
  for (const e of K.hrany(F, P)) K.profil(F, e.A, e.B, [[0, H - 0.25], [e.L, H - 0.25], [e.L, H], [0, H]], 0.25, CERV, { od: -0.25 });
  // pultová stříška podél obecního úřadu
  { const s0 = S1 - 3.0, p = 0.2; K.quad('R', F, [s0 - p, T0 - p, H + 0.05], [S1, T0 - p, H + 0.7], [S1, T1 + p, H + 0.7], [s0 - p, T1 + p, H + 0.05], PLECH);
    K.tri('X', F, [s0 - p, T0 - p, H], [S1, T0 - p, H], [S1, T0 - p, H + 0.7], CERV); }

  // ---------- uliční průčelí (JV): tři vrata ----------
  const A = [S0, T0], B = [S1, T0];
  for (const u of [3.1, 8.5, 13.9]) {
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 3.3, rady: [[0.45, 3.4]], sklo: VRATA, ram: '#6e7377', ramS: 0.12, parapet: false, sviti: 0, od: 0.05 });
    K.okna(F, A, B, { pozice: [u], pocet: 1, sirka: 3.1, rady: [[2.75, 3.15]], sklo: SKLO, ram: null, parapet: false, sviti: 0.2, od: 0.07 });
    const G = F.sub(S0 + u, T0, 0);                              // vodorovné lamely sekčních vrat
    for (let h = 0.95; h < 2.7; h += 0.5) K.box(G, -1.6, 1.6, -0.09, -0.05, h, h + 0.05, '#a9adb0');
  }
  K.dvere(F, A, B, 16.4, 0.95, 2.2, { barva: '#6a6e72', ram: '#6e7377', ramS: 0.08, h0: 0.45, od: 0.05 });
  // ---------- JZ čelo a zadní strana (odhad) ----------
  K.dvere(F, [S0, T1], [S0, T0], 3.6, 1.0, 2.2, { barva: '#6a6e72', ram: '#6e7377', ramS: 0.08, h0: 0.45, od: 0.05 });
  K.okna(F, [S0, T1], [S0, T0], { pozice: [7.3], pocet: 1, sirka: 1.4, rady: [[1.4, 2.8]], sklo: SKLO, ram: '#dcdcd8', ramS: 0.08, parapet: true, sviti: 0.3, od: 0.05 });
  K.okna(F, [S1, T1], [S0, T1], { pozice: [3.5, 8.0, 12.5], pocet: 3, sirka: 1.3, rady: [[1.6, 2.9]], sklo: SKLO, ram: '#dcdcd8', ramS: 0.08, parapet: true, sviti: 0.3, od: 0.05 });
}
