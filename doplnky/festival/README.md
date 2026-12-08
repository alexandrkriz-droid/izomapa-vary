# Doplněk „Filmový festival“

**Co to je:** v době Mezinárodního filmového festivalu Karlovy Vary (KVIFF) se před Velkým sálem hotelu Thermal objeví
červený koberec se zlatými sloupky a lany, dav fanoušků ve dvou řadách za zábranou (občas někdo poskočí),
fotografové s blesky a dvě hvězdy, které po koberci pomalu kráčejí tam a zpět. V noci je koberec nasvícený a nad
Thermalem kmitají dva reflektory. Mimo termín se nic nekreslí. Během festivalu jde vrstvu vypnout v menu Vrstvy →
Filmový festival.

**Proč:** festival je s Vary spojený víc než cokoli jiného; v červenci tak mapa ožije.

**Jak to funguje:** jen JavaScript nad mapou (`onFrame` vrstva `world` – koberec a lidé, `sky` – reflektory), bez
přerenderování dlaždic.

- Data: `assets/doplnky/festival.json` – `rocniky` (termíny: 61. ročník 2.–10. 7. 2027, karlovyvary.cz, ověřeno
  7. 12. 2026), `pravidlo` pro další roky (od prvního pátku v červenci 9 dní), `koberec` (`od`/`do` lat/lon,
  `sirka` v m). Zdroj rešerše: `podklady-soukrome/obsah/festival.json`.
- **Náhled kdykoli:** přidat do adresy `?festival`, např. `http://localhost:8000/?festival#leto@50.22864,12.87571,0.1`.
- Kód: `doplnky/festival/festival.js`, předání dat `overlay_hook.py`, popis `manifest.json`. Po změně: `python overlay.py`.
- Termín dalšího ročníku: přidat řádek do `rocniky` (jinak platí pravidlo).

**Omezení:** poloha koberce je odhad (strana vstupu do Velkého sálu není ve zdrojích ověřená) – čeká na Alexovo
potvrzení. Lidé jsou ilustrační, ne skutečné hvězdy.

**Stav:** hotovo 8. 12. 2026, test v náhledu OK (den, noc, mimo termín se nekreslí). Čeká na Alexovo schválení
a potvrzení místa koberce.
