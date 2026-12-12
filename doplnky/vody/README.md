# Názvy vod (doplněk)

**Co to je:** popisky rybníků, nádrží a jezer (uprostřed plochy) a řek a potoků (natočené podél toku), modrou kurzívou jako na běžných mapách.
**Proč:** v mapě byly vidět vodní plochy, ale ne jejich jména.

- Data: pojmenované vody z dat mapy (Overture water = OpenStreetMap, ODbL). Prameny vynechává, ty má doplněk prameny.
- Nastavení `assets/doplnky/vody.json`: `min_m2` (nejmenší plocha s názvem), `min_tok_m`, `reky` (větší písmo, dřív vidět), `vynechat`.
- Velké vody (nádrže, Novorolský rybník) jsou vidět i z dálky, malé rybníky a potoky až zblízka. Řídí se přepínačem **Popisky**.
- Popisky se navzájem nepřekrývají; u toku se popisek dá tam, kde je tok na obrazovce, nejvýš jednou za ~480 px.
- Stav 13. 12. 2026: 10 ploch (Novorolský, Koupaliště Rolava, Božičanský, Krach, Kyselák, Březovský, Malé Versailles, Linhart, Ovčí, Luční)
  a 8 toků (Ohře, Teplá, Rolava, Chodovský, Vitický, Vlčí, Sadovský, Borský potok). Chybějící jméno se doplní v OpenStreetMap.
