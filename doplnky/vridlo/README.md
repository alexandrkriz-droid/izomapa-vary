# Doplněk „Gejzír Vřídla“

**Co to je:** animovaná pára z gejzíru Vřídla. Stoupá z vrcholu skleněného jehlanu Vřídelní kolonády, sílí v rytmu
výronů a unáší ji vítr (při zapnutém skutečném počasí podle opravdového větru). V zimě a za šera je výraznější,
večer ji zespodu prosvětluje teplé světlo haly.

**Proč:** Vřídlo je symbol Varů; v mapě je gejzír schovaný pod střechou haly, pára nad jehlanem ho prozradí.

**Jak to funguje:** jen JavaScript nad mapou (`Izomapa.onFrame`, vrstva `world`), dlaždice se nepřerenderovávají.
Částice páry nemají stav – poloha plyne z času, nic se nehromadí v paměti.

- Data: `assets/doplnky/vridlo.json` – `gejzir` [lat, lon] (střed jehlanu z modelu `vridelni-kolonada`), `pruduch`
  (výška vrcholu jehlanu, 26,5 m), `vyska_proudu` a `strecha` jen pro informaci. Smazáním souboru (nebo
  `"enabled": false`) se doplněk vypne.
- Kód: `doplnky/vridlo/vridlo.js`, předání dat `overlay_hook.py`, popis `manifest.json`.
- Po změně: `python overlay.py` (zkopíruje skript do `site/doplnky/vridlo/` a zapíše data do `site/overlay.json`).

**Fakta:** Vřídlo 73,4 °C, proud až ~12 m, ~2 000 l/min – zdroj v `podklady-soukrome/obsah/prameny.json`.

**Stav:** hotovo 7. 12. 2026, čeká na Alexovo schválení vzhledu.
