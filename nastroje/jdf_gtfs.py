# MHD z celostátního jízdního řádu (CIS JŘ, formát JDF 1.11) -> GTFS bez tvarů tras pro mhd.py.
# Vstup: build/jdf/JDF.zip (https://portal.cisjr.cz/pub/JDF/JDF.zip), zastávky s polohou build/jdf/overture_zastavky.json
#        (Overture infrastructure: bus_stop, stop_position, platform) a ruční opravy assets/mhd_zastavky.json {"název": [lat, lon]}.
# Nastavení v mesto.json: "mhd": {"jdf": {"linky": "4250"}}  (začátek licenčního čísla linek, např. MHD Karlovy Vary 4250xx)
# Výstup: build/mhd_jdf.zip (routes, trips, stops, stop_times, calendar, calendar_dates, feed_info), zastávky bez polohy vypíše.
# JDF nemá souřadnice zastávek: poloha podle názvu (bez obce, bez diakritiky a interpunkce), shluk stejně pojmenovaných označníků.
# Kalendář: pevné kódy X (pracovní dny), + (neděle a svátky), 1–7; časové kódy 1 jede, 2 jede také, 3 jede jen, 4 nejede, 5–8 liché/sudé týdny.
# Verze linky: pro každý den platí verze s nejpozdějším „platí od“ (JDF.zip nese i staré verze se stejným koncem platnosti).
import csv, datetime as dt, difflib, io, json, math, os, re, sys, unicodedata, zipfile, collections
sys.path.insert(0, '.')
from geo import MESTO

CFG = ((MESTO.get('mhd') or {}).get('jdf') or {})
PREFIX = str(CFG.get('linky', ''))
if not PREFIX: sys.exit('mesto.json nemá mhd.jdf.linky')
DNES = dt.date.today()
DO = DNES + dt.timedelta(days=int(CFG.get('dni', 400)))


def rows(zz, n):
    m = {x.lower(): x for x in zz.namelist()}
    if n.lower() not in m: return []
    return [next(csv.reader([l.rstrip().rstrip(';')])) for l in zz.read(m[n.lower()]).decode('cp1250', 'replace').splitlines() if l.strip()]


def datum(s):
    return dt.date(int(s[4:8]), int(s[2:4]), int(s[0:2])) if s and len(s) == 8 else None


def velikonoce(r):
    a, b, c = r % 19, r // 100, r % 100
    d, e = b // 4, b % 4
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mes = (h + l - 7 * m + 114) // 31; den = (h + l - 7 * m + 114) % 31 + 1
    return dt.date(r, mes, den)


def svatky(r):
    s = {dt.date(r, m, d) for m, d in [(1, 1), (5, 1), (5, 8), (7, 5), (7, 6), (9, 28), (10, 28), (11, 17), (12, 24), (12, 25), (12, 26)]}
    v = velikonoce(r)
    return s | {v - dt.timedelta(days=2), v + dt.timedelta(days=1)}


SVATKY = svatky(DNES.year) | svatky(DNES.year + 1) | svatky(DNES.year + 2)

# ---- verze linek ----
z = zipfile.ZipFile('build/jdf/JDF.zip')
verze = collections.defaultdict(list)                     # licence -> [(od, do, soubor)]
for f in z.namelist():
    zz = zipfile.ZipFile(io.BytesIO(z.read(f)))
    for l in rows(zz, 'Linky.txt'):
        if l[0].startswith(PREFIX): verze[l[0]].append((datum(l[13]), datum(l[14]), f))
print('linek', len(verze), 'verzí', sum(len(v) for v in verze.values()))


def dny(od, do):
    d = od
    while d <= do:
        yield d; d += dt.timedelta(days=1)


