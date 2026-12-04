// Jolia Boutique: Handy-Menü, fester Live-Knopf, Bild-Großansicht (keine Cookies, kein Tracking)
(function () {
  var body = document.body;

  // Menü
  var knopf = document.querySelector('.menue-knopf');
  var nav = document.getElementById('hauptmenue');
  function menue(auf) {
    body.classList.toggle('menue-offen', auf);
    knopf.setAttribute('aria-expanded', auf ? 'true' : 'false');
    knopf.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü öffnen');
  }
  if (knopf && nav) {
    knopf.addEventListener('click', function () { menue(!body.classList.contains('menue-offen')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) menue(false); });
  }

  // Fester Live-Knopf erscheint, sobald der Startbereich vorbei ist
  var leiste = document.querySelector('.live-leiste');
  var hero = document.querySelector('.hero');
  if (leiste && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { leiste.classList.toggle('sichtbar', !e[0].isIntersecting); }).observe(hero);
  }

  // Live-Countdown: Di, Do, So um 18 Uhr (deutsche Zeit), ca. 2 Stunden live
  var LIVE_TAGE = [2, 4, 0], LIVE_START = 18 * 60, LIVE_DAUER = 120;
  var TAGNAMEN = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var countdown = document.querySelector('.live-countdown');
  var leisteText = document.querySelector('.live-leiste');
  function berlinJetzt() {
    try {
      var t = {};
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date()).forEach(function (p) { t[p.type] = p.value; });
      return { tag: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(t.weekday), min: +t.hour * 60 + +t.minute };
    } catch (e) { var d = new Date(); return { tag: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  function dauer(m) {
    var t = Math.floor(m / 1440), s = Math.floor(m % 1440 / 60), mi = m % 60;
    if (t) return t + (t === 1 ? ' Tag ' : ' Tage ') + s + ' Std.';
    if (s) return s + ' Std. ' + mi + ' Min.';
    return mi + ' Min.';
  }
  function liveStand() {
    var j = berlinJetzt();
    document.querySelectorAll('.zeiten-band [data-tag]').forEach(function (el) {
      el.classList.toggle('heute', +el.getAttribute('data-tag') === j.tag);
    });
    if (!countdown) return;
    var text, live = false;
    if (LIVE_TAGE.indexOf(j.tag) > -1 && j.min >= LIVE_START && j.min < LIVE_START + LIVE_DAUER) {
      live = true; text = '<strong style="color:#fff">Jetzt live auf Whatnot!</strong>&nbsp;Kommt vorbei ›';
    } else {
      for (var i = 0; i < 8; i++) {
        var tag = (j.tag + i) % 7;
        if (LIVE_TAGE.indexOf(tag) < 0 || (i === 0 && j.min >= LIVE_START)) continue;
        var bis = i * 1440 + LIVE_START - j.min;
        var wann = i === 0 ? 'Heute' : i === 1 ? 'Morgen' : TAGNAMEN[tag];
        text = wann + ' um 18 Uhr live&nbsp;·&nbsp;<strong>noch ' + dauer(bis) + '</strong>';
        break;
      }
    }
    countdown.querySelector('.lc-text').innerHTML = text;
    countdown.classList.toggle('ist-live', live);
    countdown.hidden = false;
    if (leisteText) leisteText.lastChild.textContent = live ? 'Jetzt live · Zur Live-Show' : 'Zur Live-Show · Di, Do, So 18 Uhr';
  }
  liveStand();
  setInterval(liveStand, 30000);


  // Schwebender "Schreib mir"-Knopf: öffnet WhatsApp oder Instagram (kein fremder Chat-Dienst, keine Cookies)
  (function () {
    var wa = 'https://wa.me/491627587478?text=' + encodeURIComponent('Hallo Lilija, ich habe eine Frage: ');
    var ig = 'https://ig.me/m/jolia.boutique';
    var box = document.createElement('div');
    box.className = 'chat';
    box.innerHTML =
      '<div class="chat-fenster" id="chat-fenster" role="dialog" aria-label="Schreib mir" hidden>' +
        '<button class="chat-zu" type="button" aria-label="Schließen">×</button>' +
        '<div class="chat-kopf"><img src="img/lilija-ueber.webp" alt="" width="44" height="44"><div><strong>Lilija</strong><span>Jolia Boutique</span></div></div>' +
        '<p class="chat-blase">Hallo, ich bin Lilija 👋<br>Fragen zu einem Teil, zur Größe oder zu Whatnot? Schreib mir einfach!</p>' +
        '<a class="chat-wa" href="' + wa + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>Per WhatsApp schreiben</a>' +
        '<a class="chat-ig" href="' + ig + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>Per Instagram schreiben</a>' +
        '<small>Ich antworte meist am selben Tag.</small>' +
      '</div>' +
      '<button class="chat-knopf" type="button" aria-expanded="false" aria-controls="chat-fenster" aria-label="Schreib mir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="chat-text">Schreib mir</span></button>';
    document.body.appendChild(box);
    document.body.classList.add('hat-chat');
    var fenster = box.querySelector('.chat-fenster'), knopf = box.querySelector('.chat-knopf');
    function setze(auf) {
      fenster.hidden = !auf; knopf.setAttribute('aria-expanded', auf); box.classList.toggle('offen', auf);
      if (auf && window.umami) window.umami.track('Chat geöffnet');
    }
    knopf.addEventListener('click', function () { setze(fenster.hidden); });
    box.querySelector('.chat-zu').addEventListener('click', function () { setze(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setze(false); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) setze(false); });
  })();
  // Besucherstatistik (Umami, ohne Cookies): Klicks auf Whatnot, Instagram, TikTok, WhatsApp und E-Mail zählen
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.umami) return;
    var h = a.getAttribute('href'), ziel = null;
    if (/whatnot\.com/.test(h)) ziel = 'Whatnot'; else if (/instagram\.com|ig\.me/.test(h)) ziel = 'Instagram';
    else if (/tiktok\.com/.test(h)) ziel = 'TikTok'; else if (/youtube[.]com/.test(h)) ziel = 'YouTube'; else if (/twitch[.]tv/.test(h)) ziel = 'Twitch'; else if (/facebook[.]com/.test(h)) ziel = 'Facebook'; else if (/pinterest[.]/.test(h)) ziel = 'Pinterest'; else if (/wa\.me/.test(h)) ziel = 'WhatsApp'; else if (/^mailto:/.test(h)) ziel = 'E-Mail';
    if (ziel) window.umami.track('Klick ' + ziel, { wo: (a.closest('section, header, footer') || {}).id || a.className || 'seite' });
  });

  // Scroll-Animationen:Elemente gleiten beim Hoch- und Runterscrollen von links, rechts, oben oder unten herein
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!ruhig && 'IntersectionObserver' in window) {
    // [Auswahl, Richtung ("wechsel" = abwechselnd links/rechts), Versatz zwischen Geschwistern in ms]
    var regeln = [
      ['.hero .eyebrow', 'oben'], ['.hero h1', 'links'], ['.hero .sub', 'links', 0, 150], ['.hero .lead', 'links', 0, 280],
      ['.hero .ctas', 'unten', 0, 420], ['.live-countdown', 'zoom', 0, 650],['.hero-bild', 'rechts', 0, 200],
      ['.zeiten-band > div', 'oben', 130], ['.erinnerung', 'unten'],
      ['main section .center > .eyebrow, .ueber-grid .eyebrow', 'oben'],
      ['main section h2', 'unten'], ['main section .intro', 'unten', 0, 120],
      ['.schritt', 'unten', 160], ['.galerie-titel', 'links'],
      ['.galerie figure', 'wechsel', 70], ['.fakten > div', 'zoom', 130], ['.hinweis', 'unten'],
      ['.ueber-bild', 'links'], ['.ueber-grid > div:last-child > p', 'rechts', 110], ['.name-karte', 'zoom'],
      ['.zahlen > div', 'oben', 120], ['.stimmen figure', 'wechsel', 90], ['.quelle', 'unten'], ['.bewertungen .btn', 'zoom'],
      ['.versand-karte', 'wechsel'], ['.faq details', 'unten', 60],
      ['.rkarte', 'unten', 110], ['.ratgeber figure.outfit', 'zoom'],
      ['.reel', 'unten', 150], ['.social-karten .karte', 'wechsel', 120], ['.kontakt-karten .karte', 'unten', 90]
    ];
    var alle = [];
    regeln.forEach(function (r) {
      var gruppen = new Map();
      document.querySelectorAll(r[0]).forEach(function (el) {
        if (el.classList.contains('ani')) return;
        var p = el.parentNode, n = gruppen.get(p) || 0;
        gruppen.set(p, n + 1);
        el.classList.add('ani');
        el.setAttribute('data-ani', r[1] === 'wechsel' ? (n % 2 ? 'rechts' : 'links') : r[1]);
        var ms = (r[3] || 0) + Math.min(n, 6) * (r[2] || 0);
        if (ms) el.style.setProperty('--d', ms + 'ms');
        alle.push(el);
      });
    });
    document.documentElement.classList.add('anim');
    // hereinkommen, sobald ein Stück sichtbar ist
    var rein = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('rein'); });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    // ganz aus dem Bild: zurücksetzen, damit es beim nächsten Vorbeiscrollen wieder hereingleitet
    var raus = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) { if (!e.isIntersecting) e.target.classList.remove('rein'); });
    }, { threshold: 0 });
    alle.forEach(function (el) { rein.observe(el); raus.observe(el); });

    // Lesefortschritt oben und sanfte Tiefenwirkung (Parallax) der Fotos
    var balken = document.createElement('div');
    balken.className = 'lesefortschritt';
    body.appendChild(balken);
    var fotos = Array.prototype.slice.call(document.querySelectorAll('.hero-bild img, .ueber-bild img'));
    var geplant = false;
    function scrollBild() {
      geplant = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      balken.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      fotos.forEach(function (img) {
        var r = img.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var mitte = r.top + r.height / 2 - window.innerHeight / 2;
        img.style.setProperty('--py', Math.max(-24, Math.min(24, mitte * -0.08)).toFixed(1) + 'px');
      });
    }
    window.addEventListener('scroll', function () { if (!geplant) { geplant = true; requestAnimationFrame(scrollBild); } }, { passive: true });
    window.addEventListener('resize', scrollBild);
    scrollBild();
  }

  // Bild-Großansicht für die Galerie
  var zoom = document.querySelector('.bildzoom');
  var bilder = Array.prototype.slice.call(document.querySelectorAll('.galerie figure'));
  if (!zoom || !bilder.length) return;
  var zImg = zoom.querySelector('img'), zText = zoom.querySelector('figcaption'), jetzt = 0, vorher = null;
  function zeige(i) {
    jetzt = (i + bilder.length) % bilder.length;
    var b = bilder[jetzt].querySelector('img');
    zImg.src = b.src; zImg.alt = b.alt;
    zText.textContent = bilder[jetzt].querySelector('figcaption').textContent;
  }
  function auf(i) { vorher = document.activeElement; zeige(i); zoom.hidden = false; body.classList.add('zoom-offen'); zoom.querySelector('.zoom-zu').focus(); }
  function zu() { zoom.hidden = true; body.classList.remove('zoom-offen'); if (vorher) vorher.focus(); }
  bilder.forEach(function (f, i) {
    f.tabIndex = 0; f.setAttribute('role', 'button');
    f.setAttribute('aria-label', f.querySelector('figcaption').textContent + ' vergrößern');
    f.addEventListener('click', function () { auf(i); });
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auf(i); } });
  });
  zoom.querySelector('.zoom-zu').addEventListener('click', zu);
  zoom.querySelector('.zurueck').addEventListener('click', function () { zeige(jetzt - 1); });
  zoom.querySelector('.weiter').addEventListener('click', function () { zeige(jetzt + 1); });
  zoom.addEventListener('click', function (e) { if (e.target === zoom) zu(); });
  document.addEventListener('keydown', function (e) {
    if (zoom.hidden) { if (e.key === 'Escape' && body.classList.contains('menue-offen')) menue(false); return; }
    if (e.key === 'Escape') zu();
    if (e.key === 'ArrowLeft') zeige(jetzt - 1);
    if (e.key === 'ArrowRight') zeige(jetzt + 1);
  });
  // Wischen auf dem Handy
  var startX = null;
  zoom.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  zoom.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) zeige(jetzt + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
