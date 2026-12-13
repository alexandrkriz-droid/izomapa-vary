"""Vyrobí assets/doplnky/osobnosti.json pro doplněk „Procházka s osobností“.
Zdroj: podklady-soukrome/obsah/osobnosti.json (rešerše 13. 12. 2026). Alex schválil osobnosti v VYBER;
mezi zastaveními se hledá pěší cesta stejně jako u procházkových tras (nastroje/trasy_router.py).
Spuštění: python nastroje/osobnosti.py"""
from __future__ import annotations

import json
from pathlib import Path

from trasy_router import ROOT, cesta, graf, m, nejblizsi

VYBER = ['goethe', 'petr-veliky', 'karel-iv']          # schváleno Alexem 13. 12. 2026 (Marx ne)
VYHRADY = {                                             # Alexovo rozhodnutí: sporné zastavení nechat, s výhradou v textu
    ('goethe', 'Dům Madrid'): 'Zdroje se tu ale rozcházejí: podle jiného pramene bydlel v domě U Zeleného papouška.',
}
POSTAVY = {'goethe': {'kabat': [54, 84, 140], 'klobouk': [40, 40, 46]},
           'petr-veliky': {'kabat': [40, 110, 70], 'klobouk': [30, 30, 34]},
           'karel-iv': {'kabat': [150, 36, 44], 'klobouk': [222, 180, 60]}}


# zastavení, která mají v mapě vlastní model: bod zastavení = poloha modelu (pamatky/<slug>.json), ať číslo stojí na správném domě
MODELY = {
    ('goethe', 'Dům U Tří mouřenínů'): 'dum-u-tri-moureninu', ('goethe', 'Dům Mozart'): 'dum-mozart',
    ('goethe', 'Dům Bílý zajíc'): 'dum-bily-zajic', ('goethe', 'Dům Elefant'): 'lazensky-dum-elefant',
    ('goethe', 'Dům Madrid'): 'dum-madrid', ('goethe', 'Busta J. W. Goetha'): 'busta-j-w-goetha',
    ('petr-veliky', 'Dům Petr ('): 'dum-petr', ('petr-veliky', 'Dům Petr Veliký'): 'dum-petr-veliky',
    ('petr-veliky', 'Petrova výšina'): 'busta-cara-petra-velikeho',
    ('karel-iv', 'Jelení skok'): 'socha-kamzika', ('karel-iv', 'Zámecká věž'): 'zamecka-vez',
    ('karel-iv', 'Socha Karla IV.'): 'socha-karla-iv',
}


def poloha(oid, z):
    for (o, nazev), slug in MODELY.items():
        if o == oid and z['nazev'].startswith(nazev):
            p = json.loads((ROOT / 'pamatky' / f'{slug}.json').read_text(encoding='utf-8'))
            return p['lat'], p['lon']
    return z['lat'], z['lon']


def main():
    src = json.loads((ROOT / 'podklady-soukrome/obsah/osobnosti.json').read_text(encoding='utf-8'))
    G = graf()
    out = []
    for o in src['osobnosti']:
        if o['id'] not in VYBER:
            continue
        snapy, zast = [], []
        for z in o['zastaveni']:
            z = {**z}; z['lat'], z['lon'] = poloha(o['id'], z)
            n, d = nejblizsi(G, (z['lat'], z['lon']))
            if d > 60:
                print(f"  ! {o['id']}: {z['nazev']} je {d:.0f} m od cesty")
            snapy.append(n)
            text = z['text']
            for (oid, nazev), v in VYHRADY.items():
                if oid == o['id'] and z['nazev'].startswith(nazev):
                    text += ' ' + v
            zast.append({k: z[k] for k in ('nazev', 'adresa', 'lat', 'lon', 'rok', 'zdroj') if z.get(k)} | {'text': text})
        # každé zastavení má vlastní bod přímo u domu: z pěšiny odbočka k domu a zpět (sousední domy se tak nepřekryjí)
        dum = [(z['lat'], z['lon']) for z in zast]
        cara, idx = [dum[0], snapy[0]], [0]
        for j, (a, b) in enumerate(zip(snapy, snapy[1:]), 1):
            c = cesta(G, a, b) or [a, b]
            cara.extend(c[1:])
            cara.append(dum[j]); idx.append(len(cara) - 1)
            if j < len(snapy) - 1: cara.append(b)
        for z, i in zip(zast, idx):
            z['i'] = i                                   # index bodu čáry, kde postava zastaví
        delka = sum(m(a, b) for a, b in zip(cara, cara[1:]))
        print(f"{o['id']}: {len(zast)} zastavení, {delka/1000:.2f} km")
        out.append({'id': o['id'], 'jmeno': o['jmeno'], 'roky': o['roky'], 'uvod': o['uvod'], 'zdroj': o.get('zdroj'),
                    'postava': POSTAVY.get(o['id'], {}), 'delka_km': round(delka / 1000, 2),
                    'cara': [[round(a, 6), round(b, 6)] for a, b in cara], 'zastaveni': zast})
    data = {'_pozn': 'Procházka s osobností. Fakta z rešerše podklady-soukrome/obsah/osobnosti.json (zdroj u každého zastavení), '
                     'trasa po pěšinách z OSM/Overture (ODbL), ilustrační. Vyrobeno nastroje/osobnosti.py.',
            'enabled': True, 'overeno': src.get('overeno'), 'osobnosti': out}
    (ROOT / 'assets/doplnky/osobnosti.json').write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()
