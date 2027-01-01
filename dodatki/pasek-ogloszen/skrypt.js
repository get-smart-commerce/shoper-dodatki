(function () {
  var gotowe = new WeakSet(), KLUCZ = 'scd-ogloszenia';

  function pamiec(wartosc) {
    try {
      if (wartosc === undefined) return sessionStorage.getItem(KLUCZ);
      sessionStorage.setItem(KLUCZ, wartosc);
    } catch (e) {}
    return null;
  }
  function start() {
    document.querySelectorAll('[data-scd-ogl]').forEach(function (el) {
      if (gotowe.has(el)) return;
      gotowe.add(el);
      var teksty = Array.from(el.querySelectorAll('p')), tresc = teksty.map(function (p) { return p.textContent; }).join('|');
      if (!teksty.length || pamiec() === tresc) { el.hidden = true; return; }
      var nr = 0, pauza = el.querySelector('[data-pauza]'), stoi = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function pokaz() { teksty.forEach(function (p, i) { p.hidden = i !== nr; }); }
      pokaz();
      el.querySelector('[data-zamknij]').onclick = function () { pamiec(tresc); el.hidden = true; };
      if (teksty.length < 2) return;
      pauza.hidden = false;
      function stan() {
        pauza.setAttribute('aria-pressed', String(stoi));
        pauza.setAttribute('aria-label', stoi ? 'Wznów zmianę ogłoszeń' : 'Zatrzymaj zmianę ogłoszeń');
      }
      stan();
      pauza.onclick = function () { stoi = !stoi; stan(); };
      var zegar = setInterval(function () {
        if (!el.isConnected) { clearInterval(zegar); gotowe.delete(el); return; }
        if (stoi || el.matches(':hover')) return;
        nr = (nr + 1) % teksty.length;
        pokaz();
      }, 5000);
    });
  }

  start();
  document.addEventListener('turbo:load', start);
})();
