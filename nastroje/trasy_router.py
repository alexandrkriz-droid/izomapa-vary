"""Vyrobí assets/doplnky/trasy.json: trasy procházek vedené po pěšinách a cestách z dat Overture/OSM (segment.parquet).
Zastavení (lat/lon) jsou v TRASY níže; mezi nimi se hledá nejkratší pěší cesta (Dijkstra), silnice jsou penalizované.
Spuštění: python nastroje/trasy_router.py"""
from __future__ import annotations

import glob, heapq, json, math
from pathlib import Path

import pyarrow.parquet as pq
import shapely

ROOT = Path(__file__).resolve().parent.parent
CENA = {'footway': 1.0, 'path': 1.0, 'steps': 1.1, 'track': 1.05, 'pedestrian': 1.0, 'living_street': 1.2,
        'residential': 1.4, 'service': 1.4, 'unclassified': 1.6, 'cycleway': 1.2, 'unknown': 1.5,
        'tertiary': 2.2, 'secondary': 3.0, 'primary': 5.0}


def m(a, b):
    dy = (a[0] - b[0]) * 111320.0
    dx = (a[1] - b[1]) * 111320.0 * math.cos(math.radians(50.22))
    return math.hypot(dx, dy)


def znaceni():
    """OSM id cest -> barvy turistického značení (z relací route=hiking, podklady-soukrome/trasy)."""
    f = ROOT / 'podklady-soukrome/trasy/osm_turisticke_relace.json'
    out: dict = {}
    if f.is_file():
        for r in json.loads(f.read_text(encoding='utf-8'))['elements']:
            barva = (r.get('tags', {}).get('osmc:symbol') or '').split(':')[0]
            for mb in r.get('members', []):
                if mb['type'] == 'way' and barva:
                    out.setdefault(mb['ref'], set()).add(barva)
    return out


def graf():
    G: dict = {}
    zn = znaceni()
    for f in [ROOT / 'data/segment.parquet', *map(Path, glob.glob(str(ROOT / 'data_c*/segment.parquet')))]:
        t = pq.read_table(f, columns=['subtype', 'class', 'geometry', 'sources'])
        for st, cl, g, src in zip(*(t.column(c).to_pylist() for c in ('subtype', 'class', 'geometry', 'sources'))):
            if st != 'road' or cl not in CENA:
                continue
            barvy = set()
            for s in src or []:
                rid = s.get('record_id') or ''
                if rid.startswith('w'):
                    barvy |= zn.get(int(rid[1:].split('@')[0]), set())
            pts = [(round(y, 7), round(x, 7)) for x, y in shapely.from_wkb(g).coords]
            for a, b in zip(pts, pts[1:]):
                w = m(a, b) * CENA[cl]
                G.setdefault(a, []).append((b, w, frozenset(barvy))); G.setdefault(b, []).append((a, w, frozenset(barvy)))
    return G


def nejblizsi(G, p):
    n = min(G, key=lambda q: m(p, q))
    return n, m(p, n)


def cesta(G, a, b, preferuj=()):
    dist, prev, h = {a: 0.0}, {}, [(0.0, a)]
    while h:
        d, u = heapq.heappop(h)
        if u == b:
            break
        if d > dist.get(u, 1e18):
            continue
        for v, w, barvy in G[u]:
            nd = d + (w * 0.55 if barvy & set(preferuj) else w)
            if nd < dist.get(v, 1e18):
                dist[v], prev[v] = nd, u
                heapq.heappush(h, (nd, v))
    if b not in dist:
        return None
    out = [b]
    while out[-1] != a:
        out.append(prev[out[-1]])
    return out[::-1]


def main():
    spec = json.loads((ROOT / 'nastroje/trasy_spec.json').read_text(encoding='utf-8'))
    G = graf()
    print('uzlů', len(G))
    out = []
    for t in spec['trasy']:
        cara, zast = [], []
        body = t['body']
        snapy = []
        for z in body:
            n, d = nejblizsi(G, (z['lat'], z['lon']))
            snapy.append(n)
            if d > 60:
                print(f"  ! {t['id']}: {z['nazev']} je {d:.0f} m od cesty")
            if not z.get('pruchozi'):
                zast.append({'nazev': z['nazev'], 'lat': z['lat'], 'lon': z['lon']})
        for a, b in zip(snapy, snapy[1:]):
            c = cesta(G, a, b, t.get('preferuj', ()))
            if c is None:
                print(f"  ! {t['id']}: nespojeno"); break
            cara.extend(c if not cara else c[1:])
        delka = sum(m(a, b) for a, b in zip(cara, cara[1:]))
        print(f"{t['id']}: {delka/1000:.2f} km (uvedeno {t.get('delka_km')})")
        tt = {k: v for k, v in t.items() if k not in ('body', 'preferuj')}
        tt['cara'] = [[round(a, 6), round(b, 6)] for a, b in cara]
        tt['zastaveni'] = zast
        tt['delka_mapa_km'] = round(delka / 1000, 2)
        out.append(tt)
    data = {'_pozn': spec['_pozn'], 'enabled': True, 'trasy': out}
    (ROOT / 'assets/doplnky/trasy.json').write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()
