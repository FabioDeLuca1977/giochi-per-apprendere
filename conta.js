// Statistica anonima di utilizzo (GoatCounter): conta le pagine aperte e le partite avviate.
// Nessun cookie, nessun dato personale. Attiva solo sul sito vero, non nelle prove in locale.
(function () {
  if (!/(^|\.)balloonszone\.it$/.test(location.hostname)) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://balloonszone.goatcounter.com/count';
  document.head.appendChild(s);

  // una sola "partita avviata" per ogni apertura del gioco
  const game = (location.pathname.split('/').pop() || '').replace('.html', '');
  let counted = false;
  document.addEventListener('click', e => {
    if (counted || !game || game === 'index') return;
    if (!e.target.closest || !e.target.closest('#btnStart, .mode')) return;
    counted = true;
    const send = n => {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'partita-' + game, title: 'Partita avviata: ' + game, event: true });
      } else if (n > 0) setTimeout(() => send(n - 1), 500);
    };
    send(10);
  }, true);
})();
