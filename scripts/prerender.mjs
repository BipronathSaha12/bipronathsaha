import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE_URL, routeSeo } from '../src/data/seo.js';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render } = await import(ssrEntryUrl);

const defaultSeo = routeSeo['/'];

function escapeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function applyRouteSeo(html, seo) {
  const canonicalUrl = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
  return html
    .replace(`<title>${defaultSeo.title}</title>`, `<title>${escapeHtmlAttr(seo.title)}</title>`)
    .replace(
      `<meta name="description" content="${defaultSeo.description}" />`,
      `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
    )
    .replace(
      `<link rel="canonical" href="${SITE_URL}/" />`,
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
    )
    .replace(
      `<meta property="og:url" content="${SITE_URL}/" />`,
      `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
    )
    .replace(
      `<meta property="og:title" content="${defaultSeo.title}" />`,
      `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
    )
    .replace(
      `<meta property="og:description" content="${defaultSeo.description}" />`,
      `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
    )
    .replace(
      `<meta name="twitter:title" content="${defaultSeo.title}" />`,
      `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
    )
    .replace(
      `<meta name="twitter:description" content="${defaultSeo.description}" />`,
      `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
    );
}

for (const [routePath, seo] of Object.entries(routeSeo)) {
  const appHtml = render(routePath);
  const routeHtml = applyRouteSeo(template, seo).replace('<!--app-html-->', appHtml);

  const outFile =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, routeHtml, 'utf8');
  console.log(`Prerendered ${routePath} -> ${path.relative(rootDir, outFile)}`);
}

// Provide SPA fallback 404.html for GitHub Pages clean URLs
const cleanFallback = template.replace('<!--app-html-->', '');
fs.writeFileSync(path.join(distDir, '404.html'), cleanFallback, 'utf8');
console.log('Generated dist/404.html for SPA fallback');

fs.rmSync(ssrDir, { recursive: true, force: true });
