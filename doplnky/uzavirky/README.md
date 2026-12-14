# Uzavírky a dopravní události (doplněk)

Živé uzavírky, omezení a nehody z **NDIC** (Jednotný systém dopravních informací, ŘSD) ve vrstvě „Uzavírky a dopravní události“.

- **Příjem:** `POST /api/ndic` (functions/api/ndic.js, routa v hlaseni/worker.js) – NDIC posílá DATEX II v2.3 SituationPublication
  metodou HTTP PUSH, Basic Auth tajnými proměnnými `NDIC_USER` / `NDIC_PASS`. Tělo může být gzip. Ukládají se jen situace s bodem
  v obdélníku mapy (+1 km) do D1 `uzavirky` (migrace hlaseni/migrations/0003); posledních 20 zpráv v `ndic_log` (začátek XML kvůli ladění).
- **Výdej:** `GET /api/uzavirky` – platné události (budoucí do 3 dnů), cache 2 min, cizím webům (Sec-Fetch-Site: cross-site) 403.
- **Mapa:** úsek se přichytí na silnice načtených čtverců (Dijkstra po `Izomapa.getRoads()`), jinak rovná čára. Úplná červenobíle
  se zábranami, částečná oranžově čárkovaně, nehoda pulzující značka. Karta: popis DOSLOVA, od–do, věta o zdroji.
- **Podmínky ŘSD** (Podmínky použití DISP v1.0.4): bezúplatně i pro veřejný web; text se nesmí měnit, jinak se nesmí uvádět NDIC;
  povinná věta „Zdrojem digitalizovaných informací o silničním provozu je NDIC“; nenaznačovat spojení s ŘSD; surová data dál nešířit.
- **Test:** `node doplnky/uzavirky/test/test_parser.mjs` (smyšlený vzor.xml). Lokálně `npx wrangler d1 migrations apply izomapa-vary-hlaseni --local`
  a `npx wrangler pages dev site --port 8789 --binding NDIC_USER=… --binding NDIC_PASS=…`, pak POST vzoru s `-u`.
- **Neověřeno na ostrých datech:** přesný tvar zpráv NDIC (kde jsou souřadnice, ukončení situací, SOAP obálka). Po první skutečné zprávě
  zkontrolovat `ndic_log` a případně upravit `zaznam()` v ndic.js.
