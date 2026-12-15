# Doplněk Odstávky elektřiny a vody

Vrstva „Odstávky elektřiny a vody“ ve Vrstvách (výchozí vypnuto). Ukazuje probíhající odstávky a ty, které začnou do 7 dnů.

## Zdroje
- **Elektřina – ČEZ Distribuce.** Rozhraní banneru, který ČEZ nabízí obcím na jejich weby:
  `https://api.bezstavy.cz/cezd/api/inspecttown/<kód obce RÚIAN>`. Není to oficiálně zveřejněné API; rozhraní omezuje rychlé
  dotazy (429), proto se obce ptáme postupně a výsledek držíme 30 min. Oznámení v PDF: `https://cdn.bezstavy.cz/<announcement_key>`.
  Obce na území mapy (12) jsou v `functions/api/odstavky.js` (OBCE), zjištěné přes `api.bezstavy.cz/address/geosearch/group`.
- **Voda – Vodakva (Vodárny a kanalizace Karlovy Vary).** Havárie: `https://www.vodakva.cz/data/export.htm` (windows-1250, export
  z dispečinku vložený na stránku), plánované opravy: odstavec pod nadpisem „…z důvodu plánovaných oprav“ na
  `https://www.vodakva.cz/cs/o-vode/preruseni-dodavky.html`. Text se ukazuje doslova.
- **Plyn (GasNet)** zatím ne: web blokuje automatické čtení, veřejná data o odstávkách nejsou.

## Jak to funguje
- `functions/api/odstavky.js` → `/api/odstavky` (route v `hlaseni/worker.js`): `{ stav, polozky: [{ id, typ, druh, od, do, obec, ulice, casti, text, odkaz }], chyby }`.
  Mezipaměť 30 min, starší data až 24 h; obnova na pozadí (waitUntil), první dotaz po dlouhé pauze trvá ~12 s.
- `odstavky.js` v prohlížeči: ulice podle názvu z `ulice` načtených čtverců (`api.onChunkLoaded(fn, { replay: true })`).
  Elektřina žlutě, voda modře; havárie plnou čarou s pulzující značkou, plánovaná čárkovaně, budoucí bledě. Karta s časem a odkazem.
- Počítadlo: `odstavky` (zapnutí vrstvy), `odstavka_karta`.

## Omezení
- Vyznačuje se celá ulice, i když se odstávka týká jen několika čísel (čísla jsou v kartě).
- Části obce bez ulic (malé obce) se v mapě nevyznačí, jen se započítají do čísla u přepínače.
- Tvar textu vodáren u skutečné havárie zatím nikdo neviděl; čtení data a času je odhad podle běžného zápisu.

## Testy
`test/` – ukázka ČEZ (Ostrava, 5. 1. 2027), prázdné stránky Vodakva (15. 12. 2026).
