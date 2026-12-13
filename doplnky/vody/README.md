# Názvy vod (doplněk)

**Co to je:** popisky rybníků, nádrží a jezer (uprostřed plochy) a řek a potoků (natočené podél toku), modrou kurzívou jako na běžných mapách.
**Proč:** v mapě byly vidět vodní plochy, ale ne jejich jména.

- Data: pojmenované vody z dat mapy (Overture water = OpenStreetMap, ODbL). Prameny vynechává, ty má doplněk prameny.
- Nastavení `assets/doplnky/vody.json`: `min_m2` (nejmenší plocha s názvem), `min_tok_m`, `reky` (větší písmo, dřív vidět), `vynechat`.
- Velké vody (nádrže, Novorolský rybník) jsou vidět i z dálky, malé rybníky a potoky až zblízka. Řídí se přepínačem **Popisky**.
- Popisky se navzájem nepřekrývají; u toku se popisek dá tam, kde je tok na obrazovce, nejvýš jednou za ~480 px.
- Stav 13. 12. 2026: 10 ploch (Novorolský, Koupaliště Rolava, Božičanský, Krach, Kyselák, Březovský, Malé Versailles, Linhart, Ovčí, Luční)
  a 8 toků (Ohře, Teplá, Rolava, Chodovský, Vitický, Vlčí, Sadovský, Borský potok). Chybějící jméno se doplní v OpenStreetMap.

## Úprava 13. 12. 2026 (podle Alexe)
- Popisek toku má pevné místo na řece: kandidáti po násobcích kroku v metrech podél toku, krok se mění jen se zoomem → při posunu mapy se nehýbe.
- Popisek jen tam, kde je řeka v celé délce popisku vidět: ne za lesem (lesní plochy z dat × koruny z ortofota `build/les_maska.png`, pás 2–14 m k divákovi, počítá overlay_hook), ne za stromem ani domem (`api.isHidden`, nová funkce jádra v `web/js/90-doplnky-api.js`), jen na rovném kusu.
- Popisují se jen řeky, které mapa kreslí (Ohře, Teplá, Rolava); potoky mapa nekreslí (mesto.json `potoky`), zatrubněné úseky se vynechávají.
