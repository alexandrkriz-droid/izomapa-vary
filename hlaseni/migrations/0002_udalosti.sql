-- počítadlo akcí v mapě (Vary): jen den, název akce a součet – bez IP, cookies a identifikátorů
CREATE TABLE IF NOT EXISTS udalosti (
  den TEXT NOT NULL,             -- YYYY-MM-DD (UTC)
  udalost TEXT NOT NULL,         -- např. otevreni, kamzik_start_1, trasa_karlova
  pocet INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (den, udalost)
);
