# Změny celostátního jízdního řádu během roku (měsíční složky portal.cisjr.cz) -> build/vlaky/zmeny/*.zip
# Stáhne odřeknutí (cancel_*) našich vlaků a všechny nově přidané trasy (PA_* mimo cancel), už stažené přeskočí.
#   .venv/Scripts/python nastroje/vlaky_zmeny.py 2026-12 2027-01
import concurrent.futures as cf, gzip, json, os, re, sys, urllib.request, zipfile
R = 'https://portal.cisjr.cz/pub/draha/celostatni/szdc/2027/'; OUT = 'build/vlaky/zmeny'; os.makedirs(OUT, exist_ok=True)
core = lambda s: re.search(r'PA_0054_(\S+?)_\d\d_20', s)[1]
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'izomapa'}), timeout=25) as r: return r.read()
Z = zipfile.ZipFile('build/vlaky/JR2027.zip'); NASE = {core(n) for n in Z.namelist() if b'Karlovy Vary' in Z.read(n)}
F = []
for m in sys.argv[1:]:
    for x in sorted(set(re.findall(r'>([^<>\s]+\.xml\.zip)<', get(f'{R}{m}/').decode('utf-8', 'replace')))):
        if not x.startswith('cancel_') or core(x) in NASE: F.append((m, x))
def st(t):
    m, x = t; p = f'{OUT}/{x}'
    if os.path.exists(p): return 0
    try: b = get(f'{R}{m}/{x}')
    except Exception as e: return f'{x} {e!r}'[:120]
    open(p, 'wb').write(b); return 1
with cf.ThreadPoolExecutor(6) as ex: V = list(ex.map(st, F))
print('souborů', len(F), 'nově', sum(v == 1 for v in V), 'chyby', [v for v in V if isinstance(v, str)][:5])
for m, x in F:                                                  # které se týkají Karlových Varů
    if not os.path.exists(f'{OUT}/{x}'): continue
    b = gzip.decompress(open(f'{OUT}/{x}', 'rb').read())          # přípona je .zip, obsah gzip
    if x.startswith('cancel_') or b'Karlovy Vary' in b: print('KV', m, x, re.findall(rb'<OperationalTrainNumber>(\w+)', b)[:1], set(re.findall(rb'<TrafficType>(\w+)', b)))
