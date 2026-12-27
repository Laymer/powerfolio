// Builds the English and French pages, the sitemap and, with --cvs, the CV PDFs.
// All wording comes from content.mjs. See README.md.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  career, education, jobs, person, projects, publications, roles, site, talk, text,
} from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LANGUAGES = ['en', 'fr'];
const pagePath = { en: '', fr: 'fr/' };

/* ---------- Text helpers ---------- */

const escapeHtml = value => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// French puts a space before some punctuation. Keep it from wrapping onto a new line.
const frenchSpacing = value => value
  .replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (\d{3})/g, '$1\u00a0$2');

const translator = language => entry => {
  const value = entry?.[language];
  if (!value) throw new Error(`Missing ${language} text: ${JSON.stringify(entry)}`);
  return escapeHtml(language === 'fr' ? frenchSpacing(value) : value);
};

const fingerprint = path => createHash('sha256').update(readFileSync(join(root, path))).digest('hex').slice(0, 10);
const cvPath = (role, language) => `assets/cv/${person.name.replace(' ', '-')}-CV-${role.file}-${language.toUpperCase()}.pdf`;

const save = (path, content) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), content);
  console.log(path);
};

/* ---------- Site ---------- */

function structuredData(language) {
  const t = entry => entry[language];
  const url = site.url + pagePath[language];
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: language,
    dateCreated: `${site.created}T00:00:00+02:00`,
    dateModified: `${site.updated}T00:00:00+01:00`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${site.url}#person`,
      name: person.name,
      jobTitle: roles.map(role => t(role.title)),
      description: t(text.description),
      image: `${site.url}assets/profile.jpg`,
      url: site.url,
      email: `mailto:${person.email}`,
      address: { '@type': 'PostalAddress', addressLocality: person.town, addressCountry: 'BE' },
      sameAs: [person.linkedin, person.github],
      knowsAbout: [...new Set(roles.flatMap(role => t(role.tools).split(', ')))],
      knowsLanguage: ['fr', 'en', 'sh', 'nl'],
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'UCLouvain' },
        { '@type': 'CollegeOrUniversity', name: 'Institut Paul Lambin (Haute École Léonard de Vinci)' },
      ],
    },
  }, null, 2).replace(/</g, '\\u003c');
}

