"""Živá Ohře (doplněk): z assets/doplnky/ohre.json předá stanice ČHMÚ (poloha, hranice povodňových stupňů)
a z dat mapy (Overture water, čáry řek) průběh toků v pixelech obrázku – řeka se při povodňovém stupni rozsvítí."""
from __future__ import annotations

import glob, json
from typing import Any


def _reky(names: set[str], xy) -> dict[str, list[list[list[float]]]]:
    import pyarrow.parquet as pq
    from shapely import wkb
    import geo, shapely
    lo0, lo1, la0, la1 = geo.bbox_lonlat(0)
    okno = shapely.box(lo0, la0, lo1, la1)                 # jen to, co leží v mapě
    out: dict[str, list] = {n: [] for n in names}
    seen = set()
    for f in sorted(glob.glob('data*/water.parquet')):
        for r in pq.read_table(f, columns=['id', 'geometry', 'names', 'class']).to_pylist():
            n = (r.get('names') or {}).get('primary')
            if n not in names or r['id'] in seen: continue
            seen.add(r['id'])
            g = wkb.loads(r['geometry']).intersection(okno)
            lines = [g] if g.geom_type == 'LineString' else list(getattr(g, 'geoms', [])) if g.geom_type == 'MultiLineString' else []
            for ln in lines:
                pts = [xy(lat, lon) for lon, lat in ln.coords]
                if len(pts) > 1: out[n].append([[round(x, 1), round(y, 1)] for x, y in pts])
    return out


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    f = ctx['data_file']
    if not f.is_file():
        return False
    raw = json.loads(f.read_text(encoding='utf-8'))
    if raw.get('enabled', True) is False or not raw.get('stanice'):
        return False
    xy = ctx['project_xy']
    st = []
    for s in raw['stanice']:
        st.append({**{k: s.get(k) for k in ('id', 'nazev', 'tok', 'reka_osm', 'lat', 'lon', 'sucho_cm', 'spa_cm', 'sucho_q', 'spa_q')},
                   'img': xy(s['lat'], s['lon'])})
    reky = _reky({s['reka_osm'] for s in raw['stanice'] if s.get('reka_osm')}, xy)
    print('ohře: stanic', len(st), 'úseků řek', {k: len(v) for k, v in reky.items()})
    return {'api': raw.get('api', '/api/ohre'), 'obnova_min': raw.get('obnova_min', 10), 'zdroj': raw.get('zdroj'), 'stanice': st, 'reky': reky}
