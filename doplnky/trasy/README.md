# Doplněk „Procházkové trasy“

**Co to je:** pět procházek po lázeňských lesích jako barevné „běžící“ přerušované čáry s číslem na začátku a
kolečky na zastaveních. Vrstva se zapíná v menu Vrstvy → Procházkové trasy (výchozí vypnuto). Kliknutím na čáru
nebo číslo se otevře karta (popis, délka, doba, převýšení, značení, zastavení, odkaz na web města) a ostatní trasy se
ztlumí.

1. Nejkrásnější vyhlídky: Diana – Jelení skok – Vřídlo · 2. Vycházka třináctá: Zámecký vrch – Diana ·
3. Karlova vyhlídka · 4. Findlaterův obelisk · 5. Vycházka šestá: Jelení skok – Malé Versailles – pravoslavný chrám.
Goethova vyhlídka a vycházka k Březové vynechány – leží mimo vykreslenou mapu. Výběr: Alex 8. 12. 2026.

**Jak to funguje:** jen JavaScript nad mapou (`onFrame` vrstva `top`, `onMapClick`), bez přerenderování dlaždic.

- Zadání tras: `nastroje/trasy_spec.json` (zastavení lat/lon, texty z rešerše `podklady-soukrome/obsah/trasy.json`
  – web města karlovyvary.cz; Findlaterův obelisk z Wikidat Q73400688).
- Výroba čar: `python nastroje/trasy_router.py` → `assets/doplnky/trasy.json`. Mezi zastaveními hledá nejkratší pěší
  cestu po síti cest z Overture/OSM (`data*/segment.parquet`, ODbL); silnice jsou penalizované, cesty s turistickým
  značením požadované barvy (`preferuj`, z relací OSM `route=hiking` v `podklady-soukrome/trasy/osm_turisticke_relace.json`)
  zvýhodněné. Čára je proto ilustrační, ne přesná stopa značené trasy.
- Délky v kartě jsou ze zdroje; kde zdroj délku neuvádí (Findlater), ukáže se „asi X km (změřeno v mapě)“.
- Kód: `doplnky/trasy/trasy.js`, předání dat `overlay_hook.py`, popis `manifest.json`. Po změně: `python overlay.py`.

**Stav:** hotovo 8. 12. 2026, test v náhledu OK (čáry, klik → karta). Alex schválil 8. 12. 2026.
