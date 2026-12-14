"""Uzavírky a dopravní události (doplněk): z assets/doplnky/uzavirky.json předá prohlížeči adresu API a obnovu.
Data jsou živá (functions/api/ndic.js, D1 tabulka uzavirky), při stavbě se nic nepočítá."""
from __future__ import annotations

import json
from typing import Any


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False:
        return False
    return {'api': raw.get('api', '/api/uzavirky'), 'obnova_min': raw.get('obnova_min', 5)}
