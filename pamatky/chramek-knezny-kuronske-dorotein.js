// Dorotin altán (chrámek kněžny Kuronské, Dorothein gloriet), Karlovy Vary, 1791 (F. Knoll). Modelář: modelar-e.
// Klasicistní kruhový altán na žulovém ostrohu nad Teplou: osm jónských sloupů na hranolových podstavcích, modré kladí
// s vyloženou římsou, světlý podhled, žebrovaná kupole z plechu (tmavě šedá) s makovicí. Dlážděná plošina se zábradlím,
// pod ní k silnici a řece žulová skála (doplněná jen tam, kde je terén mapy výrazně níž než plošina).
// Podle fotek z Commons (03 detail, 07 a 06 skála od silnice, 01, 05, 09) a ortofota (kupole ~5 m, bod opraven o ~5 m k jihu).
// Rámec K.F: s = východ, t = sever.
export default function (M, K) {
  const F = K.F;
  const SOKL = '#c7bfaa', SLOUP = '#cdc9bf', HLAVICE = '#d9d5ca', MODRA = '#3b5676', MODRA2 = '#30475f', PODHLED = '#e2ded2';
  const KUPOLE = '#5e6567', ZEBRO = '#4d5355', DLAZBA = '#a8998a', SKALA = '#8a8379', SKALA2 = '#7a746b', ZELEZO = '#4b5a52';

  // ---------- plošina na skále ----------
  const RP = 3.3;
  let zmax = -1e9, zmin = 1e9;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, z = K.vyskaF(F, Math.cos(a) * 2.2, Math.sin(a) * 2.2); zmax = Math.max(zmax, z); zmin = Math.min(zmin, z); }
  const zc = K.vyskaF(F, 0, 0), z0 = Math.max(zc + 2.2, zmax + 0.3);                        // podlaha plošiny: skalní ostroh nad stezkou (foto 06, 07)
  K.stromyPryc(F, 0, 0, 4.0);
  K.jehlan(F, 0, 0, RP, RP, Math.min(zmin, zc) - 0.6, z0, 14, SKALA2, { buf: 'X', vicko: DLAZBA, rot: 0.2 });
  // žulová skála tam, kde terén kolem spadá (k silnici a řece): nepravidelné bloky od terénu po plošinu
  for (let i = 0; i < 14; i++) {
    const a = (i + 0.5) / 14 * Math.PI * 2, r = RP + 0.9, zt = K.vyskaF(F, Math.cos(a) * r, Math.sin(a) * r);
    if (z0 - zt < 0.6) continue;
    const rr = RP + 0.1 + K.hash(i, 5) * 0.5, sx = Math.cos(a) * rr, sy = Math.sin(a) * rr, zb = K.vyskaF(F, sx, sy) - 0.6;
    const r0 = 1.0 + K.hash(i, 2) * 0.5, top = z0 - 0.15 - K.hash(i, 9) * 0.7, rot = K.hash(i, 3) * 3;
    K.jehlan(F, sx, sy, r0, r0 * 0.85, zb, top - 0.5, 5, K.hash(i, 7) > 0.5 ? SKALA : SKALA2, { buf: 'X', rot });   // žulové bloky (kvádrový rozpad)
    K.jehlan(F, sx, sy, r0 * 0.85, r0 * 0.55, top - 0.5, top, 5, SKALA, { buf: 'X', rot, vicko: true });
  }
  // zábradlí po okraji plošiny (kromě vstupu ze stezky na severovýchodě)
  for (let i = 0; i < 14; i++) {
    if (i === 1 || i === 2) continue;
    const a0 = i / 14 * Math.PI * 2 + 0.2, a1 = (i + 1) / 14 * Math.PI * 2 + 0.2, r = RP - 0.15;
    K.balustrada(F, [Math.cos(a0) * r, Math.sin(a0) * r], [Math.cos(a1) * r, Math.sin(a1) * r], z0, 1.0, ZELEZO, { krok: 1.4, sokl: false });
  }

  // ---------- altán ----------
  const RS = 1.95, HP = 1.05, HS = HP + 3.0, HK = HS + 0.85;    // poloměr sloupů, podstavce, sloupy, kladí
  K.jehlan(F, 0, 0, 2.35, 2.35, z0 - 0.1, z0 + 0.12, 16, K.sv(SOKL, 0.95), { buf: 'X', vicko: true, rot: 0 });   // stupeň
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) / 8 * Math.PI * 2, s = Math.cos(a) * RS, t = Math.sin(a) * RS, G = F.sub(s, t, a);
    K.box(G, -0.36, 0.36, -0.36, 0.36, z0 + 0.12, z0 + 0.22, K.sv(SOKL, 0.92));
    K.box(G, -0.31, 0.31, -0.31, 0.31, z0 + 0.22, z0 + HP - 0.1, SOKL);
    K.box(G, -0.35, 0.35, -0.35, 0.35, z0 + HP - 0.1, z0 + HP, K.sv(SOKL, 1.05));
    K.jehlan(F, s, t, 0.21, 0.21, z0 + HP, z0 + HP + 0.15, 8, HLAVICE, { buf: 'X', rot: 0 });                   // patka
    K.jehlan(F, s, t, 0.17, 0.145, z0 + HP + 0.15, z0 + HS - 0.25, 8, SLOUP, { buf: 'X', rot: 0 });
    K.box(G, -0.17, 0.17, -0.28, 0.28, z0 + HS - 0.25, z0 + HS - 0.1, HLAVICE);                                // jónská hlavice (voluty)
    K.box(G, -0.24, 0.24, -0.24, 0.24, z0 + HS - 0.1, z0 + HS, HLAVICE);
  }
  // lavička uvnitř
  { const G = F.sub(0.3, 0.9, 0.4); K.box(G, -0.7, 0.7, -0.2, 0.2, z0 + 0.5, z0 + 0.56, '#6e5a44'); K.box(G, -0.7, 0.7, 0.15, 0.2, z0 + 0.56, z0 + 0.95, '#6e5a44'); }
  // kladí: architráv, vlys, vyložená římsa, světlý podhled
  K.jehlan(F, 0, 0, RS + 0.22, RS + 0.22, z0 + HS, z0 + HS + 0.3, 24, MODRA2, { buf: 'X', rot: 0 });
  K.jehlan(F, 0, 0, RS + 0.28, RS + 0.28, z0 + HS + 0.3, z0 + HS + 0.6, 24, MODRA, { buf: 'X', rot: 0 });
  K.jehlan(F, 0, 0, RS + 0.3, RS + 0.62, z0 + HS + 0.6, z0 + HK, 24, MODRA, { buf: 'X', rot: 0 });
  K.jehlan(F, 0, 0, RS + 0.62, RS + 0.62, z0 + HK, z0 + HK + 0.08, 24, MODRA2, { buf: 'X', rot: 0 });
  K.jehlan(F, 0, 0, RS + 0.22, RS + 0.22, z0 + HS - 0.02, z0 + HS, 24, PODHLED, { buf: 'X', rot: 0, vicko: true });
  // kupole s žebry a makovicí
  const R0 = RS + 0.4, prof = [[R0, 0], [R0 - 0.05, 0.35], [R0 - 0.25, 0.75], [R0 - 0.6, 1.1], [R0 - 1.1, 1.38], [R0 - 1.7, 1.55], [0.2, 1.62], [0.02, 1.64]];
  const hk = z0 + HK + 0.08;
  K.rotace(F, 0, 0, hk, prof, 16, KUPOLE, { rot: 0 });
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2, P = (r, h) => [Math.cos(a) * r, Math.sin(a) * r, hk + h];
    for (let k = 0; k + 2 < prof.length; k++) K.tram(F, P(prof[k][0] + 0.04, prof[k][1] + 0.02), P(prof[k + 1][0] + 0.04, prof[k + 1][1] + 0.02), 0.07, 0.06, ZEBRO);
  }
  K.koule(F, 0, 0, hk + 1.6, 0.14, '#6b7173');
}
