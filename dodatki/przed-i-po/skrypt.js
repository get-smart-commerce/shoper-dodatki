(function () {
  function start() {
    document.querySelectorAll('[data-scd-pp] input').forEach(function (suwak) {
      suwak.oninput = function () { suwak.parentNode.style.setProperty('--x', suwak.value + '%'); };
      suwak.oninput();
    });
  }

  start();
  document.addEventListener('turbo:load', start);
})();
