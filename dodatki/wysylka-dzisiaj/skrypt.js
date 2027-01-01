(function () {
  var DNI = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę'];
  var DOBA = 86400000, zegar;

  function wPolsce() {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Warsaw', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = Number(x.value); });
    return { dzien: Date.UTC(p.year, p.month - 1, p.day), minuty: p.hour * 60 + p.minute };
  }
  function wielkanoc(r) {
    var a = r % 19, b = Math.floor(r / 100), c = r % 100, d = Math.floor(b / 4), e = b % 4;
    var g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return Date.UTC(r, Math.floor(n / 31) - 1, n % 31 + 1);
  }
  function wolny(dzien, el) {
    var d = new Date(dzien), data = d.toISOString().slice(0, 10), tydzien = d.getUTCDay(), w = wielkanoc(d.getUTCFullYear());
    if (tydzien === 0 || (tydzien === 6 && el.dataset.sobota !== '1')) return true;
    if (['01-01', '01-06', '05-01', '05-03', '08-15', '11-01', '11-11', '12-24', '12-25', '12-26'].indexOf(data.slice(5)) > -1) return true;
    if (dzien === w + DOBA || dzien === w + 60 * DOBA) return true;
    return (el.dataset.wolne || '').indexOf(data) > -1;
  }
  function pokaz(el) {
    var g = /^(\d{1,2})[:.](\d{2})$/.exec((el.dataset.godzina || '').trim());
    if (!g) return;
    var teraz = wPolsce(), zostalo = g[1] * 60 + Number(g[2]) - teraz.minuty, tekst;
    if (!wolny(teraz.dzien, el) && zostalo > 0) {
      var godz = Math.floor(zostalo / 60), min = zostalo % 60;
      tekst = 'Zamów w ciągu ' + [godz ? godz + ' godz.' : '', min ? min + ' min' : ''].filter(Boolean).join(' ') + ', wyślemy dziś';
    } else {
      var dzien = teraz.dzien + DOBA, ile = 1;
      while (wolny(dzien, el) && ile < 60) { dzien += DOBA; ile++; }
      if (ile >= 60) { el.hidden = true; return; }
      var d = new Date(dzien);
      tekst = 'Zamów teraz, wyślemy ' + (ile === 1 ? 'jutro' : ile < 7 ? DNI[d.getUTCDay()] : d.getUTCDate() + '.' + String(d.getUTCMonth() + 1).padStart(2, '0'));
    }
    el.querySelector('span').textContent = tekst;
    el.hidden = false;
  }
  function start() {
    var lista = document.querySelectorAll('[data-scd-wysylka]');
    lista.forEach(pokaz);
    clearInterval(zegar);
    if (lista.length) zegar = setInterval(function () { document.querySelectorAll('[data-scd-wysylka]').forEach(pokaz); }, 15000);
  }

  start();
  document.addEventListener('turbo:load', start);
})();
