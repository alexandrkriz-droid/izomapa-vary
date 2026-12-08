"""Filmový festival (doplněk): z assets/doplnky/festival.json předá prohlížeči termíny festivalu a polohu koberce."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('koberec'):
        return False
    return {k: raw[k] for k in ('nazev', 'rocniky', 'pravidlo', 'koberec', 'zdroj') if k in raw}
