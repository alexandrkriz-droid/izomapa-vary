  // Počítadlo akcí (Vary, 13. 12. 2026): server sčítá jen název akce a den, bez cookies, IP a identifikátorů.
  // Každá akce se pošle nejvýš jednou za otevření stránky, takže čísla znamenají „kolik návštěv to udělalo“.
  // Autor mapy se vyřadí tím, že jednou otevře /admin (uloží localStorage izoNepocitat = 1); jinak ?nepocitat v adrese.
  const udalost = (() => {
    const poslane = new Set();
    let vypnuto = location.protocol === 'file:' || /[?&]nepocitat\b/.test(location.search);
    try { if (localStorage.getItem('izoNepocitat') === '1') vypnuto = true; } catch {}
    return (jmeno) => {
      jmeno = String(jmeno || '').toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 40);
      if (vypnuto || jmeno.length < 2 || poslane.has(jmeno)) return;
      poslane.add(jmeno);
      try {
        const telo = JSON.stringify({ u: jmeno });
        if (!(navigator.sendBeacon && navigator.sendBeacon('/api/u', new Blob([telo], { type: 'application/json' }))))
          fetch('/api/u', { method: 'POST', body: telo, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
      } catch {}
    };
  })();
  udalost('otevreni');