def jede(den, kody, cas):
    """jede spoj v tento den? kody: pevné kódy (symboly), cas: [(typ, od, do)]"""
    jen = [c for c in cas if c[0] == '3']
    if jen: return any(c[1] <= den <= (c[2] or c[1]) for c in jen)
    if any(c[0] == '4' and c[1] <= den <= (c[2] or c[1]) for c in cas): return False
    if any(c[0] == '2' and c[1] <= den <= (c[2] or c[1]) for c in cas): return True
    obd = [c for c in cas if c[0] == '1']
    if obd and not any(c[1] <= den <= (c[2] or c[1]) for c in obd): return False
    tyd = den.isocalendar()[1]
    for c in cas:
        if c[0] in '5678':
            if c[0] in '78' and not (c[1] <= den <= (c[2] or c[1])): continue
            if (tyd % 2 == 1) != (c[0] in '57'): return False
    wd = den.isoweekday(); sv = den in SVATKY
    denni = [k for k in kody if k in 'X+1234567']
    if not denni: return True
    for k in denni:
        if k == 'X' and wd <= 5 and not sv: return True
        if k == '+' and (wd == 7 or sv): return True
        if k.isdigit() and int(k) == wd and not (sv and k != '7'): return True
    return False


def norm(n):
    n = unicodedata.normalize('NFKD', n.lower()); n = ''.join(c for c in n if not unicodedata.combining(c))
    n = re.sub(r'^karlovy vary\s*,+\s*', '', n)
    for a, b in [('nam.', 'namesti'), ('nam ', 'namesti '), ('zel.st.', 'nadrazi'), ('aut.st.', 'autobusove nadrazi'), ('rozc.', 'rozcesti'), ('ul.', ''), ('sidl.', 'sidliste'), ('kpt.', 'kapitana '), ('rest.', 'restaurace '), ('st.michael', 'saint michael')]:
        n = n.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '', n)


# ---- polohy zastávek ----
ZS = collections.defaultdict(list)
for n, cls, lon, lat in json.load(open('build/jdf/overture_zastavky.json', encoding='utf-8')):
    if n: ZS[norm(n)].append((lat, lon))
RUCNE = json.load(open('assets/mhd_zastavky.json', encoding='utf-8')) if os.path.exists('assets/mhd_zastavky.json') else {}


def m_(a, b):
    return math.hypot((a[0] - b[0]) * 111320, (a[1] - b[1]) * 111320 * 0.64)


def poloha(nazev):
    if nazev in RUCNE: return tuple(RUCNE[nazev]), 'ručně'
    k = norm(nazev)
    pts = ZS.get(k)
    how = 'přesně'
    if not pts:
        c = difflib.get_close_matches(k, ZS.keys(), n=1, cutoff=0.88)
        if not c: return None, None
        pts = ZS[c[0]]; how = 'podobně ' + c[0]
    # největší shluk označníků do 250 m
    best = max(pts, key=lambda p: sum(1 for q in pts if m_(p, q) < 250))
    sh = [q for q in pts if m_(best, q) < 250]
    return (sum(q[0] for q in sh) / len(sh), sum(q[1] for q in sh) / len(sh)), how


# ---- spoje ----
routes, trips, stimes, sluzby, stops, nepoloha, jak = {}, [], [], {}, {}, collections.Counter(), collections.Counter()
for lic, vv in sorted(verze.items()):
    vv.sort(key=lambda v: v[0])
    for i, (od, do, f) in enumerate(vv):
        kon = min(do, DO, (vv[i + 1][0] - dt.timedelta(days=1)) if i + 1 < len(vv) else DO)
        zac = max(od, DNES - dt.timedelta(days=int(os.environ.get("JDF_ZPET", 1))))   # JDF_ZPET=0: bez včerejška (po výměně řádu)
        if zac > kon: continue
        zz = zipfile.ZipFile(io.BytesIO(z.read(f)))
        lin = rows(zz, 'Linky.txt')[0]
        cislo = str(int(lic[-3:])) if lic.startswith(PREFIX) else lic
        routes[lic] = [lic, cislo, lin[1]]
        pk = {p[0]: p[1] for p in rows(zz, 'Pevnykod.txt')}
        zast = {r[0]: ','.join(x for x in r[1:4] if x) for r in rows(zz, 'Zastavky.txt')}
        cas = collections.defaultdict(list)
        for c in rows(zz, 'Caskody.txt'):
            cas[c[1]].append((c[4], datum(c[5]), datum(c[6])))
        zs = collections.defaultdict(list)
        for r in rows(zz, 'Zasspoje.txt'):
            t = r[11] or r[10]
            if not re.fullmatch(r'\d{4}', t or ''): continue         # < neprojíždí, | projíždí bez zastavení
            a = r[10] if re.fullmatch(r'\d{4}', r[10] or '') else t
            zs[r[1]].append((int(r[2]), zast.get(r[3], r[3]), int(a[:2]) * 3600 + int(a[2:]) * 60, int(t[:2]) * 3600 + int(t[2:]) * 60))
        for s in rows(zz, 'Spoje.txt'):
            sp = s[1]; body = zs.get(sp)
            if not body or len(body) < 2: continue
            body.sort(key=lambda q: q[0], reverse=int(sp) % 2 == 0)
            # časy přes půlnoc
            off, prev, b2 = 0, -1, []
            for q in body:
                a_, d_ = q[2] + off, q[3] + off
                if a_ < prev: off += 86400; a_ += 86400; d_ += 86400
                if d_ < a_: d_ += 86400
                b2.append((q[1], a_, d_)); prev = d_
            kody = [pk.get(k, '') for k in s[2:12] if k]
            dates = frozenset(d for d in dny(zac, kon) if jede(d, kody, cas.get(sp, [])))
            if not dates: continue
            sid = sluzby.setdefault(dates, f's{len(sluzby)}')
            tid = f'{lic}_{f}_{sp}'
            trips.append((lic, sid, tid, b2[-1][0]))
            for j, (n, a_, d_) in enumerate(b2):
                if n not in stops:
                    p, h = poloha(n); stops[n] = p; jak[h if not h or not h.startswith('podobně') else 'podobně'] += 1
                    if h and h.startswith('podobně'): print('  podobně:', n, '->', h[8:])
                if stops[n] is None: nepoloha[n] += 1
                stimes.append((tid, j + 1, a_, d_, n))
