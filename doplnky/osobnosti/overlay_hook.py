"""Procházka s osobností (doplněk): z assets/doplnky/osobnosti.json předá prohlížeči osobnosti, trasy a zastavení."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('osobnosti'):
        return False
    return {'osobnosti': [o for o in raw['osobnosti'] if o.get('cara') and o.get('zastaveni')]}
