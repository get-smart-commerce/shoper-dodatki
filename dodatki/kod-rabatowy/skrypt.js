(function () {
  function start() {
    var d = new Date(), dzis = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    document.querySelectorAll('[data-scd-kod]').forEach(function (el) {
      var koniec = (el.dataset.do || '').trim(), przycisk = el.querySelector('button'), napis = przycisk.querySelector('span'), zegar;
      el.hidden = /^\d{4}-\d{2}-\d{2}$/.test(koniec) && dzis > koniec;
      przycisk.onclick = function () {
        Promise.resolve().then(function () { return navigator.clipboard.writeText(przycisk.dataset.kod); }).then(function () {
          napis.textContent = 'Skopiowano';
          clearTimeout(zegar);
          zegar = setTimeout(function () { napis.textContent = przycisk.dataset.kod; }, 2000);
        }, function () { getSelection().selectAllChildren(napis); });
      };
    });
  }

  start();
  document.addEventListener('turbo:load', start);
})();