print('spojů', len(trips), 'služeb', len(sluzby), 'zastávek', len(stops), dict(jak))
print('bez polohy', len(nepoloha), nepoloha.most_common(60))

# ---- GTFS ----
hms = lambda s: f'{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}'
out = io.StringIO
def tab(head, data):
    b = io.StringIO(); w = csv.writer(b, lineterminator='\n'); w.writerow(head); w.writerows(data); return b.getvalue()
sid_n = {n: f'z{i}' for i, n in enumerate(stops)}
cal, cald = [], []
for dates, sid in sluzby.items():
    ds = sorted(dates); od, do = ds[0], ds[-1]
    wd = []
    for k in range(1, 8):
        vse = [d for d in dny(od, do) if d.isoweekday() == k]
        wd.append(1 if vse and sum(d in dates for d in vse) * 2 > len(vse) else 0)
    cal.append([sid] + wd + [od.strftime('%Y%m%d'), do.strftime('%Y%m%d')])
    for d in dny(od, do):
        base = wd[d.isoweekday() - 1] == 1
        if (d in dates) != base: cald.append([sid, d.strftime('%Y%m%d'), 1 if d in dates else 2])
with zipfile.ZipFile('build/mhd_jdf.zip', 'w', zipfile.ZIP_DEFLATED) as o:
    o.writestr('routes.txt', tab(['route_id', 'route_short_name', 'route_long_name', 'route_type'], [[r[0], r[1], r[2], 3] for r in routes.values()]))
    o.writestr('trips.txt', tab(['route_id', 'service_id', 'trip_id', 'trip_headsign', 'shape_id'], [list(t) + [''] for t in trips]))
    o.writestr('stops.txt', tab(['stop_id', 'stop_name', 'stop_lat', 'stop_lon'], [[sid_n[n], n, f'{p[0]:.6f}' if p else '', f'{p[1]:.6f}' if p else ''] for n, p in stops.items()]))
    o.writestr('stop_times.txt', tab(['trip_id', 'stop_sequence', 'arrival_time', 'departure_time', 'stop_id'], [[t, q, hms(a), hms(d), sid_n[n]] for t, q, a, d, n in stimes]))
    o.writestr('calendar.txt', tab(['service_id', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'start_date', 'end_date'], cal))
    o.writestr('calendar_dates.txt', tab(['service_id', 'date', 'exception_type'], cald))
    o.writestr('feed_info.txt', tab(['feed_publisher_name', 'feed_version'], [['CIS JŘ (Ministerstvo dopravy)', 'JDF ' + DNES.strftime('%Y-%m-%d')]]))
print('build/mhd_jdf.zip kB', os.path.getsize('build/mhd_jdf.zip') // 1000, 'platnost do', max((max(d) for d in sluzby), default=None))
