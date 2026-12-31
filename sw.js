// Fa funzionare il gioco anche senza rete, dopo la prima apertura.
const CACHE = 'giochi-franci-v33';
const FILES = ["./", "index.html", "frutta.html", "mostro.html", "biglie.html", "assets/home/biglie.jpg", "assets/biglie/biglia_blu.png", "assets/biglie/biglia_rossa.png", "assets/biglie/biglia_verde.png", "assets/biglie/bandierina.png", "assets/biglie/asse.png", "assets/biglie/coppa.png", "memory.html", "assets/home/memory.jpg", "assets/memory/cane.png", "assets/memory/gatto.png", "assets/memory/leone.png", "assets/memory/elefante.png", "assets/memory/giraffa.png", "assets/memory/scimmia.png", "assets/memory/mucca.png", "assets/memory/maiale.png", "assets/memory/pecora.png", "assets/memory/cavallo.png", "assets/memory/coniglio.png", "assets/memory/rana.png", "puntini.html", "assets/home/puntini.jpg", "assets/puntini/casa.png", "assets/puntini/cuore.png", "assets/puntini/stella.png", "assets/puntini/pesce.png", "assets/puntini/barca.png", "assets/puntini/razzo.png", "assets/puntini/macchina.png", "assets/puntini/farfalla.png", "assets/puntini/dinosauro.png", "assets/puntini/castello.png", "treno.html", "assets/home/treno.jpg", "assets/treno/locomotiva.png", "assets/treno/vagone.png", "colori.html", "assets/home/colori.jpg", "assets/colori/cestino.png", "labirinto.html", "assets/home/labirinto.jpg", "assets/labirinto/topolino.png", "forme.html", "assets/home/forme.jpg", "musica.html", "assets/home/musica.jpg", "assets/home/logo.png", "assets/sala/z-gonfiabile.jpg", "assets/sala/z-elefante.jpg", "assets/sala/z-giraffa.jpg", "assets/sala/z-palline.jpg", "assets/sala/z-macchinine.jpg", "assets/sala/z-tappeto.jpg", "assets/sala/z-struttura.jpg", "assets/sala/z-sala.jpg", "voce.html", "voce.js", "assets/voce/it.json", "assets/voce/it.bin", "conta.js", "manifest.webmanifest", "assets/apple.png", "assets/apple_a.png", "assets/apple_b.png", "assets/background.jpg", "assets/banana.png", "assets/banana_a.png", "assets/banana_b.png", "assets/bomb.png", "assets/explosion.png", "assets/heart.png", "assets/icon-192.png", "assets/icon-512.png", "assets/icon-apple.png", "assets/icon-maskable.png", "assets/kiwi.png", "assets/kiwi_a.png", "assets/kiwi_b.png", "assets/mascotte.png", "assets/orange.png", "assets/orange_a.png", "assets/orange_b.png", "assets/pause.png", "assets/peach.png", "assets/peach_a.png", "assets/peach_b.png", "assets/pineapple.png", "assets/pineapple_a.png", "assets/pineapple_b.png", "assets/splash_green.png", "assets/splash_orange.png", "assets/splash_red.png", "assets/splash_yellow.png", "assets/star.png", "assets/strawberry.png", "assets/strawberry_a.png", "assets/strawberry_b.png", "assets/watermelon.png", "assets/watermelon_a.png", "assets/watermelon_b.png", "assets/home/mostro.jpg", "assets/home/sfondo.jpg", "assets/mostro/biscotto.png", "assets/mostro/broccolo.png", "assets/mostro/calzino.png", "assets/mostro/carota.png", "assets/mostro/ciambella.png", "assets/mostro/cucina.jpg", "assets/mostro/formaggio.png", "assets/mostro/gelato.png", "assets/mostro/mostro_bleah.png", "assets/mostro/mostro_bocca.png", "assets/mostro/mostro_felice.png", "assets/mostro/mostro_mastica.png", "assets/mostro/mostro_sorriso.png", "assets/mostro/panino.png", "assets/mostro/pizza.png", "assets/mostro/uovo.png", "assets/home/frutta.jpg", "assets/sala/p-gonfiabile.jpg", "assets/sala/p-palline.jpg", "assets/sala/p-macchinine.jpg", "assets/font/fredoka.woff2", "assets/font/nunito.woff2"];

// All'installazione scarica subito tutti i file, così basta una sola apertura con la rete
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // la voce è un file grande che cambia solo con una nuova versione: non la riscarica a ogni gioco
  if (req.url.includes('/assets/voce/')) {
    event.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || Response.error()))
  );
});
