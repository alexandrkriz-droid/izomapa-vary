"""Názvy vod (doplněk): z dat mapy (Overture water) vybere pojmenované rybníky, nádrže a jezera (bod uvnitř plochy + výměra)
a řeky a potoky (čáry v pixelech obrázku). Prameny vynechává – ty má doplněk prameny. Nastavení v assets/doplnky/vody.json."""
from __future__ import annotations

import glob, json
from typing import Any

PLOCHY = {'pond', 'lake', 'reservoir', 'water', 'basin'}
TOKY = {'river', 'stream', 'canal'}


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False:
        return False
    import pyarrow.parquet as pq
    from shapely import wkb
    import geo, shapely
    xy = ctx['project_xy']
    lo0, lo1, la0, la1 = geo.bbox_lonlat(0)
    okno = shapely.box(lo0, la0, lo1, la1)
    vynechat = set(raw.get('vynechat', []))
    plochy: dict[str, dict] = {}
    toky: dict[str, list] = {}
    seen = set()
    for fn in sorted(glob.glob('data*/water.parquet')):
        for r in pq.read_table(fn, columns=['id', 'geometry', 'names', 'subtype', 'class']).to_pylist():
            n = (r.get('names') or {}).get('primary')
            if not n or n in vynechat or r['id'] in seen:
                continue
            seen.add(r['id'])
            g = wkb.loads(r['geometry'])
            if r['subtype'] in PLOCHY and g.geom_type in ('Polygon', 'MultiPolygon'):
                v = g.intersection(okno)
                if v.is_empty: continue
                m2 = v.area * 111320 * 111320 * 0.64
                if m2 < raw.get('min_m2', 300): continue
                bod = v.point_on_surface() if v.geom_type == 'Polygon' else max(v.geoms, key=lambda p: p.area).point_on_surface()
                if n not in plochy or plochy[n]['m2'] < m2:          # stejné jméno ve víc kusech: popis u největšího
                    plochy[n] = {'n': n, 'm2': round(m2), 'img': [round(c, 1) for c in xy(bod.y, bod.x)]}
            elif r['subtype'] in TOKY and 'Line' in g.geom_type:
                v = g.intersection(okno)
                for ln in ([v] if v.geom_type == 'LineString' else list(getattr(v, 'geoms', []))):
                    if ln.geom_type != 'LineString' or ln.length * 111320 * 0.8 < raw.get('min_tok_m', 250): continue
                    toky.setdefault(n, []).append([[round(a, 1), round(b, 1)] for a, b in (xy(la, lo) for lo, la in ln.coords)])
    T = [{'n': n, 'reka': n in raw.get('reky', ['Ohře', 'Teplá', 'Rolava']), 'cary': c} for n, c in toky.items()]
    print('vody: ploch', len(plochy), 'toků', len(T))
    return {'plochy': sorted(plochy.values(), key=lambda p: -p['m2']), 'toky': T}
