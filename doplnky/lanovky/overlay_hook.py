"""Lanovky (doplněk): z assets/doplnky/lanovky.json předá prohlížeči trasy pozemních lanovek (lat/lon) a výhybny."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('lanovky'):
        return False
    keep = ('nazev', 'trasa', 'vyhybna', 'barva', 'vzhled', 'rychlost', 'stani', 'skryt')
    return {'lanovky': [{k: l[k] for k in keep if k in l} for l in raw['lanovky'] if len(l.get('trasa') or []) >= 2]}
