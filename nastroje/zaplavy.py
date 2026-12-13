"""Stáhne oficiální záplavová území (Q5, Q20, Q100) z ISVS Voda (VÚV TGM) pro výřez mapy a uloží je
pro doplněk Živá Ohře do assets/doplnky/ohre_zaplavy.json (lat/lon, zjednodušené, oříznuté na mapu).

Zdroj: ags.vuv.cz, služba isvs_voda/isvs_voda, vrstvy ZaplavUzemi_Q5/Q20/Q100.
Podmínky: data lze dál prezentovat s uvedením zdroje (metadata CZ-VUV-MD-ZaplavUzemi).

Spuštění: .venv/Scripts/python nastroje/zaplavy.py
"""
from __future__ import annotations

import json, sys, urllib.parse, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import geo  # noqa: E402
import shapely  # noqa: E402
from shapely.geometry import shape  # noqa: E402

URL = 'https://ags.vuv.cz/arcgis/rest/services/isvs_voda/isvs_voda/MapServer/{id}/query'
VRSTVY = {'q5': 15, 'q20': 14, 'q100': 13}        # id vrstev ve službě (ověřeno 13. 12. 2026)
TOL = 0.000012                                     # zjednodušení ~1 m
OUT = Path(__file__).resolve().parent.parent / 'assets' / 'doplnky' / 'ohre_zaplavy.json'


def stahni(lid: int, bbox) -> list[dict]:
    lo0, lo1, la0, la1 = bbox
    q = urllib.parse.urlencode({
        'where': '1=1', 'geometry': f'{lo0},{la0},{lo1},{la1}', 'geometryType': 'esriGeometryEnvelope',
        'inSR': 4326, 'outSR': 4326, 'spatialRel': 'esriSpatialRelIntersects',
        'outFields': 'NAZ_TOK,Naz_tok', 'returnGeometry': 'true', 'f': 'geojson'})
    req = urllib.request.Request(URL.format(id=lid) + '?' + q, headers={'User-Agent': 'izomapa-zaplavy'})
    with urllib.request.urlopen(req, timeout=300) as r:
        d = json.load(r)
    if 'error' in d:
        raise RuntimeError(d['error'])
    return d.get('features', [])


def main() -> None:
    bbox = geo.bbox_lonlat(0)
    lo0, lo1, la0, la1 = bbox
    okno = shapely.box(lo0, la0, lo1, la1)
    out = {'zdroj': 'Záplavová území Q5, Q20, Q100: VÚV TGM, ISVS Voda (MZe, MŽP), staženo 13. 12. 2026',
           'odkaz': 'https://heis.vuv.cz/', 'urovne': {}}
    for key, lid in VRSTVY.items():
        polys = []
        toky = set()
        for f in stahni(lid, bbox):
            p = f.get('properties') or {}
            g = shape(f['geometry']).intersection(okno).simplify(TOL, preserve_topology=True)
            if g.is_empty:
                continue
            toky.add(p.get('NAZ_TOK') or p.get('Naz_tok'))
            for pg in ([g] if g.geom_type == 'Polygon' else [x for x in getattr(g, 'geoms', []) if x.geom_type == 'Polygon']):
                if pg.area * 111320 * 71300 < 50:
                    continue
                rings = [pg.exterior] + list(pg.interiors)
                polys.append([[[round(y, 6), round(x, 6)] for x, y in r.coords] for r in rings])   # lat, lon
        out['urovne'][key] = polys
        print(key, 'polygonů', len(polys), 'toky', sorted(t for t in toky if t))
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('uloženo', OUT, round(OUT.stat().st_size / 1024), 'kB')


if __name__ == '__main__':
    main()
