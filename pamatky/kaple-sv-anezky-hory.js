// Kaple sv. Anežky Přemyslovny, Hory (náves, 1900, obnova 1995). Modelář: modelar-27a.
// Malá obdélná kaple se sedlovou střechou z tmavého plechu, žlutá omítka, bílé nárožní pilastry a římsy, průčelí k jihu
// s lomeným (gotizujícím) portálem v bílé šambráně, nad štítem bílý podstavec a tmavá oplechovaná zvonička s oblouky,
// jehlanovou stříškou, makovicí a křížem. V bocích po jednom lomeném okně. Před kaplí pomník padlým (šedá stéla na stupních).
// Podle fotek z Commons 01–06 (průčelí, západní bok), ortofota (kaple pod korunou stromu) a odhadu výšek (laser bez bodů).
// Rámec K.F: s podél kaple (+s = jih, průčelí), t napříč (+t = východ k silnici).
export default function (M, K) {
  const F = K.F, D = K.dno;
  const ZLUTA = '#e8c75a', BILA = '#ebe8df', STR = '#474c52', VEZ = '#3c4146', SKLO = '#2f363e', DVERE = '#6a4630', SOKL = '#a29d92';
  const S0 = -M.ram.L / 2, S1 = M.ram.L / 2, T0 = -M.ram.W / 2, T1 = M.ram.W / 2;
  const EH = 3.6, VR = 2.4, HR = EH + VR;                     // okap, výška střechy, hřeben

  K.stromyPryc(F, 0, 0, 3.6);                                  // obecné stromy z dat nesmí růst skrz kapli

  // ---------- hmota ----------
  const P = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]];
  K.hranol(F, P, D, 0.3, SOKL, { vicko: false });
  K.hranol(F, P, 0.3, EH, ZLUTA, { vicko: false });
  K.rimsa(F, P, EH - 0.28, 0.28, 0.16, BILA);
  // bílé nárožní pilastry (všechny čtyři strany, u průčelí výraznější)
  for (let i = 0; i < 4; i++) {
    const A = P[i], B = P[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.pilastry(F, A, B, [0.3, L - 0.3], 0.55, 0.1, 0.0, EH - 0.28, BILA);
  }
  // ---------- průčelí (jih) ----------
  { const A = [S1, T0], B = [S1, T1], L = T1 - T0;
    K.dvere(F, A, B, L / 2, 1.15, 2.25, { oblouk: 'lom', barva: DVERE, ram: BILA, ramS: 0.2, od: 0.05 });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, rady: [[2.25, 2.3]], sirka: 1.15, oblouk: 'lom', sklo: SKLO, ram: null, parapet: false, sviti: 0.2, od: 0.06 });
    // štít: žlutá plocha (sedlo), bílá lemovací římsa po krajnicích
    K.lem(F, A, B, [[-0.15, EH - 0.05], [L / 2, HR - 0.05], [L + 0.15, EH - 0.05]], BILA, 0.22, 0.3, -0.12); }
  // ---------- boky: po jednom lomeném okně, zadní stěna bez oken ----------
  K.okna(F, [S0, T0], [S1, T0], { pozice: [(S1 - S0) * 0.42], pocet: 1, rady: [[1.0, 2.3]], sirka: 0.75, oblouk: 'lom', sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, sviti: 0.15, od: 0.05 });
  K.okna(F, [S1, T1], [S0, T1], { pozice: [(S1 - S0) * 0.58], pocet: 1, rady: [[1.0, 2.3]], sirka: 0.75, oblouk: 'lom', sklo: SKLO, ram: BILA, ramS: 0.16, parapet: true, sviti: 0.15, od: 0.05 });
  // ---------- střecha ----------
  K.sedlo(F, S0, S1, T0, T1, EH, VR, STR, { presah: 0.25, stit: ZLUTA, tasky: false });

  // ---------- zvonička nad průčelím ----------
  { const sc = S1 - 0.55, w = 1.1, hw = w / 2;
    K.box(F, sc - hw, sc + hw + 0.05, -hw, hw, EH + 0.7, HR + 0.35, BILA);                     // bílý podstavec ve štítu
    K.box(F, sc - hw - 0.08, sc + hw + 0.13, -hw - 0.08, hw + 0.08, HR + 0.35, HR + 0.5, BILA);
    const z0 = HR + 0.5, z1 = z0 + 1.55;
    const Q = [[sc - hw, -hw], [sc + hw, -hw], [sc + hw, hw], [sc - hw, hw]];
    K.hranol(F, Q, z0, z1, VEZ);
    for (let i = 0; i < 4; i++) K.okna(F, Q[i], Q[(i + 1) % 4], { pocet: 1, sirka: 0.5, rady: [[z0 + 0.45, z0 + 1.05]], oblouk: 'pul', sklo: '#1f2327', ram: null, parapet: false, sviti: 0, od: 0.03 });
    K.box(F, sc - hw - 0.15, sc + hw + 0.15, -hw - 0.15, hw + 0.15, z1, z1 + 0.12, VEZ);
    const G = F.sub(sc, 0);
    K.jehlan(G, 0, 0, (hw + 0.15) * Math.SQRT2, 0.05, z1 + 0.12, z1 + 1.45, 4, VEZ, { buf: 'X' });
    K.koule(G, 0, 0, z1 + 1.45, 0.16, VEZ);
    K.kriz(G, 0, 0, z1 + 1.75, 0.85, '#2e3134'); }

  // ---------- pomník padlým před kaplí (stéla na dvou stupních, mírně zvětšený) ----------
  { const G = F.sub(S1 + 3.4, -0.5, Math.PI / 2), z = K.vyskaF(G, 0, 0), KAM = '#a8a59d';
    K.box(G, -1.0, 1.0, -0.75, 0.75, z - 0.5, z + 0.2, K.sv(KAM, 0.9));
    K.box(G, -0.75, 0.75, -0.5, 0.5, z + 0.2, z + 0.4, K.sv(KAM, 0.95));
    K.box(G, -0.55, 0.55, -0.3, 0.3, z + 0.4, z + 0.9, KAM);
    K.box(G, -0.45, 0.45, -0.17, 0.17, z + 0.9, z + 2.4, KAM);
    K.box(G, -0.5, 0.5, -0.21, 0.21, z + 2.4, z + 2.52, K.sv(KAM, 1.05)); }
}
