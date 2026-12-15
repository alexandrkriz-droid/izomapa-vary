"""Šipky u silnic, které vedou ven z mapy („→ Plzeň“): najde, kde hlavní silnice protínají okraj mapy, a zapíše
assets/vyjezdy.json = [{ref, cil, x, y, dx, dy}], x/y = bod na okraji (lokální metry), dx/dy = jednotkový směr ven.
Cíle jsou ruční (CILE, podle tras silnic a obcí z Overture, 15. 12. 2026); silnice bez cíle v CILE se vynechá.
Spustit po změně čtverců mapy: python nastroje/vyjezdy.py && python build_html.py
"""
import glob, json, math, os, sys
import pandas as pd, shapely, shapely.ops
from shapely.geometry import LineString, box

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import geo

# (číslo silnice, okraj mapy) -> cíl;  okraje: w, e, s, n
CILE = {
    ('D6', 'w'): 'Cheb',
    ('6', 'e'): 'Praha',
    ('13', 'e'): 'Chomutov',
    ('20', 's'): 'Plzeň',
    ('209', 'w'): 'Chodov', ('209', 'n'): 'Chodov',
    ('220', 'n'): 'Nejdek',
    ('222', 'w'): 'Chodov',
    ('222', 'e'): 'Kyselka',
}
TRIDY = ['motorway', 'trunk', 'primary', 'secondary']

x0, y0, x1, y1 = geo.extent()
cells = [box(c[0] * 2 * geo.HALF - geo.HALF, c[1] * 2 * geo.HALF - geo.HALF, c[0] * 2 * geo.HALF + geo.HALF, c[1] * 2 * geo.HALF + geo.HALF) for c in geo.CHUNKS]
MAPA = shapely.ops.unary_union(cells)
HRANA = MAPA.boundary


def okraj(p):
    d = {'w': abs(p.x - x0), 'e': abs(p.x - x1), 's': abs(p.y - y0), 'n': abs(p.y - y1)}
    return min(d, key=d.get)


nalezy, videno = [], set()
for f in ['data/segment.parquet'] + sorted(glob.glob('data_c*/segment.parquet')):
    s = pd.read_parquet(f, columns=['id', 'subtype', 'class', 'routes', 'geometry'])
    for r in s[(s.subtype == 'road') & s['class'].isin(TRIDY)].itertuples():
        if r.id in videno: continue
        videno.add(r.id)
        refs = [q.get('ref') for q in (r.routes if r.routes is not None else []) if q.get('ref')]
        if not refs: continue
        g = shapely.from_wkb(r.geometry); a, b = geo.to_local(*zip(*g.coords)); L = LineString(zip(a, b))
        I = L.intersection(HRANA)
        for p in ([I] if I.geom_type == 'Point' else list(getattr(I, 'geoms', []))):
            if p.geom_type != 'Point': continue
            o = okraj(p); cil = next((CILE[(ref, o)] for ref in refs if (ref, o) in CILE), None)
            if not cil: continue
            ref = next(ref for ref in refs if (ref, o) in CILE)
            sp = L.project(p)
            q = [L.interpolate(max(0, sp - 250)), L.interpolate(min(L.length, sp + 250))]
            q = [t for t in q if MAPA.contains(t)] or q          # bod uvnitř mapy kousek od okraje
            dx, dy = p.x - q[0].x, p.y - q[0].y; n = math.hypot(dx, dy) or 1
            nalezy.append({'ref': ref, 'cil': cil, 'x': round(p.x), 'y': round(p.y), 'dx': round(dx / n, 3), 'dy': round(dy / n, 3)})

# jedna šipka na silnici a cíl (dvojitá vozovka D6 nebo roh mapy dají víc průsečíků blízko sebe)
vysl = []
for v in nalezy:
    if any(w['ref'] == v['ref'] and w['cil'] == v['cil'] and math.hypot(w['x'] - v['x'], w['y'] - v['y']) < 1200 for w in vysl): continue
    vysl.append(v)
json.dump(vysl, open('assets/vyjezdy.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for v in vysl: print(v)
print('šipek', len(vysl))
