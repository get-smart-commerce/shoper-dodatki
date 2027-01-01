(function () {
  var suma = null, podpiety = false;

  function kwota(liczba) {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(liczba);
  }
  function pokaz() {
    if (suma === null) return;
    document.querySelectorAll('[data-scd-dostawa]').forEach(function (el) {
      var prog = Number(el.dataset.prog);
      if (!(prog > 0)) return;
      var brakuje = Math.max(0, Math.round((prog - suma) * 100) / 100);
      var tekst = brakuje === 0 ? el.dataset.gotowe : suma > 0 ? el.dataset.brakuje : el.dataset.pusty;
      tekst = tekst.replace('{kwota}', kwota(brakuje)).replace('{prog}', kwota(prog));
      var napis = el.querySelector('p');
      if (napis.textContent !== tekst) napis.textContent = tekst;
      el.querySelector('i').style.width = Math.min(100, suma / prog * 100) + '%';
      el.hidden = false;
    });
  }
  function ustaw(cena) {
    suma = Number(cena && cena.grossValue) || 0;
    pokaz();
  }
  function start() {
    pokaz();
    if (podpiety || typeof window.useStorefront !== 'function') return;
    podpiety = true;
    window.useStorefront(async function (storefront) {
      var obserwowany = false;
      async function podepnij() {
        if (obserwowany) return;
        var koszyk = await storefront.getApi('basketProductsApi');
        if (!koszyk || obserwowany) return;
        obserwowany = true;
        ustaw(koszyk.getDiscountedSum());
        koszyk.selectDiscountedSum$().subscribe(ustaw);
      }
      storefront.eventBus.on('basket.initialized', podepnij);
      await podepnij();
      if (obserwowany) return;
      await storefront.getApiSync('FeatureSystemApi').registerDynamic('basket', true);
      await podepnij();
    });
  }

  start();
  document.addEventListener('turbo:load', start);
})();
