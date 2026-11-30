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
