"""Prameny (doplněk): z assets/doplnky/prameny.json předá prohlížeči karlovarské prameny (poloha, teplota, text, zdroj)."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('prameny'):
        return False
    keep = ('cislo', 'nazev', 'teplota', 'teplota_cca', 'kde', 'lat', 'lon', 'text', 'zdroj')
    return {'prameny': [{k: p[k] for k in keep if k in p} for p in raw['prameny'] if 'lat' in p and 'lon' in p]}
