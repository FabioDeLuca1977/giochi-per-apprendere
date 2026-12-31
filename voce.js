// Voce registrata: le registrazioni restano solo su questo dispositivo (IndexedDB),
// non vengono mai caricate online. Usato dai giochi e dalla pagina voce.html.
// Chi non ha registrazioni sente la voce pubblica (assets/voce/): una voce sintetica
// inventata, che non appartiene a nessuna persona.
(() => {
  'use strict';

  // I cibi del mostro: one/many = come si dice in italiano e in inglese
  const FOODS = [
    { id: 'mela',      img: 'assets/apple.png',            it: ['una mela', 'mele'],                            en: ['an apple', 'apples'] },
    { id: 'banana',    img: 'assets/banana.png',           it: ['una banana', 'banane'],                        en: ['a banana', 'bananas'] },
    { id: 'arancia',   img: 'assets/orange.png',           it: ["un'arancia", 'arance'],                        en: ['an orange', 'oranges'] },
    { id: 'fragola',   img: 'assets/strawberry.png',       it: ['una fragola', 'fragole'],                      en: ['a strawberry', 'strawberries'] },
    { id: 'anguria',   img: 'assets/watermelon.png',       it: ["un'anguria", 'angurie'],                       en: ['a watermelon', 'watermelons'] },
    { id: 'ananas',    img: 'assets/pineapple.png',        it: ['un ananas', 'ananas'],                         en: ['a pineapple', 'pineapples'] },
    { id: 'carota',    img: 'assets/mostro/carota.png',    it: ['una carota', 'carote'],                        en: ['a carrot', 'carrots'] },
    { id: 'biscotto',  img: 'assets/mostro/biscotto.png',  it: ['un biscotto', 'biscotti'],                     en: ['a cookie', 'cookies'] },
    { id: 'formaggio', img: 'assets/mostro/formaggio.png', it: ['un pezzo di formaggio', 'pezzi di formaggio'], en: ['a piece of cheese', 'pieces of cheese'] },
    { id: 'pizza',     img: 'assets/mostro/pizza.png',     it: ['una fetta di pizza', 'fette di pizza'],        en: ['a slice of pizza', 'slices of pizza'] },
    { id: 'gelato',    img: 'assets/mostro/gelato.png',    it: ['un gelato', 'gelati'],                         en: ['an ice cream', 'ice creams'] },
    { id: 'panino',    img: 'assets/mostro/panino.png',    it: ['un panino', 'panini'],                         en: ['a sandwich', 'sandwiches'] },
    { id: 'ciambella', img: 'assets/mostro/ciambella.png', it: ['una ciambella', 'ciambelle'],                  en: ['a donut', 'donuts'] },
    { id: 'broccolo',  img: 'assets/mostro/broccolo.png',  it: ['un broccolo', 'broccoli'],                     en: ['a piece of broccoli', 'pieces of broccoli'] },
    { id: 'uovo',      img: 'assets/mostro/uovo.png',      it: ['un uovo', 'uova'],                             en: ['an egg', 'eggs'] },
  ];

  // Gli animali del memory
  const ANIMALS = [
    { id: 'cane',     emoji: '🐶', it: 'Il cane',     en: 'Dog' },
    { id: 'gatto',    emoji: '🐱', it: 'Il gatto',    en: 'Cat' },
    { id: 'leone',    emoji: '🦁', it: 'Il leone',    en: 'Lion' },
    { id: 'elefante', emoji: '🐘', it: "L'elefante",  en: 'Elephant' },
    { id: 'giraffa',  emoji: '🦒', it: 'La giraffa',  en: 'Giraffe' },
    { id: 'scimmia',  emoji: '🐵', it: 'La scimmia',  en: 'Monkey' },
    { id: 'mucca',    emoji: '🐮', it: 'La mucca',    en: 'Cow' },
    { id: 'maiale',   emoji: '🐷', it: 'Il maiale',   en: 'Pig' },
    { id: 'pecora',   emoji: '🐑', it: 'La pecora',   en: 'Sheep' },
    { id: 'cavallo',  emoji: '🐴', it: 'Il cavallo',  en: 'Horse' },
    { id: 'coniglio', emoji: '🐰', it: 'Il coniglio', en: 'Rabbit' },
    { id: 'rana',     emoji: '🐸', it: 'La rana',     en: 'Frog' },
  ];

  // I disegni di "Unisci i puntini"
  const DRAWINGS = [
    { id: 'casa',      it: 'Una casa!',      en: 'A house!' },
    { id: 'cuore',     it: 'Un cuore!',      en: 'A heart!' },
    { id: 'stella',    it: 'Una stella!',    en: 'A star!' },
    { id: 'pesce',     it: 'Un pesce!',      en: 'A fish!' },
    { id: 'barca',     it: 'Una barca!',     en: 'A boat!' },
    { id: 'razzo',     it: 'Un razzo!',      en: 'A rocket!' },
    { id: 'macchina',  it: 'Una macchina!',  en: 'A car!' },
    { id: 'farfalla',  it: 'Una farfalla!',  en: 'A butterfly!' },
    { id: 'dinosauro', it: 'Un dinosauro!',  en: 'A dinosaur!' },
    { id: 'castello',  it: 'Un castello!',   en: 'A castle!' },
  ];

  // Le lettere del trenino: come si chiamano
  const LETTERS = { a: 'la a', b: 'la bi', c: 'la ci', e: 'la e', g: 'la gi', l: 'la elle', m: 'la emme', n: 'la enne', o: 'la o', p: 'la pi', r: 'la erre', s: 'la esse', t: 'la ti', u: 'la u', v: 'la vu', z: 'la zeta' };

  // I colori di "Acchiappa i colori"
  const COLORS = [
    { id: 'rosso',     it: 'Prendi le palline rosse!',     en: 'Catch the red balls!' },
    { id: 'blu',       it: 'Prendi le palline blu!',       en: 'Catch the blue balls!' },
    { id: 'giallo',    it: 'Prendi le palline gialle!',    en: 'Catch the yellow balls!' },
    { id: 'verde',     it: 'Prendi le palline verdi!',     en: 'Catch the green balls!' },
    { id: 'arancione', it: 'Prendi le palline arancioni!', en: 'Catch the orange balls!' },
    { id: 'viola',     it: 'Prendi le palline viola!',     en: 'Catch the purple balls!' },
  ];

  // Le forme di "Le forme al loro posto" (e due figure che gli altri giochi non hanno)
  const SHAPES = [
    { id: 'forma_cerchio',     it: 'Il cerchio!',       en: 'Circle!' },
    { id: 'forma_quadrato',    it: 'Il quadrato!',      en: 'Square!' },
    { id: 'forma_rettangolo',  it: 'Il rettangolo!',    en: 'Rectangle!' },
    { id: 'forma_triangolo',   it: 'Il triangolo!',     en: 'Triangle!' },
    { id: 'forma_semicerchio', it: 'Il mezzo cerchio!', en: 'Half circle!' },
    { id: 'disegno_albero',    it: 'Un albero!',        en: 'A tree!' },
    { id: 'disegno_robot',     it: 'Un robot!',         en: 'A robot!' },
  ];

  const DB = 'franci-voce', STORE = 'clips';
  function open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function tx(mode, fn) {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction(STORE, mode), rq = fn(t.objectStore(STORE));
      t.oncomplete = () => { db.close(); res(rq && rq.result); };
      t.onerror = () => { db.close(); rej(t.error); };
    });
  }

  let ac = null;
  function ctx() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }
  // sui telefoni l'audio si sblocca solo quando il dito si alza: per questo anche 'click'
  for (const ev of ['pointerdown', 'click']) window.addEventListener(ev, ctx, { capture: true });

  const buffers = new Map();   // "it:n3" -> AudioBuffer
  let playing = [];

  function toBuffer(f32, rate) {
    const b = ctx().createBuffer(1, f32.length, rate);
    b.getChannelData(0).set(f32);
    return b;
  }
  const ready = (async () => {
    try {
      const keys = await tx('readonly', s => s.getAllKeys());
      const vals = await tx('readonly', s => s.getAll());
      if (!keys.length || !ctx()) return;
      keys.forEach((k, i) => { try { buffers.set(k, toBuffer(new Float32Array(vals[i].data), vals[i].rate)); } catch (e) {} });
    } catch (e) {}
  })();

  // Voce pubblica: un solo file con tutte le frasi, più l'indice { id: [inizio, lunghezza] }
  const PUB = 'assets/voce/';
  let pack = null, packFailed = false;
  const pubBuffers = new Map();
  const packReady = (async () => {
    try {
      const get = async f => { const r = await fetch(PUB + f); if (!r.ok) throw new Error(f); return r; };
      const [index, bytes] = await Promise.all([get('it.json').then(r => r.json()), get('it.bin').then(r => r.arrayBuffer())]);
      pack = { index, bytes };
    } catch (e) { packFailed = true; }
  })();
  async function pubBuffer(id) {
    if (!pubBuffers.has(id)) {
      const [from, len] = pack.index[id];
      pubBuffers.set(id, await ctx().decodeAudioData(pack.bytes.slice(from, from + len)));
    }
    return pubBuffers.get(id);
  }

  let turn = 0;                  // cambia a ogni frase nuova: quelle vecchie ancora in attesa si annullano
  function stop() {
    turn++;
    for (const s of playing) { try { s.stop(); } catch (e) {} }
    playing = [];
  }
  function start(list) {
    let t = ac.currentTime + 0.03;
    for (const b of list) {
      const src = ac.createBufferSource();
      src.buffer = b; src.connect(ac.destination); src.start(t);
      t += b.duration + 0.04;
      playing.push(src);
    }
  }
  // Riproduce i pezzi uno dopo l'altro: con le registrazioni di questo dispositivo se ci sono tutte,
  // altrimenti con la voce pubblica. Torna false se non può: allora parla la voce del telefono.
  function play(lang, ids) {
    if (!ids.length || !ctx()) return false;
    const own = ids.map(id => buffers.get(lang + ':' + id)), mine = own.every(Boolean);
    if (!mine && (lang !== 'it' || packFailed || (pack && ids.some(id => !pack.index[id])))) return false;
    if (ac.state !== 'running' && navigator.userActivation && !navigator.userActivation.hasBeenActive) return false;
    stop();
    if (mine && ac.state === 'running') { start(own); return true; }
    const my = turn, asked = Date.now();
    (async () => {
      if (ac.state !== 'running') await ac.resume();
      if (!mine) await packReady;
      if (!mine && (!pack || ids.some(id => !pack.index[id]))) return;
      const list = mine ? own : await Promise.all(ids.map(pubBuffer));
      if (my === turn && Date.now() - asked < 3000) start(list);     // troppo tardi: la frase non serve più
    })().catch(() => {});
    return true;
  }

  // Toglie il silenzio prima e dopo e porta il volume a un livello uniforme
  function clean(f32, rate) {
    let peak = 0;
    for (let i = 0; i < f32.length; i++) peak = Math.max(peak, Math.abs(f32[i]));
    if (peak < 0.01) return null;                      // non si è sentito niente
    const thr = Math.max(0.012, peak * 0.07), pad = Math.floor(rate * 0.06);
    let a = 0, b = f32.length - 1;
    while (a < b && Math.abs(f32[a]) < thr) a++;
    while (b > a && Math.abs(f32[b]) < thr) b--;
    a = Math.max(0, a - pad); b = Math.min(f32.length - 1, b + pad);
    const out = f32.slice(a, b + 1), gain = 0.9 / peak, fade = Math.min(out.length >> 1, Math.floor(rate * 0.01));
    for (let i = 0; i < out.length; i++) out[i] *= gain;
    for (let i = 0; i < fade; i++) { out[i] *= i / fade; out[out.length - 1 - i] *= i / fade; }
    return out;
  }

  async function save(lang, id, f32, rate) {
    const out = clean(f32, rate);
    if (!out) return false;
    await tx('readwrite', s => s.put({ data: out.buffer, rate }, lang + ':' + id));
    buffers.set(lang + ':' + id, toBuffer(out, rate));
    return true;
  }
  async function remove(lang, id) {
    await tx('readwrite', s => s.delete(lang + ':' + id));
    buffers.delete(lang + ':' + id);
  }

  window.Voce = { FOODS, ANIMALS, DRAWINGS, LETTERS, COLORS, SHAPES, ready, play, stop, save, remove, ctx, has: (lang, id) => buffers.has(lang + ':' + id) };
})();
