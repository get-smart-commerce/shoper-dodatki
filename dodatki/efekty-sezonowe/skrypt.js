(function () {
  var KOLORY = {
    snieg: ['#ffffff', '#dcecf8', '#b9d7ec'],
    serca: ['#e0245e', '#f2668b', '#b3123f'],
    liscie: ['#c8641b', '#e0a021', '#8c3b12'],
    konfetti: ['#fab80a', '#1f8a4c', '#1f5fbf', '#e0245e']
  };
  var trwa = false, bylo = false;

  function dzien(tekst) {
    var m = /^(\d{1,2})\.(\d{1,2})$/.exec((tekst || '').trim());
    return m ? m[2] * 100 + Number(m[1]) : null;
  }
  function wTerminie(el) {
    var od = dzien(el.dataset.od), koniec = dzien(el.dataset.do), d = new Date(), dzis = (d.getMonth() + 1) * 100 + d.getDate();
    if (od === null || koniec === null) return true;
    return od <= koniec ? dzis >= od && dzis <= koniec : dzis >= od || dzis <= koniec;
  }
  function rysuj(c, k, p) {
    c.save();
    c.translate(p.x * innerWidth + Math.sin(p.faza + p.y / 60) * 14, p.y);
    c.rotate(p.obrot);
    c.fillStyle = p.kolor;
    c.beginPath();
    if (k === 'snieg') {
      c.shadowColor = 'rgba(40,80,120,.45)';
      c.shadowBlur = 2;
      c.arc(0, 0, p.r * 0.55, 0, 7);
    } else if (k === 'serca') {
      c.moveTo(0, p.r);
      c.bezierCurveTo(-p.r * 2, -p.r * 0.4, -p.r * 0.8, -p.r * 1.5, 0, -p.r * 0.5);
      c.bezierCurveTo(p.r * 0.8, -p.r * 1.5, p.r * 2, -p.r * 0.4, 0, p.r);
    } else if (k === 'liscie') {
      c.moveTo(0, -p.r * 1.3);
      c.quadraticCurveTo(p.r * 1.2, 0, 0, p.r * 1.3);
      c.quadraticCurveTo(-p.r * 1.2, 0, 0, -p.r * 1.3);
    } else {
      c.rect(-p.r * 0.5, -p.r * 0.9, p.r, p.r * 1.8);
    }
    c.fill();
    c.restore();
  }
  function start() {
    var el = document.querySelector('[data-scd-efekt]');
    if (!el || trwa || bylo || !wTerminie(el) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var rodzaj = KOLORY[el.dataset.rodzaj] ? el.dataset.rodzaj : 'snieg';
    var ile = Math.min(120, Math.max(5, Number(el.dataset.ile) || 40)), czas = Math.min(120, Math.max(3, Number(el.dataset.czas) || 15)) * 1000;
    var plotno = document.createElement('canvas'), c = plotno.getContext('2d'), skala = Math.min(2, window.devicePixelRatio || 1), platki = [], minelo = 0, ostatnio = null;
    trwa = true;
    plotno.setAttribute('aria-hidden', 'true');
    plotno.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:800';
    document.documentElement.appendChild(plotno);
    function rozmiar() { plotno.width = innerWidth * skala; plotno.height = innerHeight * skala; }
    rozmiar();
    addEventListener('resize', rozmiar);
    for (var i = 0; i < ile; i++) {
      platki.push({ x: Math.random(), y: -20 - Math.random() * innerHeight, r: 5 + Math.random() * 6, v: 40 + Math.random() * 60, faza: Math.random() * 6, obrot: Math.random() * 6, kolor: KOLORY[rodzaj][i % KOLORY[rodzaj].length] });
    }
    requestAnimationFrame(function klatka(t) {
      var dt = ostatnio === null ? 0 : Math.min(50, t - ostatnio);
      ostatnio = t;
      minelo += dt;
      c.setTransform(skala, 0, 0, skala, 0, 0);
      c.clearRect(0, 0, innerWidth, innerHeight);
      var widac = false;
      platki.forEach(function (p) {
        p.y += p.v * dt / 1000;
        if (rodzaj !== 'snieg' && rodzaj !== 'serca') p.obrot += dt / 700;
        if (rodzaj === 'serca') p.obrot = Math.sin(p.faza + minelo / 800) * 0.3;
        if (p.y > innerHeight + 20 && minelo < czas) { p.y = -20; p.x = Math.random(); }
        if (p.y < innerHeight + 20 && (p.y > -20 || minelo < czas)) { widac = true; rysuj(c, rodzaj, p); }
      });
      if (widac) return requestAnimationFrame(klatka);
      removeEventListener('resize', rozmiar);
      plotno.remove();
      trwa = false;
      bylo = true;
    });
  }

  start();
  document.addEventListener('turbo:load', start);
})();
