# Doplněk „Prameny“

**Co to je:** 17 karlovarských léčivých pramenů jako pixelové kapky (při přiblížení s číslem). Barva podle teploty:
oranžová ≥ 55 °C, žlutá 35–55 °C, modrá pod 35 °C. Kliknutím se otevře karta mapy: název, teplota, kde vyvěrá,
2–3 věty a odkaz na zdroj. Vrstvu jde vypnout v menu Vrstvy → Prameny.

**Proč:** prameny jsou to hlavní, kvůli čemu se do Varů jezdí; v mapě je jinak schovávají kolonády.

**Jak to funguje:** jen JavaScript nad mapou (`onFrame` vrstva `top`, `onMapClick`), bez přerenderování dlaždic.
Karta je ta samá, kterou mapa ukazuje u budov (`#card`).

- Data: `assets/doplnky/prameny.json` – vyrobeno z rešerše `podklady-soukrome/obsah/prameny.json` (souřadnice
  OpenStreetMap, teploty a texty z karlovyvary.cz a Wikipedie, ověřeno 7. 12. 2026; Dorotka „cca 13 °C“ podle Alexe, pole `teplota_cca`). Pole: `cislo`, `nazev`, `teplota`,
  `kde`, `lat`, `lon`, `text`, `zdroj`.
- Kód: `doplnky/prameny/prameny.js`, předání dat `overlay_hook.py`, popis `manifest.json`.
- Po změně: `python overlay.py`.

**Stav:** hotovo 7. 12. 2026; fakta Alex zkontroloval a schválil 7. 12. 2026.
