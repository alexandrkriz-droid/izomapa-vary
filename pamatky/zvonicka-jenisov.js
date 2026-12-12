// Zvonička u hřbitova v Jenišově (Jenišov 2). Modelář: modelar-27b. BEZ FOTKY (Commons nemá nic, nalezené „Rekonstrukce kaple
// sv. Anny“ jsou z obce Pohled, ignorovány). Podle ortofota ČÚZK (přízemní hřbitovní budova u vstupu, šedá nízká valbová střecha)
// a laseru DMP 1G (max 4,3 m, plochý průběh = nízká valba). Zvonička odhadnuta jako dřevěná vížka na hřebeni nad východním koncem
// (bod Wikidat leží u severovýchodního nároží). Světlá omítka, šedý sokl, plechová šedá střecha, vstup ze severu od parkoviště.
// Rámec K.F: s podél budovy (+s = západ), t napříč (+t = jih, ke hrobům).
export default function (M, K) {
  const F = K.F, D = K.dno, L = M.ram.L / 2, W = M.ram.W / 2;
  const ZED = '#e2dccd', SOKL = '#8f8b83', STR = '#6b6e72', DREVO = '#6b5238', SKLO = '#3e4853', DVERE = '#5a4634', TMA = '#2c2d30';
  const P = K.pudorys(0, F), E = 3.0, V = 1.3;

  K.hranol(F, P, D, 0.45, SOKL, { vicko: false });
  K.hranol(F, P, 0.45, E, ZED, { vicko: false });
  K.rimsa(F, P, E - 0.25, 0.25, 0.12, K.sv(ZED, 1.04));

  // okna a dveře (rovné hrany obdélníku, vnějšek vpravo)
  const S = [L, -W], SV = [-L, -W], JV = [-L, W], JZ = [L, W];
  const okno = (A, B, poz, w = 1.0) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: w, rady: [[1.2, 2.4]], sklo: SKLO, ram: K.sv(ZED, 1.05), ramS: 0.12, parapet: false, sviti: 0.1, od: 0.05 });
  okno(JZ, JV, [2.2, 4.6, 7.0]);                           // jižní strana ke hrobům
  okno(S, JZ, [2.3], 0.9);                                 // západní čelo
  okno(SV, S, [2.0, 7.0]);                                 // severní strana
  K.dvere(F, SV, S, 4.6, 1.5, 2.4, { barva: DVERE, ram: K.sv(ZED, 0.9), ramS: 0.12 });
  K.dvere(F, JV, SV, 2.3, 1.2, 2.3, { barva: DVERE, ram: K.sv(ZED, 0.9), ramS: 0.12 });

  // nízká valba
  K.valba(F, -L, L, -W, W, E, V, STR, { presah: 0.4 });

  // zvonička: dřevěná vížka na hřebeni nad východním koncem, otevřená zvonice, jehlanová stříška, kříž
  const sv = -L + W + 0.4, h0 = E + V - 0.5;
  K.box(F, sv - 0.6, sv + 0.6, -0.6, 0.6, h0, h0 + 1.0, DREVO);
  K.box(F, sv - 0.55, sv + 0.55, -0.55, 0.55, h0 + 1.0, h0 + 1.9, DREVO);
  for (const [B, A] of [[[sv + 0.55, -0.55], [sv - 0.55, -0.55]], [[sv - 0.55, -0.55], [sv - 0.55, 0.55]], [[sv - 0.55, 0.55], [sv + 0.55, 0.55]], [[sv + 0.55, 0.55], [sv + 0.55, -0.55]]])
    K.okna(F, A, B, { pozice: [0.55], pocet: 1, sirka: 0.6, rady: [[h0 + 1.15, h0 + 1.75]], oblouk: 'pul', sklo: TMA, ram: null, parapet: false, sviti: 0, od: 0.02 });
  K.box(F, sv - 0.75, sv + 0.75, -0.75, 0.75, h0 + 1.9, h0 + 2.0, K.sv(DREVO, 0.85));
  K.jehlan(F, sv, 0, 0.78 * Math.SQRT2, 0, h0 + 2.0, h0 + 3.1, 4, STR);
  K.kriz(F, sv, 0, h0 + 3.05, 0.7, '#3a3b3e');
}
