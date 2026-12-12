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
