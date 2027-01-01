const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const czytaj = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8')
const opisy = require('./opisy.cjs')
const STRONA = 'https://smart-commerce.pl/dodatki-shoper'

const dodatki = opisy.map((o) => {
  const js = path.join(ROOT, 'dodatki', o.slug, 'skrypt.js')
  return { ...o, twig: czytaj('dodatki', o.slug, 'modul.twig'), js: fs.existsSync(js) ? fs.readFileSync(js, 'utf8') : '', cfg: JSON.parse(czytaj('dodatki', o.slug, 'konfiguracja.json')) }
})
const dane = JSON.stringify(dodatki).replace(/</g, '\\u003c')
const html = czytaj('narzedzia', 'strona.html').replace('/*RENDER*/', () => czytaj('narzedzia', 'render.js').replace(/if \(typeof module[^\n]*\n?/, '')).replace('/*DANE*/', () => dane)
if (process.argv[2]) fs.writeFileSync(path.resolve(process.argv[2]), html)
fs.writeFileSync(path.join(ROOT, 'docs', 'index.html'), `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Darmowe dodatki do sklepu Shoper</title>
<link rel="canonical" href="${STRONA}">
<script>location.replace('${STRONA}' + location.hash)</script>
<meta http-equiv="refresh" content="1;url=${STRONA}">
</head>
<body><p><a href="${STRONA}">Przejdź do dodatków</a></p></body>
</html>
`)

for (const d of dodatki) {
  const pola = d.cfg.flatMap((g) => g.elements).map((e) => `- **${e.label}**${e.labelDescription ? `. ${e.labelDescription}` : ''}`).join('\n')
  fs.writeFileSync(path.join(ROOT, 'dodatki', d.slug, 'README.md'), `# ${d.nazwa}

${d.krotko}

![${d.nazwa}](../../docs/obrazy/${d.slug}.png)

[Zobacz podgląd i skopiuj kod](${STRONA}#${d.slug})

**Gdzie umieścić:** ${d.gdzie}

## Co ustawisz bez dotykania kodu

${pola}

## O czym pamiętać

${d.uwagi.map((u) => `- ${u}`).join('\n')}${d.tylkoStorefront ? '\n- Działa tylko w szablonach Storefront, bo korzysta z ich koszyka.' : ''}

## Pliki

- \`modul.twig\` wklej w pole Twig
${d.js ? '- `skrypt.js` wklej w pole JS\n' : ''}- \`konfiguracja.json\` wklej w pole Konfiguracja JSON

Instrukcja krok po kroku jest w [głównym opisie](../../README.md#jak-dodać-do-sklepu).
`)
}
console.log(`zbudowano: ${dodatki.length} dodatków`)