function page(language) {
  const t = translator(language);
  const other = language === 'en' ? 'fr' : 'en';
  const base = language === 'en' ? '' : '../';
  const url = site.url + pagePath[language];
  const cvLink = (role, cvLanguage, label) =>
    `<a href="${base}${cvPath(role, cvLanguage)}?v=${fingerprint(cvPath(role, cvLanguage))}" hreflang="${cvLanguage}" download>${label}</a>`;
  const links = project => project.links
    .map(([label, href]) => `<a href="${href}">${t(label)}</a>`).join('\n            ');
  const list = (item, keys) => `<ul>\n${keys.map(key => `            <li>${t(item.points[key])}</li>`).join('\n')}\n          </ul>`;

  const strip = career.map(({ key, months }) => `<i class="${key}" style="--months:${months}"></i>`).join('');
  const legend = career.filter(entry => entry.name)
    .map(entry => `<li class="${entry.key}"><b>${t(entry.name)}</b> ${t(entry.dates)}</li>`).join('\n          ');

  const smallProject = id => `<article id="${id}">
          <h3>${projects[id].name}</h3>
          <p class="kind">${t(projects[id].kind)}</p>
          <p>${t(projects[id].summary)}</p>
          <p class="links">
            ${links(projects[id])}
          </p>
        </article>`;

  const largeProject = (id, media = '') => `<article id="${id}" class="project${media ? ' with-media' : ''}">
        <header>
          <h3>${projects[id].name}</h3>
          <p class="kind">${t(projects[id].kind)}</p>
        </header>
        <div>
          <p>${t(projects[id].summary)}</p>${media}
          ${list(projects[id], projects[id].site)}
          <p class="links">
            ${links(projects[id])}
          </p>
        </div>
      </article>`;

  const video = `
          <video controls playsinline preload="none" width="1920" height="1080" poster="${base}assets/koowayy/facility.jpg" aria-label="${t(text.video.label)}">
            <source src="${base}assets/koowayy/facility.mp4" type="video/mp4">
            <source src="${base}assets/koowayy/facility.webm" type="video/webm">
            <track kind="captions" src="${base}assets/koowayy/facility.vtt" srclang="en" label="${t(text.video.captions)}">
            <a href="${base}assets/koowayy/facility.mp4">${t(text.video.download)}</a>
          </video>`;

  return `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t(text.title)}</title>
  <meta name="description" content="${t(text.description)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${site.url}">
  <link rel="alternate" hreflang="fr" href="${site.url}fr/">
  <link rel="alternate" hreflang="x-default" href="${site.url}">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${t(text.title)}">
  <meta property="og:description" content="${t(text.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${language === 'en' ? 'en_GB' : 'fr_BE'}">
  <meta property="og:image" content="${site.url}assets/profile.jpg">
  <meta property="og:image:alt" content="${t(text.portrait)}">
  <meta name="twitter:card" content="summary">
  <script type="application/ld+json">
${structuredData(language)}
  </script>
  <link rel="icon" type="image/svg+xml" href="${base}assets/favicon.svg">
  <link rel="preload" href="${base}assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}assets/css/styles.css?v=${fingerprint('assets/css/styles.css')}">
  <script src="${base}assets/js/main.js?v=${fingerprint('assets/js/main.js')}"></script>
</head>
<body>
  <a class="skip" href="#main">${t(text.skip)}</a>
  <header class="bar wrap">
    <nav aria-label="${t(text.nav.label)}">
      <a href="#roles">${t(text.nav.roles)}</a>
      <a href="#experience">${t(text.nav.experience)}</a>
      <a href="#projects">${t(text.nav.projects)}</a>
      <a href="#contact">${t(text.nav.contact)}</a>
    </nav>
    <a href="${language === 'en' ? 'fr/' : '../'}" hreflang="${other}" lang="${other}" title="${other === 'fr' ? 'Français' : 'English'}"><span class="wide">${other === 'fr' ? 'Français' : 'English'}</span><span class="narrow">${other.toUpperCase()}</span></a>
    <button type="button" id="theme" aria-label="${t(text.themeLabel)}" aria-pressed="false" hidden>${t(text.theme)}</button>
  </header>

  <main id="main">
    <section class="intro wrap">
      <div class="who">
        <img src="${base}assets/profile.jpg" width="800" height="800" alt="${t(text.portrait)}">
        <div>
          <h1>${person.name}</h1>
          <p>${t(text.job)}</p>
        </div>
      </div>
      <div class="pitch">
        <p class="statement">${t(text.statement)}</p>
        <p class="lead">${t(text.lead)}</p>
        <p class="links">
          <a class="button" href="mailto:${person.email}">${t(text.emailMe)}</a>
          <a href="${person.linkedin}">LinkedIn</a>
          <a href="${person.github}">GitHub</a>
        </p>
      </div>
      <div class="side">
        <div class="downloads">
          <h2>${t(text.downloads)}</h2>
          <ul>
            ${roles.map(role => `<li>${cvLink(role, language, t(role.title))}</li>`).join('\n            ')}
          </ul>
        </div>
        <dl>
          ${text.facts.map(([label, value]) => `<div><dt>${t(label)}</dt><dd>${t(value)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
      <figure class="career">
        <figcaption>${t(text.careerLabel)}</figcaption>
        <div class="strip" aria-hidden="true">${strip}</div>
        <ol>
          ${legend}
        </ol>
      </figure>
    </section>

    <section id="roles" class="wrap">
      <h2>${t(text.rolesTitle)}</h2>
      <div class="roles">
        ${roles.map(role => `<article id="${role.id}">
          <h3>${t(role.title)}</h3>
          <p>${t(role.fit)}</p>
          <p class="tools"><b>${t(text.toolsLabel)}</b> ${t(role.tools)}</p>
          <p class="links">
            <a href="${role.proof[1]}">${t(role.proof[0])}</a>
          </p>
          <p class="cv"><b>${t(text.cvLabel)}</b> ${LANGUAGES.map(cv => cvLink(role, cv, `${t(text.cvLanguages[cv])}<span class="hidden">, ${t(role.title)} (PDF)</span>`)).join(' ')}</p>
        </article>`).join('\n        ')}
      </div>
      <p id="security" class="aside">${t(text.security)}</p>
    </section>

    <section id="experience" class="wrap">
      <h2>${t(text.experienceTitle)}</h2>
      ${jobs.map(job => `<article class="job">
        <header>
          <h3>${t(job.title)}</h3>
          <p class="kind">${t(job.employer)}</p>
        </header>
        <div>
          <p class="when">${t(job.dates)}, ${t(job.place)}</p>
          ${list(job, job.site)}
        </div>
      </article>`).join('\n      ')}
      <p class="aside">${t(text.since)}</p>
    </section>

    <section id="projects" class="wrap">
      <h2>${t(text.projectsTitle)}</h2>
      <p class="aside">${t(text.aiNote)}</p>
      ${largeProject('purpuragenda')}
      ${largeProject('koowayy', video)}
      <div class="pair">
        ${smallProject('navzeroth')}
        ${smallProject('mytikas')}
      </div>
    </section>

    <section id="publications" class="wrap pair">
      <div>
        <h2>${t(text.researchTitle)}</h2>
        <ul class="papers">
          ${[...publications, talk].map(item => `<li><a href="${item.href}" lang="en">${escapeHtml(item.title)}</a> <span>${item.venue}</span></li>`).join('\n          ')}
        </ul>
      </div>
      <div id="education">
        <h2>${t(text.educationTitle)}</h2>
        <ul class="papers">
          ${education.map(item => `<li>${t(item)}</li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section id="contact" class="wrap">
      <h2>${t(text.contactTitle)}</h2>
      <p>${t(text.contact)}</p>
      <p class="links">
        <a class="button" href="mailto:${person.email}">${person.email}</a>
        <a href="${person.linkedin}">LinkedIn</a>
        <a href="${person.github}">GitHub</a>
      </p>
    </section>
  </main>
</body>
</html>
`;
}

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGUAGES.map(language => `  <url>
    <loc>${site.url}${pagePath[language]}</loc>
    <lastmod>${site.updated}</lastmod>
${LANGUAGES.map(other => `    <xhtml:link rel="alternate" hreflang="${other}" href="${site.url}${pagePath[other]}"/>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;

/* ---------- CVs ---------- */

function cv(role, language) {
  const t = translator(language);
  const label = text.cv;
  const bullets = (item, keys) => `<ul>${keys.map(key => `<li>${t(item.points[key])}</li>`).join('')}</ul>`;
  const shown = href => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
  const link = href => `<a href="${href}">${shown(href)}</a>`;
  const repository = project => project.links.map(([, href]) => href).find(href => /^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(href));

  return `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<title>${person.name}, ${t(role.cvTitle)}</title>
<style>
  @page { size: A4; margin: 13mm 16mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font: 9.5pt/1.38 Arial, "Liberation Sans", sans-serif; color: #17222a; font-variant-ligatures: none; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 20pt; line-height: 1.1; }
  .headline { font-size: 12.5pt; color: #0b5f66; font-weight: 700; margin: 2pt 0 4pt; }
  h2 { font-size: 11pt; color: #0b5f66; border-bottom: .75pt solid #b9c9cb; margin: 10pt 0 5pt; padding-bottom: 1.5pt; break-after: avoid; }
  h3 { font-size: 10pt; break-after: avoid; }
  article { margin-bottom: 7pt; break-inside: avoid; }
  article p { color: #46565e; break-after: avoid; }
  ul { padding-left: 12pt; margin-top: 1.5pt; }
  li { margin-bottom: 1.5pt; }
  .plain { list-style: none; padding-left: 0; }
  .plain li { margin-bottom: 2.5pt; }
  .note { margin-bottom: 5pt; }
  .since { break-before: avoid; }
  .projects { break-before: page; margin-top: 0; }
</style>
</head>
<body>
<h1>${person.name}</h1>
<p class="headline">${t(role.cvTitle)}</p>
<p>${t(person.place)} | <a href="mailto:${person.email}">${person.email}</a></p>
<p>${link(person.linkedin)} | ${link(person.github)} | <a href="${site.url}${pagePath[language]}">www.ikopest.me</a></p>

<h2>${t(label.profile)}</h2>
<p>${t(role.profile)}</p>

<h2>${t(label.skills)}</h2>
<ul class="plain">${role.skills.map(([name, items]) => `<li><b>${t(name)}${language === 'fr' ? '\u00a0' : ''}:</b> ${t(items)}</li>`).join('')}</ul>

<h2>${t(label.experience)}</h2>
${jobs.map(job => `<article><h3>${t(job.title)}</h3><p>${t(job.employer)}, ${t(job.place)} | ${t(job.dates)}</p>${bullets(job, role.jobs[job.id])}</article>`).join('\n')}
<p class="since">${t(text.since)}</p>

<h2 class="projects">${t(label.projects)}</h2>
<p class="note">${t(label.projectsNote)}</p>
${Object.entries(role.projects).map(([id, keys]) => `<article><h3>${projects[id].name}</h3><p>${t(projects[id].kind)} | ${link(repository(projects[id]))}</p>${bullets(projects[id], keys)}</article>`).join('\n')}

<h2>${t(label.security)}</h2>
<p>${t(label.vulnerability)}</p>

<h2>${t(label.education)}</h2>
<ul class="plain">${education.map(item => `<li>${t(item)}</li>`).join('')}</ul>

<h2>${t(label.publications)}</h2>
<ul class="plain">${publications.map(item => `<li>${escapeHtml(item.title)}. ${item.venue}. ${link(item.href)}</li>`).join('')}<li>${escapeHtml(talk.title)}. ${talk.venue}.</li></ul>

<h2>${t(label.languages)}</h2>
<p>${t(label.languageList)}</p>
</body>
</html>`;
}

async function buildCvs() {
  const require = createRequire(import.meta.url);
  const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'playwright-core');
  // Arial keeps its word spaces in every PDF reader tested. Calibri loses some, and variable fonts embed as Type 3.
  const arial = ['arial', 'arialbd'].map(name => `/mnt/c/Windows/Fonts/${name}.ttf`);
  const browser = await chromium.launch();
  try {
    const browserPage = await browser.newPage();
    for (const role of roles) {
      for (const language of LANGUAGES) {
        await browserPage.setContent(cv(role, language));
        if (arial.every(existsSync)) {
          const faces = arial.map((path, bold) => `@font-face { font-family: Arial; font-weight: ${bold ? 700 : 400}; src: url(data:font/ttf;base64,${readFileSync(path).toString('base64')}); }`);
          await browserPage.addStyleTag({ content: faces.join('\n') });
          await browserPage.evaluate(() => document.fonts.ready);
        }
        const pdf = await browserPage.pdf({ preferCSSPageSize: true, tagged: true });
        const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length;
        if (pages !== 2) throw new Error(`${role.id} ${language} has ${pages} pages instead of two.`);
        save(cvPath(role, language), pdf);
      }
    }
  } finally {
    await browser.close();
  }
  // Keep the addresses that are already printed on CVs in circulation.
  for (const language of LANGUAGES) {
    copyFileSync(join(root, cvPath(roles[0], language)), join(root, `assets/cv/Igor-Kopestenski-CV-${language.toUpperCase()}.pdf`));
  }
}

if (process.argv.includes('--cvs')) await buildCvs();
for (const language of LANGUAGES) save(`${pagePath[language]}index.html`, page(language));
save('sitemap.xml', sitemap());
