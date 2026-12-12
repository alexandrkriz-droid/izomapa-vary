// Centrální kříž na hřbitově v Jenišově, uprostřed kruhového rondelu na křížení hlavních cest. Modelář: modelar-27a. BEZ FOTKY.
// Odhad podle typu (hřbitovní kříže 19. stol. v kraji): pískovcový stupňovitý podstavec s deskou, litinový kříž s korpusem.
// Zvětšeno ~1,3× kvůli čitelnosti (model 5,8 m). Bod přesunut z Wikidat (~30 m jižně pod stromy) do středu rondelu na ortofotu.
import { kriz } from './_drobne.js';
export default (M, K) => {
  K.stromyPryc(K.F, 0, 0, 2.5);
  kriz(M, K, { v: 5.8, sokl: 2.1, sw: 1.15, stupne: 2, mat: 'zelezo', soklb: '#c2b394', korpus: '#e2dccb', tl: 0.24, deska: '#5c5a55' });
};
