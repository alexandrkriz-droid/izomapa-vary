"""Odstavené vlaky na nádražích a autobusy na stáních autobusového nádraží (jen pro oživení mapy, nejezdí).
Zapíše assets/odstavene.json = {"vlaky": [{model, p: [[x, y], …]}], "busy": [{x, y, dx, dy, col}]} v lokálních metrech;
kreslí web/js/89-kresleni.js. Koleje: u nádraží, mimo trasy vlaků z jízdního řádu (site/mhd.json), bez mostů a tunelů.
Spustit po změně jízdních řádů nebo dat: python nastroje/odstavene.py && python build_html.py
"""
import glob, json, math, os, sys
import pandas as pd, shapely
from shapely.geometry import LineString, Point
import shapely.ops

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import geo

# nádraží: bod (lat, lon), kolik souprav, jaké (délky souprav z TRAINS ve web/js/80-vozidla.js)
NADRAZI = {
    'Horní nádraží': ((50.23526, 12.86677), ['regionova', 'vozy', 'regioshark', 'lokomotiva']),
    'Dolní nádraží': ((50.230057, 12.86405), ['regioshark', 'regionova', 'vozy']),
}
DELKA = {'regionova': 28.4, 'regioshark': 43.6, 'vozy': 80.0, 'lokomotiva': 18.0}
DOSAH = 260          # m od budovy nádraží
ODSTUP = 3.8         # m od trasy jedoucích vlaků a od jiné soupravy (osa–osa; kolej vedle má 4,5 m)

# autobusové nádraží: stání na jižní straně přístřešků (model autobusove-nadrazi), na vozovce terminálu, kudy MHD nejezdí
BUS_STANI = [(32.7, 1716.8), (50.7, 1719.8), (68.7, 1722.8), (103.7, 1727.8), (138.7, 1732.8)]
BUS_SMER = 9.0       # stupně (osa přístřešků)
BUS_BARVY = ['#e9e6dc', '#2f6fd1', '#f2c230', '#f4f4f2', '#c23a2a']

m = json.load(open('site/mhd.json', encoding='utf-8'))
vlakove = {t[1] for t in m['trips'] if m['routes'][t[0]][1] == 2}
TRASY = shapely.union_all([LineString(m['shapes'][i]) for i in vlakove if len(m['shapes'][i]) > 1])

koleje, videno = [], set()
for f in ['data/segment.parquet'] + sorted(glob.glob('data_c*/segment.parquet')):
    s = pd.read_parquet(f, columns=['id', 'subtype', 'class', 'rail_flags', 'geometry'])
    for r in s[s.subtype == 'rail'].itertuples():
        if r.id in videno or r[3] != 'standard_gauge': continue
        videno.add(r.id)
        fl = {v for q in (r.rail_flags if r.rail_flags is not None else []) for v in (q.get('values') if q.get('values') is not None else [])}
        if fl & {'is_bridge', 'is_tunnel', 'is_abandoned', 'is_disused'}: continue
        g = shapely.from_wkb(r.geometry); a, b = geo.to_local(*zip(*g.coords))
        koleje.append(LineString(zip(a, b)))

vlaky, obsazeno = [], []
for nazev, ((la, lo), modely) in NADRAZI.items():
    P = Point(*geo.to_local(lo, la))
    kand = sorted((k for k in koleje if k.distance(P) < DOSAH), key=lambda k: k.distance(P))
    for model in modely:
        D = DELKA[model]
        for k in kand:
            if k.length < D + 6: continue
            s0 = min(max(k.project(P), D / 2 + 3), k.length - D / 2 - 3)
            usek = shapely.ops.substring(k, s0 - D / 2, s0 + D / 2)
            if usek.distance(TRASY) < ODSTUP or any(usek.distance(o) < ODSTUP for o in obsazeno): continue
            usek = usek.segmentize(5.0)
            vlaky.append({'model': model, 'p': [[round(x, 1), round(y, 1)] for x, y in usek.coords]})
            obsazeno.append(usek)
            print(f'{nazev}: {model} na koleji {round(k.length)} m, {round(usek.distance(P))} m od budovy')
            break
        else:
            print(f'{nazev}: {model} se nevešel')

a = math.radians(BUS_SMER)
busy = [{'x': x, 'y': y, 'dx': round(math.cos(a), 3), 'dy': round(math.sin(a), 3), 'col': BUS_BARVY[i % len(BUS_BARVY)]} for i, (x, y) in enumerate(BUS_STANI)]
json.dump({'vlaky': vlaky, 'busy': busy}, open('assets/odstavene.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('vlaků', len(vlaky), 'autobusů', len(busy))
