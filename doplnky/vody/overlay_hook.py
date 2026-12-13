"""Názvy vod (doplněk): z dat mapy (Overture water) vybere pojmenované rybníky, nádrže a jezera (bod uvnitř plochy + výměra)
a řeky a potoky (čáry v pixelech obrázku). Prameny vynechává – ty má doplněk prameny. Nastavení v assets/doplnky/vody.json."""
from __future__ import annotations

import glob, json
from typing import Any

PLOCHY = {'pond', 'lake', 'reservoir', 'water', 'basin'}
TOKY = {'river', 'stream', 'canal'}   # potoky (stream) jen když je mapa kreslí (mesto.json „potoky“), jinak by popisek visel nad ničím


_LES = None


def _les():
    """kde renderer kreslí les: lesní plochy z dat mapy (land: forest/wood, jako prep.py) a v nich koruny z ortofota
    (build/les_maska.png, 2 m, světové souřadnice). Vrací funkci (xs, ys) -> pole bool."""
    global _LES
    if _LES is None:
        import glob, os
        import numpy as np
        import pyarrow.parquet as pq
        import shapely
        from PIL import Image
        import geo
        pol = []
        for fn in sorted(glob.glob('data*/land.parquet')):
            for r in pq.read_table(fn, columns=['geometry', 'class']).to_pylist():
                if r['class'] in ('forest', 'wood'):
                    g = shapely.from_wkb(r['geometry'])
                    if g.geom_type in ('Polygon', 'MultiPolygon'):
                        pol.append(shapely.transform(g, lambda a: np.column_stack(geo.to_local(a[:, 0], a[:, 1]))))
        les = shapely.union_all(pol) if pol else None
        if les is not None: shapely.prepare(les)
        mask = None
        if os.path.exists('build/les_maska.png'):
            Image.MAX_IMAGE_PIXELS = None
            x0, y1, m = json.load(open('build/les_maska.json'))['x0y1m']
            mask = (np.asarray(Image.open('build/les_maska.png')) > 0, x0, y1, m)

        def f(xs, ys):
            xs, ys = np.asarray(xs, float), np.asarray(ys, float)
            out = shapely.contains_xy(les, xs, ys) if les is not None else np.zeros(len(xs), bool)
            if mask is not None:
                M, x0, y1, m = mask
                i, j = ((y1 - ys) / m).astype(int), ((xs - x0) / m).astype(int)
                uvnitr = (i >= 0) & (i < M.shape[0]) & (j >= 0) & (j < M.shape[1])
                k = np.zeros(len(xs), bool); k[uvnitr] = M[i[uvnitr], j[uvnitr]]
                out &= k | ~uvnitr
            return out
        _LES = f
    return _LES


# pás před hladinou směrem k divákovi (pohled od JZ): 2–14 m k JZ, ±3 m do stran
_PAS = [(-(t + s) * 0.7071, -(t - s) * 0.7071) for t in range(2, 16, 3) for s in (-3, 0, 3)]


def _husteji(cara: list, krok: float = 5.0) -> list:
    """bod toku každých ~5 m: [lat, lon, 1 = hladinu z pohledu mapy zakrývá les / 0]"""
    import numpy as np
    import geo
    P = []
    for (la0, lo0), (la1, lo1) in zip(cara, cara[1:]):
        x0, y0 = geo.to_local(lo0, la0); x1, y1 = geo.to_local(lo1, la1)
        n = max(1, int(((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5 / krok))
        P += [(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n) for k in range(n)]
    P.append(tuple(map(float, geo.to_local(cara[-1][1], cara[-1][0]))))
    P = np.array(P, float)
    xs = (P[:, :1] + np.array([d[0] for d in _PAS])).ravel(); ys = (P[:, 1:] + np.array([d[1] for d in _PAS])).ravel()
    zakr = _les()(xs, ys).reshape(len(P), len(_PAS)).sum(1) >= 2      # aspoň 2 vzorky lesa v pásu
    lo, la = geo.to_lonlat(P[:, 0], P[:, 1])
    return [[round(float(a), 6), round(float(b), 6), int(z)] for a, b, z in zip(la, lo, zakr)]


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
        for r in pq.read_table(fn, columns=['id', 'geometry', 'names', 'subtype', 'class', 'source_tags']).to_pylist():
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
                    plochy[n] = {'n': n, 'm2': round(m2), 'img': [round(c, 1) for c in xy(bod.y, bod.x)], 'll': [round(bod.y, 6), round(bod.x, 6)]}
            elif r['subtype'] in TOKY and 'Line' in g.geom_type:
                st = dict(r['source_tags']) if r.get('source_tags') else {}
                if st.get('tunnel') in ('yes', 'culvert', 'flooded') or str(st.get('layer', '0')).lstrip('-').isdigit() and int(st.get('layer', '0')) < 0:
                    continue                                          # zatrubněný úsek: v mapě jen čárkovaný nebo nic
                if r['subtype'] != 'river' and not geo.MESTO.get('potoky'):
                    continue
                v = g.intersection(okno)
                for ln in ([v] if v.geom_type == 'LineString' else list(getattr(v, 'geoms', []))):
                    if ln.geom_type != 'LineString' or ln.length * 111320 * 0.8 < raw.get('min_tok_m', 250): continue
                    toky.setdefault(n, []).append([[round(la, 6), round(lo, 6)] for lo, la in ln.coords])   # lat, lon – prohlížeč si přepočte na svět
    T = [{'n': n, 'reka': n in raw.get('reky', ['Ohře', 'Teplá', 'Rolava']), 'cary': [_husteji(c) for c in cc]} for n, cc in toky.items()]
    print('vody: ploch', len(plochy), 'toků', len(T))
    return {'plochy': sorted(plochy.values(), key=lambda p: -p['m2']), 'toky': T}
