# Izometrické Karlovy Vary

Pixelová izometrická mapa Karlových Varů ve stylu SimCity 2000: **https://vary.alexkriz.cz**

Fork nástroje [izomapa](https://github.com/adamklatovsky/izomapa) od Adama Klatovského (AGPL-3.0). Tohle repo
obsahuje úpravy a data pro Karlovy Vary, aby byl zdrojový kód veřejného webu dostupný podle licence AGPL.

## Co je navíc oproti původnímu nástroji
- `mesto.json`, `mista.json`: nastavení výřezu Karlových Varů a příběhy míst.
- `pamatky/*.js` + `*.json`: ručně psané 3D modely dominant (kolonády, hotely, vily, kostely, sochy…)
  a jejich napárování na budovy.
- `doplnky/`: vlastní doplňky
  - `vridlo`: gejzír Vřídla
  - `lanovky`: lanovky Imperial a Diana
  - `prameny`: léčivé prameny s kartou
  - `trasy`: procházkové trasy
  - `festival`: červený koberec během filmového festivalu
  - upravený `najdi_to` („Najdi kamzíka“)
- `assets/doplnky/`, `assets/upresneni.json`, `assets/vanoce.json`: data doplňků a ruční úpravy povrchů.
- `nastroje/trasy_router.py`: vedení tras po pěšinách z OpenStreetMap.

Fotky použité jako podklad pro modely v repu nejsou. Nejsou tu ani dlaždice mapy, ty si sestavíte sami podle
návodu v `README.md`.

## Data
Mapová data © přispěvatelé OpenStreetMap (ODbL) a Overture Maps. Výšky, ortofoto a ZABAGED © ČÚZK (CC BY 4.0).
Terén Terrarium (AWS Open Data).

## Licence
AGPL-3.0, stejně jako původní nástroj (viz `LICENSE`).
