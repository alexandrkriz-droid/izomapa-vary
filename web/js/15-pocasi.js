  // ---------- počasí: dlaždice s teplotou v hlavičce a okno s výstrahami ČHMÚ a předpovědí (podle liberecké mapy) ----------
  // předpověď = WX z js/00-zaklad.js (Open-Meteo, 16 dní), výstrahy = /api/vystrahy (functions/api/vystrahy.js, ORP Karlovy Vary)
  if ({{POCASI}}) {
    const WMO = (c, den = 1) => c === 0 ? [den ? '☀️' : '🌙', 'jasno'] : c <= 2 ? [den ? '🌤️' : '☁️', 'polojasno'] : c === 3 ? ['☁️', 'zataženo']
      : c === 45 || c === 48 ? ['☁️', 'mlha'] : c <= 57 ? ['🌦️', 'mrholení'] : c <= 67 ? ['🌧️', 'déšť'] : c <= 77 ? ['🌨️', 'sněžení']
      : c <= 82 ? ['🌦️', 'přeháňky'] : c <= 86 ? ['🌨️', 'sněhové přeháňky'] : ['⛈️', 'bouřka'];
    const num = (v) => String(Math.round(v * 10) / 10).replace('.', ',').replace('-', '−');
    const deg = (v) => `${Math.round(v)}°`.replace('-', '−');
    const DNY = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const kdy = (od, d) => {
      const f = (s) => { const t = new Date(s); return `${t.getDate()}. ${t.getMonth() + 1}. ${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`; };
      return od ? f(od) + (d ? ' – ' + f(d) : ', do odvolání') : '';
    };
    const VY = { j: null };
    let celaPredpoved = false;
    const skryte = () => { try { return JSON.parse(localStorage.getItem('izo-wx-skryte') || '[]'); } catch { return []; } };

    function dlazdice(j) {
      const c = j.current, [ico, txt] = WMO(c.weather_code, c.is_day);
      $('wxIco').textContent = ico; $('wxT').textContent = `${Math.round(c.temperature_2m)} °C`.replace('-', '−');
      const n = VY.j?.vystrahy?.length || 0;
      $('wxTile').title = `${txt}, ${Math.round(c.temperature_2m)} °C${n ? `, ${n === 1 ? 'výstraha ČHMÚ' : 'výstrahy ČHMÚ'}` : ''}. Počasí a předpověď`;
      $('wxTile').classList.toggle('vystraha', !!n);
      $('wxTile').hidden = false;
      if (!$('wxPop').hidden) okno(j);
    }

    function okno(j) {
      const B = $('wxBody'), c = j.current, h = j.hourly, d0 = j.daily, [ico, txt] = WMO(c.weather_code, c.is_day);
      B.replaceChildren();
      // výstrahy ČHMÚ nahoře v barvě stupně; „Skrýt“ sbalí výstrahu na nadpis a prohlížeč si to pamatuje
      for (const v of VY.j?.vystrahy || []) {
        const key = v.jev + '|' + v.od, a = el('div', 'wx-alert ' + v.barva), hl = el('button', 'wa-head'), x = el('span', 'wa-x');
        hl.type = 'button'; hl.append(el('b', null, v.vyhled ? 'Předběžné varování ČHMÚ' : 'Výstraha: ' + v.jev), x);
        const set = (skryt) => { a.classList.toggle('sbaleno', skryt); x.textContent = skryt ? 'Zobrazit ▾' : 'Skrýt ▴'; hl.setAttribute('aria-expanded', String(!skryt)); };
        set(skryte().includes(key));
        hl.addEventListener('click', () => {
          const s = skryte().filter((k) => k !== key), skryt = !a.classList.contains('sbaleno');
          if (skryt) s.push(key);
          try { localStorage.setItem('izo-wx-skryte', JSON.stringify(s.slice(-20))); } catch {}
          set(skryt);
        });
        a.append(hl, el('small', null, kdy(v.od, v.do)), el('span', null, (v.popis || '').split(/\n\s*\n/)[0]));
        B.append(a);
      }
      // teď
      const t0 = c.time.slice(0, 13), nowI = h.time.findIndex((t) => t >= t0), pp = nowI >= 0 ? h.precipitation_probability?.[nowI] : null;
      const now = el('div', 'wx-now'), info = el('div');
      info.append(el('b', null, txt), el('small', null, `vítr ${num(c.wind_speed_10m)} m/s${pp != null ? ` · srážky ${pp} %` : ''}`),
        el('small', null, `dnes ${deg(d0.temperature_2m_min[0])} až ${deg(d0.temperature_2m_max[0])}`));
      now.append(el('span', 'ico', ico), el('span', 't', `${Math.round(c.temperature_2m)} °C`.replace('-', '−')), info);
      B.append(now);
      // příštích 15 hodin po třech
      const H = el('div', 'wx-h');
      let i0 = Math.max(0, nowI) + 1; while (i0 < h.time.length && +h.time[i0].slice(11, 13) % 3) i0++;   // nejbližší celá trojhodina
      for (let k = 0; k < 6; k++) {
        const i = i0 + k * 3; if (i >= h.time.length) break;
        const b = el('div');
        b.append(el('span', null, h.time[i].slice(11, 16)), el('span', 'ico', WMO(h.weather_code[i], h.is_day?.[i] ?? 1)[0]), el('b', null, deg(h.temperature_2m[i])),
          el('span', 'p', h.precipitation_probability?.[i] ? h.precipitation_probability[i] + ' %' : ' '));
        H.append(b);
      }
      B.append(H);
      // dny
      const T = el('table', 'wx-d'), hd = el('tr');
      hd.append(el('th', null, 'Den'), el('th'), el('th', 'r', 'Noc / den'), el('th', 'r p', 'Srážky'));
      T.append(hd);
      const kolik = celaPredpoved ? d0.time.length : Math.min(5, d0.time.length);
      for (let i = 0; i < kolik; i++) {
        const dt = new Date(d0.time[i] + 'T12:00:00'), r = el('tr'), mm = d0.precipitation_sum[i];
        r.append(el('td', null, i === 0 ? 'Dnes' : `${DNY[dt.getDay()]} ${dt.getDate()}. ${dt.getMonth() + 1}.`), el('td', 'ico', WMO(d0.weather_code[i])[0]),
          el('td', 'r', `${deg(d0.temperature_2m_min[i])} / ${deg(d0.temperature_2m_max[i])}`), el('td', 'r p', mm >= 0.1 ? num(mm) + ' mm' : ''));
        T.append(r);
      }
      B.append(T);
      if (d0.time.length > 5) {
        const dalsi = el('button', 'px-btn wx-vice', celaPredpoved ? 'Jen 5 dní' : `Dalších ${d0.time.length - 5} dní`);
        dalsi.type = 'button';
        dalsi.addEventListener('click', () => { celaPredpoved = !celaPredpoved; okno(j); });
        B.append(dalsi);
      }
    }

    const otevrit = () => {
      if (!WX.j) return;
      closeCard();
      okno(WX.j); $('wxPop').hidden = false; $('wxTile').setAttribute('aria-expanded', 'true');
      udalost('pocasi');
    };
    const zavrit = () => { $('wxPop').hidden = true; $('wxTile').setAttribute('aria-expanded', 'false'); };
    $('wxTile').addEventListener('click', () => ($('wxPop').hidden ? otevrit() : zavrit()));
    $('wxClose').addEventListener('click', zavrit);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('wxPop').hidden) zavrit(); });
    new MutationObserver(() => { if (!$('card').hidden) zavrit(); }).observe($('card'), { attributes: true, attributeFilter: ['hidden'] });   // karta budovy okno počasí zavře
    const nactiVystrahy = () => fetch('/api/vystrahy').then((r) => r.json()).then((j) => { VY.j = j; if (WX.j) dlazdice(WX.j); }).catch(() => {});
    nactiVystrahy(); setInterval(nactiVystrahy, 20 * 60e3);
    WX.onLoad.push(dlazdice);
    if (WX.j) dlazdice(WX.j);
  }
