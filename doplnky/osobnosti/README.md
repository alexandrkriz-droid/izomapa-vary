# Procházka s osobností

Doplněk: Goethe, Petr Veliký a Karel IV. stojí jako pixelové postavičky (Karel s korunou) na začátku své trasy.
Kliknutím na postavu se otevře karta s úvodem a tlačítkem **Vydat se na procházku**. Postava pak jde po pěšinách
od zastavení k zastavení, mapa ji sleduje a na každém zastavení karta ukáže příběh, rok, adresu a zdroj
(tlačítka Dál / Ukončit; zavřením karty procházka skončí). Na zastavení jde kliknout i bez procházky.

## Data
- Rešerše: `podklady-soukrome/obsah/osobnosti.json` (13. 12. 2026, zdroj a pole „nejistota“ u každého zastavení).
- Výběr osobností a výhrady: `nastroje/osobnosti.py` (VYBER, VYHRADY, barvy POSTAVY). Alex schválil Goethe, Petr Veliký,
  Karel IV.; Marx vyřazen; u domu Madrid je v textu výhrada, že se zdroje rozcházejí.
- `python nastroje/osobnosti.py` → `assets/doplnky/osobnosti.json` (čára po pěšinách z OSM/Overture, stejný router jako trasy).
- `overlay_hook.py` předá data prohlížeči, `osobnosti.js` kreslí trasu, zastavení, postavu a kartu.

## Ladění
- Rychlost chůze `RYCHLOST` (m/s mapového času), přiblížení `ZOOM` v osobnosti.js. `view.dt` je v sekundách.
- Stav: hotovo a otestováno lokálně 13. 12. 2026 (Goethe 1→2). Texty před nasazením ke schválení Alexem.
