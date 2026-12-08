"""Gejzír Vřídla (doplněk): z assets/doplnky/vridlo.json předá prohlížeči polohu gejzíru a výšky (lat/lon, metry)."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('gejzir'):
        return False
    return {k: raw[k] for k in ('gejzir', 'vyska_proudu', 'strecha', 'pruduch') if k in raw}
