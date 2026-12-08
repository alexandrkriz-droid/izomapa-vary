"""Procházkové trasy (doplněk): z assets/doplnky/trasy.json předá prohlížeči trasy (čára lat/lon, zastavení, popis, zdroj)."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('trasy'):
        return False
    keep = ('id', 'cislo', 'nazev', 'popis', 'delka_km', 'delka_mapa_km', 'doba_min', 'prevyseni_m', 'znaceni', 'barva', 'cara',
            'zastaveni', 'zdroj')
    return {'trasy': [{k: t[k] for k in keep if k in t} for t in raw['trasy'] if t.get('cara')]}
