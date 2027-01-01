# Vypíše verze linek MHD v JDF.zip: python nastroje/jdf_verze.py build/jdf/JDF.zip [další.zip]
# pro porovnání starého a nového jízdního řádu (platnost, počet spojů).
import csv, io, sys, zipfile
sys.path.insert(0, '.')
from geo import MESTO
P = str(MESTO['mhd']['jdf']['linky'])


def rows(zz, n):
    m = {x.lower(): x for x in zz.namelist()}
    if n.lower() not in m: return []
    return [next(csv.reader([l.rstrip().rstrip(';')])) for l in zz.read(m[n.lower()]).decode('cp1250', 'replace').splitlines() if l.strip()]


D = lambda s: f'{s[4:8]}-{s[2:4]}-{s[0:2]}'
for cesta in sys.argv[1:]:
    z = zipfile.ZipFile(cesta); print('==', cesta, len(z.namelist()), 'souborů')
    V = []
    for f in z.namelist():
        zz = zipfile.ZipFile(io.BytesIO(z.read(f)))
        for l in rows(zz, 'Linky.txt'):
            if l[0].startswith(P): V.append((l[0], D(l[13]), D(l[14]), len(rows(zz, 'Spoje.txt')), f, l[1]))
    for v in sorted(V): print(*v)
