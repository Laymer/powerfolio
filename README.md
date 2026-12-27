# ikopest.me

Igor Kopestenski's portfolio and CVs, in English and French. GitHub Pages serves the `main` branch at <https://www.ikopest.me>.

## Make a change

All wording is in [`scripts/content.mjs`](scripts/content.mjs), with English and French side by side. The pages and CVs are built from it, so don't edit `index.html`, `fr/index.html` or `sitemap.xml` by hand.

1. Edit `scripts/content.mjs` and set `updated` to today's date.
2. Rebuild the pages with `node scripts/build.mjs`.
3. If a CV changed, rebuild everything with `node scripts/build.mjs --cvs`. This needs [`playwright-core`](https://www.npmjs.com/package/playwright-core) and its Chromium. If the package is installed elsewhere, put its folder in `PLAYWRIGHT_CORE`.

The build stops if a translation is missing or a CV isn't exactly two pages. It uses Arial from Windows when it's available, because Arial keeps its word spaces when software reads the PDF.

`Igor-Kopestenski-CV-EN.pdf` and `Igor-Kopestenski-CV-FR.pdf` are copies of the Java CVs. They keep older links working.

## Licence

The Inter font is under the [SIL Open Font License](assets/fonts/OFL-Inter.txt).
