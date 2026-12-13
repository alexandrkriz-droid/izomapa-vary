# Živá Ohře

Doplněk ukazuje v mapě aktuální stav vody na třech stanicích ČHMÚ:

| Stanice | Tok | Povodňové stupně (cm) |
|---|---|---|
| Karlovy Vary – Drahovice (0-203-1-214000) | Ohře | 190 / 230 / 270 |
| Stará Role (0-203-1-210100) | Rolava | 160 / 195 / 220 |
| Karlovy Vary – Dvory (0-203-1-208600) | Chodovský potok | – |

## Co dělá

- **Vodočetná lať** u každé stanice (od přiblížení `view.sx ≥ 0.15`). Výška vody odpovídá stavu, barva stupni: modrá běžný stav, žlutá/oranžová/červená 1.–3. stupeň povodňové aktivity, hnědá sucho, šedá bez dat. Při bližším pohledu popisek „71 cm ▲/▼“ s trendem za hodinu.
- **Rozsvícený tok**: při 1. stupni a výš se celý tok dané stanice (čáry z OSM) rozsvítí pulzující barvou stupně.
- **Karta** po kliknutí na lať: stav, průtok, teplota vody, povodňové stupně, čas měření, graf za 24 h + čárkovaná předpověď ČHMÚ a vodorovné čáry stupňů.
- **Simulace povodně** v kartě (1./2./3. stupeň) – jen ukázka, jak by mapa vypadala; skutečná data zůstávají v kartě.

## Jak to funguje

- `assets/doplnky/ohre.json` – konfigurace: stanice, hranice SPA a sucha, název toku v OSM, interval obnovy (10 min).
- `overlay_hook.py` – při `overlay.py` převede stanice na pixely mapy a z `data*/water.parquet` vytáhne čáry Ohře, Rolavy a Chodovského potoka.
- `ohre.js` – kreslení latí, záře toku, karta, simulace; data bere z `/api/ohre`.
- `functions/api/ohre.js` – Pages Function (směrovaná i přes `hlaseni/worker.js`): stáhne `https://opendata.chmi.cz/hydrology/now/data/<id>.json` (ČHMÚ nemá CORS), vrátí posledních 24 h H/Q/TH a předpověď H_F/Q_F. Cache 5 min, při výpadku ČHMÚ vrátí až 6 h starou kopii.

## Lokální test

`/api/ohre` nefunguje přes statický náhled (port 8000). Použij launch `izomapa-vary-api` (`wrangler pages dev site`, port 8788).

## Zdroj a licence dat

ČHMÚ, otevřená data (https://opendata.chmi.cz/hydrology/now/). Odkaz je v kartě. Stupeň SPA4 z metadat ČHMÚ se nezobrazuje (význam nejasný).

Stav: hotovo 13. 12. 2026, otestováno lokálně (data, lať, karta, simulace, záře toku).

## Rozliv povodně podle záplavových území (od 13. 12. 2026)
- V kartě stanice tlačítka **Rozliv povodně: 5letá / 20letá / 100letá**. Zaplaví se oficiální záplavové území na všech tocích v mapě (Ohře, Teplá, Rolava, Chodovský, Vitický a Vlčí potok).
- Data: **VÚV TGM, ISVS Voda** (ags.vuv.cz, služba `isvs_voda/isvs_voda`, vrstvy ZaplavUzemi_Q5/Q20/Q100). Podmínka užití: uvést zdroj (metadata CZ-VUV-MD-ZaplavUzemi) – odkaz je v kartě.
- Stažení a oříznutí na mapu: `nastroje/zaplavy.py` → `assets/doplnky/ohre_zaplavy.json` (lat/lon polygony).
- `overlay_hook.py` z polygonů udělá buňky 3 × 3 m (řádky úseků) a vynechá buňky schované pod lesem (maska lesa z doplňku vody).
- V prohlížeči se buňky počítají po blocích 80 × 80 m jen na obrazovce (limit 8 ms na snímek) a vynechají se zakryté domem nebo stromem (`api.isHidden`), takže voda obtéká domy. Zdálky se kreslí hotové obrázky bloků, zblízka buňky.
- Ukazuje rozsah (kam voda dosáhne), ne hloubku.
- Simulace stupně ukazuje odhad stavu a průtoku pro stupeň (střed pásma mezi hranicemi ČHMÚ, u 3. stupně kus nad hranicí; voda stoupá 4/8/12 cm/h); skutečné měření zůstává pod tím.
