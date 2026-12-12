# referenční fotky z ulice z Panoramaxu (otevřená obdoba Street View, https://panoramax.xyz, licence u každé fotky,
# většinou CC BY-SA 4.0) – jen místní podklad pro modeláře jako fotky z Commons, do gitu ani na web nepatří.
# .venv/bin/python pamatky/podklady_panoramax.py [slug …] [--okruh 80] [--max 6] [--znovu]
# Vybere snímky do `okruh` metrů od bodu stavby, které míří na stavbu (u 360° panoramat vyřízne výhled směrem ke stavbě),
# z různých míst; uloží podklady-soukrome/pamatky/<slug>/panoramax/NN.jpg, zdroje.json (autor, licence, odkaz) a _arch.jpg.
# Bez slugů projde seznam.json a přeskočí stavby se zámkem modeláře (_zamek_*) i ty, které už panoramax/ mají.
import io, json, math, os, sys, time, urllib.parse, urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = 'https://api.panoramax.xyz/api/search'
UA = {'User-Agent': 'izomapa-vary-podklady/1.0'}
FOV_FOTKA = 60          # odhad zorného úhlu běžné (ne 360°) fotky
VYREZ_360 = 90          # šířka výřezu z panoramatu ve stupních


def arg(jmeno, vychozi):
    if jmeno in sys.argv:
        i = sys.argv.index(jmeno); v = sys.argv[i + 1]; del sys.argv[i:i + 2]; return type(vychozi)(v)
    return vychozi


OKRUH, MAX = arg('--okruh', 80), arg('--max', 6)
ZNOVU = '--znovu' in sys.argv
SLUGY = [a for a in sys.argv[1:] if not a.startswith('--')]


def get(url, binarni=False):
    for pokus in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                b = r.read()
            return b if binarni else json.loads(b)
        except Exception as e:                      # síť / 429: chvíli počkat a zkusit znovu
            if pokus == 2: raise
            time.sleep(3 * (pokus + 1))


def metry(la1, lo1, la2, lo2):
    return math.hypot((la2 - la1) * 111320, (lo2 - lo1) * 111320 * math.cos(math.radians(la1)))


def smer(la1, lo1, la2, lo2):                       # azimut z bodu 1 na bod 2 (0 = sever, po směru hodin)
    return math.degrees(math.atan2((lo2 - lo1) * math.cos(math.radians(la1)), la2 - la1)) % 360


def rozdil(a, b):
    return abs((a - b + 180) % 360 - 180)


def je_360(p):
    o = p.get('pers:interior_orientation') or {}
    return o.get('field_of_view') == 360 or p.get('pers:projection') == 'equirectangular' or 'equirectangular' in json.dumps(o)


def kandidati(la, lo):
    dla, dlo = OKRUH / 111320, OKRUH / (111320 * math.cos(math.radians(la)))
    q = urllib.parse.urlencode({'bbox': f'{lo - dlo},{la - dla},{lo + dlo},{la + dla}', 'limit': 500})
    out = []
    for f in get(f'{API}?{q}').get('features', []):
        p = f['properties']; clo, cla = f['geometry']['coordinates']
        d = metry(cla, clo, la, lo)
        if d > OKRUH or d < 4 or p.get('geovisio:status', 'ready') != 'ready':
            continue
        b, az, pano = smer(cla, clo, la, lo), p.get('view:azimuth'), je_360(p)
        if az is None: continue
        uhel = 0 if pano else rozdil(az, b)
        if uhel > FOV_FOTKA / 2 - 5: continue              # fotka na stavbu nemíří
        out.append({'f': f, 'd': d, 'b': b, 'az': az, 'pano': pano, 'skore': d + uhel * 1.5 + (10 if pano else 0)})
    out.sort(key=lambda k: k['skore'])
    vyber = []
    for k in out:                                         # různá místa: aspoň 6 m od už vybraných
        fc = k['f']['geometry']['coordinates']
        if all(metry(fc[1], fc[0], v['f']['geometry']['coordinates'][1], v['f']['geometry']['coordinates'][0]) > 6 for v in vyber):
            vyber.append(k)
        if len(vyber) >= MAX: break
    return vyber


def vyrez_360(img, az, b):
    W, H = img.size
    x = ((b - az) / 360 + 0.5) % 1 * W; s = W * VYREZ_360 / 360
    pas = Image.new('RGB', (W * 2, H)); pas.paste(img, (0, 0)); pas.paste(img, (W, 0))   # přes okraj panoramatu
    x0 = int(x - s / 2) % W
    return pas.crop((x0, int(H * 0.22), int(x0 + s), int(H * 0.72)))


def arch(cesty, cil):
    if not cesty: return
    T = [Image.open(c).convert('RGB') for c in cesty]
    for t in T: t.thumbnail((400, 300))
    A = Image.new('RGB', (400 * min(3, len(T)), 300 * math.ceil(len(T) / 3)), 'white')
    for i, t in enumerate(T): A.paste(t, ((i % 3) * 400, (i // 3) * 300))
    A.save(cil, quality=85)


def stahni(slug):
    P = json.load(open(os.path.join(ROOT, 'pamatky', f'{slug}.json'), encoding='utf-8'))
    d = os.path.join(ROOT, 'podklady-soukrome', 'pamatky', slug, 'panoramax')
    if os.path.isdir(d) and os.listdir(d) and not ZNOVU:
        print(slug, 'už má panoramax/ (--znovu přepíše)'); return
    os.makedirs(d, exist_ok=True)
    vyber = kandidati(P['lat'], P['lon'])
    zdroje, cesty = [], []
    for i, k in enumerate(vyber, 1):
        f, p = k['f'], k['f']['properties']
        img = Image.open(io.BytesIO(get(f['assets']['sd']['href'], True))).convert('RGB')
        if k['pano']: img = vyrez_360(img, k['az'], k['b'])
        soubor = f'{i:02d}.jpg'; img.save(os.path.join(d, soubor), quality=88); cesty.append(os.path.join(d, soubor))
        autor = ', '.join(x.get('name', '') for x in f.get('providers', []) if x.get('name')) or p.get('geovisio:producer')
        zdroje.append({'soubor': soubor, 'id': f['id'],
                       'api': next((l['href'] for l in f.get('links', []) if l['rel'] == 'self'), None),
                       'autor': autor, 'licence': p.get('license'), 'datum': (p.get('datetime') or '')[:10],
                       'vzdalenost_m': round(k['d']), 'pohled_na_stavbu': round(k['b']), '360': k['pano']})
        time.sleep(0.5)
    json.dump(zdroje, open(os.path.join(d, 'zdroje.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    arch(cesty, os.path.join(d, '_arch.jpg'))
    print(slug, len(zdroje), 'fotek z Panoramaxu' + (f" ({sum(z['360'] for z in zdroje)} výřezů z 360°)" if zdroje else ' – v okolí nic'))


if __name__ == '__main__':
    if not SLUGY:
        S = json.load(open(os.path.join(ROOT, 'pamatky', 'seznam.json'), encoding='utf-8'))
        zam = lambda s: any(n.startswith('_zamek_') for n in os.listdir(os.path.join(ROOT, 'podklady-soukrome', 'pamatky', s))) \
            if os.path.isdir(os.path.join(ROOT, 'podklady-soukrome', 'pamatky', s)) else False
        SLUGY = [s for s in S if not zam(s)]
    for s in SLUGY:
        try: stahni(s)
        except Exception as e: print(s, 'CHYBA', e)
