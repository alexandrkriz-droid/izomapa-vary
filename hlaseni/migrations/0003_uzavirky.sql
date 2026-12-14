-- uzavírky a dopravní události z NDIC (DATEX II, HTTP PUSH) pro doplněk Uzavírky – jen události v okolí mapy
CREATE TABLE IF NOT EXISTS uzavirky (
  id TEXT PRIMARY KEY,            -- id situace DATEX II
  ver TEXT,                       -- verze situace (novější přepíše starší)
  druh TEXT NOT NULL,             -- uplna | castecna | nehoda | jine
  typ TEXT,                       -- český název druhu
  nazev TEXT,                     -- ulice / silnice
  popis TEXT,                     -- komentář NDIC DOSLOVA (podmínky ŘSD bod 5: obsah se nesmí měnit)
  od TEXT,                        -- ISO čas začátku
  do TEXT,                        -- ISO čas konce (NULL = neurčito)
  cary TEXT NOT NULL,             -- JSON [[lat, lon, lat, lon, …], …]
  zmeneno TEXT NOT NULL DEFAULT (datetime('now'))
);
-- posledních pár příchozích zpráv kvůli ladění (ukázka = začátek XML)
CREATE TABLE IF NOT EXISTS ndic_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cas TEXT NOT NULL DEFAULT (datetime('now')),
  velikost INTEGER,
  situaci INTEGER,
  v_mape INTEGER,
  ukazka TEXT
);
