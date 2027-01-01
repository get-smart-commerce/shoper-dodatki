function renderuj(twig, ustawienia) {
  const wartosc = (sciezka) => sciezka.split('.').reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), ustawienia);
  const bezpiecznie = (v) => String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, (z) => `&#${z.charCodeAt(0)};`);
  let html = twig, poprzedni;
  do {
    poprzedni = html;
    html = html.replace(/\{% if ([^%]+?) %\}((?:(?!\{% if)[\s\S])*?)\{% endif %\}/g, (_, warunek, tresc) =>
      warunek.split(' and ').every((w) => wartosc(w.trim().replace(/^moduleConfig\./, ''))) ? tresc : '');
  } while (html !== poprzedni);
  return html.replace(/\{\{ moduleConfig\.([\w.]+)(?:\|e\('html_attr'\))? \}\}/g, (_, sciezka) => bezpiecznie(wartosc(sciezka)))
    .replace(/^\s*\n/gm, '');
}
if (typeof module !== 'undefined') module.exports = { renderuj };
