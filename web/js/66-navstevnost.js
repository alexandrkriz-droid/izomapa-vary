  // Sekce Návštěvnost v menu (13. 12. 2026): jen v prohlížeči, kde autor otevřel /admin (localStorage izoNepocitat = 1).
  // Čísla bere z /api/admin/udalosti, které chrání heslo administrace; bez přihlášení ukáže odkaz na přihlášení.
  (() => {
    let autor = false;
    try { autor = localStorage.getItem('izoNepocitat') === '1'; } catch {}
    const box = $('navstevnost');
    if (!autor || !box || location.protocol === 'file:') return;
    box.hidden = false;
    const POPIS = { otevreni: 'Otevření mapy', karta_budovy: 'Klik na budovu', misto: 'Místo z příběhů', hledani: 'Hledání', sdileni: 'Sdílení pohledu',
      plocha: 'Přidat na plochu', napoveda: 'Nápověda', hlaseni: 'Nahlášená nepřesnost', letadlo: 'Sledování letadla', pramen: 'Karta pramene',
      ohre_karta: 'Ohře – karta stanice', ohre_simulace: 'Ohře – simulace povodně', kamzik_vse: 'Kamzík – dohrané vše',
      uzavirky: 'Uzavírky – zapnutá vrstva', uzavirka_karta: 'Uzavírky – karta', pocasi: 'Počasí – předpověď', odstavky: 'Odstávky – zapnutá vrstva', odstavka_karta: 'Odstávky – karta' };
    const popis = (u) => POPIS[u] || (u.startsWith('kamzik_start_') ? `Kamzík – start ${u.slice(-1)}. úrovně` : u.startsWith('kamzik_hotovo_') ? `Kamzík – dohraná ${u.slice(-1)}. úroveň`
      : u.startsWith('trasa_') ? `Trasa: ${jmeno('trasy', 'trasy', u.slice(6), 'nazev')}` : u.startsWith('osobnost_') ? `Po stopách: ${jmeno('osobnosti', 'osobnosti', u.slice(9), 'jmeno')}` : u);
    function jmeno(doplnek, klic, id, pole) {   // id trasy / osobnosti → název z dat doplňku (data jsou buď pole, nebo {klic: pole})
      const d = OV.doplnky?.[doplnek]?.data, L = Array.isArray(d) ? d : d?.[klic];
      return (Array.isArray(L) && L.find((x) => x.id === id)?.[pole]) || id;
    }
    const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
    let nacteno = 0;
    async function nacti() {
      const cil = $('nvObsah');
      let r;
      try { r = await fetch('/api/admin/udalosti?dni=30', { credentials: 'same-origin' }); } catch { cil.textContent = 'Statistiky teď nejdou načíst.'; return; }
      if (r.status === 401) {
        cil.replaceChildren('Pro zobrazení se přihlas do ', Object.assign(el('a', 'administrace ↗'), { href: '/admin', target: '_blank', rel: 'noopener' }), ', pak sekci zavři a otevři znovu.');
        return;
      }
      if (!r.ok) { cil.textContent = 'Statistiky teď nejdou načíst.'; return; }
      const { rows } = await r.json();
      nacteno = Date.now();
      const den = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
      const soucet = (u, od) => rows.filter((x) => x.udalost === u && x.den >= od).reduce((s, x) => s + x.pocet, 0);
      const souhrn = el('div', null, 'nv-souhrn');
      for (const [t, od] of [['dnes', den(0)], ['7 dní', den(6)], ['30 dní', den(29)]]) { const d = el('div'); d.append(el('b', soucet('otevreni', od)), t); souhrn.append(d); }
      const celk = {};
      for (const x of rows) if (x.udalost !== 'otevreni') celk[x.udalost] = (celk[x.udalost] || 0) + x.pocet;
      const tab = el('table');
      for (const [u, n] of Object.entries(celk).sort((a, b) => b[1] - a[1]).slice(0, 15)) {
        const tr = el('tr'); tr.append(el('td', popis(u)), el('td', n, 'n')); tab.append(tr);
      }
      cil.replaceChildren(el('div', 'Otevření mapy', 'nv-nadpis'), souhrn,
        ...(Object.keys(celk).length ? [el('div', 'Co lidé dělali (30 dní, počet návštěv)'), tab] : [el('div', 'Zatím žádné další akce.')]));
      cil.append(await cloudflare());
    }
    // Cloudflare Web Analytics (30 dní): návštěvy, odkud lidé přišli, zařízení, země
    async function cloudflare() {
      const box = el('div'); box.style.marginTop = '10px';
      let d; try { d = await (await fetch('/api/admin/cf', { credentials: 'same-origin' })).json(); } catch { d = null; }
      if (!d?.ok) { box.textContent = d?.err === 'bez klice' ? 'Data z Cloudflare: zatím chybí klíč.' : 'Data z Cloudflare teď nejdou načíst.'; return box; }
      const sum = (L, k) => L.reduce((s, x) => s + x[k], 0);
      const zar = { desktop: 'počítač', mobile: 'mobil', tablet: 'tablet' };
      box.append(el('div', `Cloudflare za 30 dní: ${sum(d.dny, 'visits')} návštěv, ${sum(d.dny, 'views')} zobrazení`));
      for (const [nadpis, L, jm] of [['Odkud přišli', d.odkud, (k) => k || 'přímo / záložka'], ['Zařízení', d.zarizeni, (k) => zar[k] || k], ['Země', d.zeme, (k) => k]]) {
        if (!L.length) continue;
        const tb = el('table');
        for (const x of L) { const tr = el('tr'); tr.append(el('td', jm(x.k)), el('td', x.visits, 'n')); tb.append(tr); }
        box.append(el('div', nadpis), tb);
      }
      return box;
    }
    box.addEventListener('toggle', () => { if (box.open && Date.now() - nacteno > 60e3) nacti(); });
  })();
