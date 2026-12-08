# Doplněk „Lanovky“

**Co to je:** jezdící vozy pozemních lanovek **Diana** (od Grandhotelu Pupp k rozhledně Diana) a **Imperial**
(od Divadelního náměstí k hotelu Imperial). Na každé jezdí dva vozy na jednom laně proti sobě a míjejí se ve výhybně.
Po příjezdu chvíli stojí ve stanici (stanice jsou v budovách, vůz tam není vidět). Jezdí jen ve dne; v noci stojí.

**Proč:** lanovky patří k symbolům Varů a oživí mapu.

**Jak to funguje:** jen JavaScript nad mapou (`Izomapa.onFrame`, vrstva `world`), bez přerenderování dlaždic.
Vůz je malý kvádr stínovaný jako vozidla mapy, sedí na terénu a natáčí se podle trati.

- Data: `assets/doplnky/lanovky.json` – pro každou lanovku `trasa` (lat/lon od dolní k horní stanici, z OpenStreetMap,
  ODbL, staženo 7. 12. 2026), `vyhybna` (začátek a konec výhybny), `skryt` (úseky v metrech od dolní stanice, kde je
  vůz pod budovou – Diana spočítaná z půdorysů, Imperial podle náhledu), `vzhled` (diana / imperial – podle Alexových fotek 7. 12. 2026), volitelně `rychlost`
  (m/s, výchozí 3,5) a `stani` (pauza ve stanici v s, výchozí 45).
- Kód: `doplnky/lanovky/lanovky.js`, předání dat `overlay_hook.py`, popis `manifest.json`.
- Po změně: `python overlay.py`.

**Omezení:** provoz je ilustrační (ne jízdní řád). Trať Diany vede lesem, v mapě není
průsek, takže vůz jede přes koruny stromů.

**Stav:** hotovo 7. 12. 2026, čeká na Alexovo schválení.
