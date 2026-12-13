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


CELL = 3.0   # m, buňka rozlivu


def _vody_les():
    """maska lesa z doplňku vody (les z dat mapy ∩ koruny z ortofota) – sdílená, ať se počítá stejně"""
    import importlib.util
    from pathlib import Path
    p = Path(__file__).resolve().parent.parent / 'vody' / 'overlay_hook.py'
    spec = importlib.util.spec_from_file_location('_vody_hook', p)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m._les(), m._PAS


def _rozliv(z: dict) -> dict:
    """Záplavová území -> buňky 3 × 3 m v souřadnicích mapy, po řádcích jako úseky [y, i0, i1, i0, i1 …]
    (x = (i + 0.5) * CELL). Vynechá buňky, které v mapě zakrývá les (na buňce nebo v pásu před ní k divákovi)."""
    import numpy as np
    import shapely
    import geo
    les, pas = _vody_les()
    polys = {}
    for k, P in z.get('urovne', {}).items():
        gs = []
        for p in P:
            rings = [np.column_stack(geo.to_local([c[1] for c in r], [c[0] for c in r])) for r in p]
            gs.append(shapely.Polygon(rings[0], rings[1:]).buffer(0))
        polys[k] = shapely.union_all(gs) if gs else None
    vse = polys.get('q100') or shapely.union_all([g for g in polys.values() if g is not None])
    x0, y0, x1, y1 = vse.bounds
    xs = (np.arange(np.floor(x0 / CELL), np.ceil(x1 / CELL)) + 0.5) * CELL
    ys = (np.arange(np.floor(y0 / CELL), np.ceil(y1 / CELL)) + 0.5) * CELL
    X, Y = np.meshgrid(xs, ys)
    X, Y = X.ravel(), Y.ravel()
    shapely.prepare(vse)
    m = shapely.contains_xy(vse, X, Y)
    X, Y = X[m], Y[m]
    dx = np.array([d[0] for d in pas]); dy = np.array([d[1] for d in pas])
    pred = les((X[:, None] + dx).ravel(), (Y[:, None] + dy).ravel()).reshape(len(X), len(pas)).sum(1) >= 2
    ok = ~(les(X, Y) | pred)
    print('ohře: rozliv buněk', int(m.sum()), 'z toho pod lesem', int((~ok).sum()))
    out = {}
    for k, g in polys.items():
        if g is None: continue
        shapely.prepare(g)
        sel = ok & shapely.contains_xy(g, X, Y)
        I = np.floor(X[sel] / CELL).astype(int); J = np.floor(Y[sel] / CELL).astype(int)
        rows = []
        for j in np.unique(J):
            ii = np.sort(I[J == j])
            br = np.where(np.diff(ii) > 1)[0]
            st = np.concatenate([[ii[0]], ii[br + 1]]); en = np.concatenate([ii[br], [ii[-1]]])
            rows.append([int(j)] + [int(v) for p in zip(st, en) for v in p])
        out[k] = rows
        print('ohře: rozliv', k, 'buněk', int(sel.sum()), 'řádků', len(rows))
    return {'c': CELL, 'urovne': out}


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
    out = {'api': raw.get('api', '/api/ohre'), 'obnova_min': raw.get('obnova_min', 10), 'zdroj': raw.get('zdroj'), 'stanice': st, 'reky': reky}
    zf = f.with_name('ohre_zaplavy.json')                  # záplavová území Q5/Q20/Q100 (nastroje/zaplavy.py)
    if zf.is_file():
        z = json.loads(zf.read_text(encoding='utf-8'))
        out['zaplavy'] = {'zdroj': z.get('zdroj'), 'odkaz': z.get('odkaz'), **_rozliv(z)}
    return out
