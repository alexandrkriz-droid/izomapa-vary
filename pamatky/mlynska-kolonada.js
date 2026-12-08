// Mlýnská kolonáda (Josef Zítek 1871–81, prodloužena 1893): neorenesanční sloupová síň z pískovce podél Teplé.
// Rám: s podél kolonády (+s = JV, k Vřídlu), t napříč (+t = SV = průčelí se sloupy k promenádě, −t = JZ = zadní zeď do svahu).
// Mapa (od JZ) vidí hlavně zadní pískovcovou zeď s pilastry, plochou terasu s balustrádou a vázami, atiky dvou
// tympanonových rizalitů se 12 sochami měsíců a půlkruhovou terasu vzadu. Průčelí se sloupy je vidět z JV/SV/SZ.
export default function (M, K) {
  const F = K.F, P = K.pudorys(0, F);
  const PISK = '#d6c7a2', PISK2 = '#c7b58e', RIMSA = '#e2d5b4', SLOUP = '#9f9b93', PATKA = '#cdbd98';
  const VNITR = '#8f8068', TERASA = '#c3bba9', SOCHA = '#b5a585', DLAZBA = '#8e8a80';

  // ---- pomocné: ořez polygonu polorovinou f(s, t) <= 0 (Sutherland–Hodgman) ----
  const clip = (Q, f) => {
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa <= 0) out.push(a);
      if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out.length >= 3 ? out : null;
  };
  const S_W = -38.7;                 // hranice nižšího SZ křídla (prodloužení 1893)
  const TC = 6.0;                    // vnitřní zeď kolonády (za ní uzavřená část do svahu)
  const TR = -0.5;                   // zadní líc hlavní hmoty; co je za ním, jsou přístavky
  const H0 = -1.0;                   // úroveň promenády před sloupy (terén padá k řece)
  // výšky: hlavní část a nižší křídlo
  const HL = { ct: H0 + 7.0, ent: H0 + 8.4, bal: 1.0 };
  const HW = { ct: H0 + 5.8, ent: H0 + 7.0, bal: 0.9 };

  const Pm = clip(P, ([s]) => S_W - s);                       // hlavní část
  const Pw = clip(P, ([s]) => s - S_W);                       // SZ křídlo
  const PmT = clip(Pm, ([, t]) => TR - t);                     // hlavní část bez zadních přístavků (terasa)
  const hm = (Q, f) => (Q ? clip(Q, f) : null);

  // ---- hmota: zadní uzavřená část + kladí nad sloupy + podlaha kolonády ----
  function cast(Q, H, { sAnnex = null } = {}) {
    const zad = hm(hm(Q, ([, t]) => t - TC), ([, t]) => TR - t);
    const pred = hm(Q, ([, t]) => TC - t);
    if (zad) {
      K.hranol(F, zad, K.dno, H.ent, PISK, { vicko: TERASA });
      // zadní a boční líce: pilastry, spárořez, kordon (jen hrany ven, ne vnitřní zeď kolonády)
      for (const e of K.hrany(F, zad)) {
        if (e.L < 2) continue;
        if (e.n[1] > 0.7) {                                   // vnitřní zeď kolonády: tmavší, arkády s nikami
          K.quad('X', F, [...e.A, H0 + 0.3], [...e.B, H0 + 0.3], [...e.B, H.ct], [...e.A, H.ct], VNITR);
          K.okna(F, e.A, e.B, { rady: [[H0 + 0.4, H0 + 4.6]], rozestup: 5.5, sirka: 2.4, oblouk: 'pul', sklo: '#5b5144', ram: PISK2, ramS: 0.25, parapet: false, sviti: 0.2, od: 0.06 });
          continue;
        }
        const n = Math.max(1, Math.round(e.L / 5.5)), poz = [];
        for (let i = 0; i <= n; i++) poz.push(e.L * i / n);
        K.pilastry(F, e.A, e.B, poz.map((u) => Math.min(e.L - 0.4, Math.max(0.4, u))), 0.8, 0.22, K.dno, H.ct, PISK2);
        K.pasy(F, e.A, e.B, H0 + 0.5, H.ct, 0.75, K.sv(PISK, 0.9));
        K.okna(F, e.A, e.B, { rady: [[H0 + 2.6, H0 + 4.4]], rozestup: 5.5, sirka: 2.6, okraj: 2.75, sklo: K.sv(PISK, 0.93), ram: PISK2, ramS: 0.14, parapet: false, sviti: 0, od: 0.03 });   // vpadlá zrcadla mezi pilastry
      }
    }
    if (pred) {
      K.hranol(F, pred, K.dno, H0 + 0.3, PATKA, { vicko: '#c9c1b0' });        // podlaha / stupeň kolonády
      K.hranol(F, pred, H.ct, H.ent, PISK, { vicko: TERASA });              // kladí a strop
    }
  }
  cast(Pm, HL); cast(Pw, HW);
  // hlavní římsa (zubořez jako pás stínu) a balustráda kolem terasy
  K.rimsa(F, PmT, HL.ent - 0.45, 0.45, 0.45, RIMSA);
  K.rimsa(F, PmT, HL.ct + 0.45, 0.12, 0.08, K.sv(PISK, 0.85));
  if (Pw) { K.rimsa(F, Pw, HW.ent - 0.4, 0.4, 0.4, RIMSA); K.rimsa(F, Pw, HW.ct + 0.4, 0.12, 0.08, K.sv(PISK, 0.85)); }

  // ---- přístavky vzadu (za TR): půlkruhová terasa uprostřed, u JV rizalitu plná hmota ----
  const zaTR = clip(P, ([, t]) => t - TR);
  const HA = 3.4;
  if (zaTR) {
    const apsida = clip(zaTR, ([s]) => s - 30), jv = clip(zaTR, ([s]) => 30 - s);
    if (apsida) {
      K.hranol(F, apsida, K.dno, HA, PISK, { vicko: DLAZBA });
      K.rimsa(F, apsida, HA - 0.35, 0.35, 0.3, RIMSA);
      for (const e of K.hrany(F, apsida)) {
        if (e.L < 0.8 || e.n[1] > 0.7) continue;
        K.balustrada(F, e.A, e.B, HA, 0.95, PISK, { krok: 0.5 });
        if (e.L > 3) K.pasy(F, e.A, e.B, K.dno + 0.5, HA - 0.4, 0.75, K.sv(PISK, 0.9));
      }
      // paprsčitá dlažba (podle ortofota)
      const c0 = [7.75, -6.2];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI + Math.PI * i / 10, d = [Math.cos(a), Math.sin(a)];
        const p = (r, w) => [c0[0] + d[0] * r - d[1] * w, c0[1] + d[1] * r + d[0] * w, HA + 0.02];
        K.quad('X', F, p(2.5, -0.12), p(8.2, -0.12), p(8.2, 0.12), p(2.5, 0.12), '#d2cab8');
      }
    }
    if (jv) { K.hranol(F, jv, K.dno, HL.ent, PISK, { vicko: TERASA }); K.rimsa(F, jv, HL.ent - 0.45, 0.45, 0.45, RIMSA); }
  }

  // ---- sloupy (šedá žula, pískovcové patky a korintské hlavice) ----
  function rada(s0, s1, t, n, H, r = 0.33) {
    for (let i = 0; i < n; i++) {
      const s = s0 + (s1 - s0) * (n > 1 ? i / (n - 1) : 0.5), G = F.sub(s, t);
      K.box(G, -0.45, 0.45, -0.45, 0.45, H0 + 0.3, H0 + 1.35, PATKA);
      K.valec(F, s, t, r, H0 + 1.35, H.ct - 0.55, 8, SLOUP);
      K.jehlan(F, s, t, r * 1.1, r * 1.7, H.ct - 0.6, H.ct, 8, PATKA, { buf: 'X', vicko: true });
    }
  }
  const PAV = [[-37.0, -26.7], [42.3, 52.6]];               // tympanonové rizality (předstupují do t 14.7)
  rada(PAV[0][1] + 1.3, PAV[1][0] - 1.3, 13.0, 25, HL);    // přední řada
  rada(PAV[0][1] + 1.3, PAV[1][0] - 1.3, 9.6, 25, HL);     // vnitřní řada
  rada(-49.6, -39.6, 12.6, 5, HW, 0.3);
  rada(-49.6, -39.6, 9.2, 5, HW, 0.3);
  // nárožní plné bloky na koncích
  K.box(F, -54.3, -50.9, TC, 13.4, K.dno, HW.ct, PISK);
  K.box(F, 52.6, 54.2, TC, 13.4, K.dno, HL.ct, PISK);
  K.box(F, -38.9, -37.0, TC, 13.5, K.dno, HL.ct, PISK);      // přechod mezi nižším křídlem a SZ rizalitem

  // ---- rizality s tympanony, atikou a sochami (12 alegorií měsíců, po 6 na každém) ----
  for (const [p0, p1] of PAV) {
    const T1 = 14.6, w = p1 - p0;
    // sdružené sloupy v průčelí rizalitu
    for (const s of [p0 + 0.9, p0 + 2.0, p1 - 2.0, p1 - 0.9]) rada(s, s, T1 - 0.5, 1, HL, 0.38);
    rada(p0 + 3.6, p1 - 3.6, T1 - 0.5, 2, HL, 0.36);
    // atika nad rizalitem (od zadní zdi po čelo)
    K.box(F, p0, p1, TR, T1, HL.ent - 0.1, HL.ent + 1.2, PISK);
    K.box(F, p0 - 0.15, p1 + 0.15, TR - 0.15, T1 + 0.15, HL.ent + 1.2, HL.ent + 1.45, RIMSA);
    // tympanon (štít) do průčelí
    K.stit(F, [p1 + 0.2, T1 + 0.1], [p0 - 0.2, T1 + 0.1], HL.ent - 0.1, 2.3, RIMSA, 'troj', { tl: 0.6, od: -0.3 });
    // sochy na atice za štítem
    for (let i = 0; i < 6; i++) {
      const s = p0 + 0.9 + (w - 1.8) * i / 5, t = i % 2 ? 11.6 : 12.4;
      K.box(F.sub(s, t), -0.35, 0.35, -0.35, 0.35, HL.ent + 1.45, HL.ent + 1.9, PISK2);
      K.socha(F, s, t, HL.ent + 1.9, 2.1, SOCHA, { a: Math.PI / 2, ruka: i % 2 === 0 });
    }
  }

  // ---- balustráda s podstavci a vázami po obvodu terasy ----
  function balustrada(Q, H, zKraj = 0.35) {
    if (!Q) return;
    const In = K.odsad(Q, -zKraj);
    for (const e of K.hrany(F, In)) {
      if (e.L < 1.2) continue;
      // přeskoč úseky uvnitř atiky rizalitů
      const mid = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
      if (H === HL && PAV.some(([a, b]) => mid[0] > a - 0.2 && mid[0] < b + 0.2 && Math.abs(e.n[0]) < 0.5)) {
        // hrana podél s: rozděl a vynech část nad rizalitem
        const a0 = Math.min(e.A[0], e.B[0]), a1 = Math.max(e.A[0], e.B[0]);
        for (const [p0, p1] of PAV) if (mid[0] > p0 - 0.2 && mid[0] < p1 + 0.2) {
          const kusy = [[a0, Math.max(a0, p0)], [Math.min(a1, p1), a1]].filter(([x, y]) => y - x > 1.2);
          for (const [x, y] of kusy) { const tt = e.A[1] + (e.B[1] - e.A[1]) * ((x + y) / 2 - e.A[0]) / ((e.B[0] - e.A[0]) || 1); vazy([x, tt], [y, tt], H); }
        }
        continue;
      }
      vazy(e.A, e.B, H);
    }
  }
  function vazy(A, B, H) {
    K.balustrada(F, A, B, H.ent, H.bal, PISK, { krok: 0.5 });
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(L / 5.5));
    for (let i = 0; i <= n; i++) {
      const k = i / n, s = A[0] + (B[0] - A[0]) * k, t = A[1] + (B[1] - A[1]) * k;
      K.box(F.sub(s, t), -0.3, 0.3, -0.3, 0.3, H.ent, H.ent + H.bal + 0.15, PISK2);
      K.rotace(F, s, t, H.ent + H.bal + 0.15, [[0.12, 0], [0.32, 0.2], [0.38, 0.45], [0.2, 0.6], [0.02, 0.62]], 6, PISK2, { buf: 'X' });
    }
  }
  balustrada(PmT, HL); balustrada(Pw, HW);
  // dlažba terasy: příčné spáry po 5,5 m a podélný pás (ortofoto ukazuje dlážděnou vyhlídkovou terasu)
  const spara = K.sv(TERASA, 0.88);
  for (let s = PAV[0][1] + 2.75; s < PAV[1][0] - 1; s += 5.5) K.quad('X', F, [s - 0.12, TR + 0.4, HL.ent + 0.02], [s + 0.12, TR + 0.4, HL.ent + 0.02], [s + 0.12, 13.2, HL.ent + 0.02], [s - 0.12, 13.2, HL.ent + 0.02], spara);
  for (const t of [3.2, 9.8]) K.quad('X', F, [PAV[0][1], t - 0.15, HL.ent + 0.02], [PAV[1][0], t - 0.15, HL.ent + 0.02], [PAV[1][0], t + 0.15, HL.ent + 0.02], [PAV[0][1], t + 0.15, HL.ent + 0.02], spara);
}
