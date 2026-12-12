// Conferência do build. Roda sozinha no fim do `npm run build` (também no build da Cloudflare).
// Erros param o build: links internos quebrados, páginas fora do sitemap, alvos do _redirects que não existem
// e página 404 indexável.
// Avisos não param o build: title e descrição longos, `answer` fora de 2 a 3 frases, fonte sem DOI nem PubMed
// (o INCA é exceção autorizada em 16/11/2026). Os avisos são decisões de texto, que precisam do aprovado dele; o script só aponta.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import yaml from 'js-yaml';

const DIST = 'dist';
const SITE = 'https://alexandreokubo.com.br';
const TITLE_MAX = 70;
const DESC_MAX = 160;

if (!existsSync(DIST)) {
  console.error('Pasta dist não encontrada. Rode o build antes.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const pageUrl = (file) => '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\.html$/, '/').replace(/\\/g, '/');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;|&#34;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Um caminho interno existe se houver o arquivo ou o index.html da pasta.
const exists = (path) => {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  const target = join(DIST, clean);
  if (clean.endsWith('/')) return existsSync(join(target, 'index.html'));
  return existsSync(target) && statSync(target).isFile();
};

const broken = [];
const longTitle = [];
const longDesc = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const url = pageUrl(file);
  for (const [, attr, link] of html.matchAll(/\s(href|src)="(\/(?!\/)[^"]*)"/g)) {
    if (!exists(link)) broken.push(`${url} → ${attr}="${link}"`);
  }
  if (url.startsWith('/404')) continue;
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (title.length > TITLE_MAX) longTitle.push(`${url} (${title.length})`);
  if (desc.length > DESC_MAX) longDesc.push(`${url} (${desc.length})`);
}

// Página 404: sem canonical e com noindex.
const notFound = [];
const html404 = existsSync(join(DIST, '404.html')) ? readFileSync(join(DIST, '404.html'), 'utf8') : '';
if (!html404) notFound.push('dist/404.html não existe');
else {
  if (/rel="canonical"/.test(html404)) notFound.push('404 com canonical');
  if (!/<meta name="robots" content="noindex"/.test(html404)) notFound.push('404 sem noindex');
}

// Alvos do _redirects precisam existir no build.
const badRedirects = [];
const redirectsFile = join('public', '_redirects');
if (existsSync(redirectsFile)) {
  for (const line of readFileSync(redirectsFile, 'utf8').split('\n')) {
    const parts = line.trim().split(/\s+/);
    if (!parts[0] || parts[0].startsWith('#') || parts.length < 2) continue;
    const to = parts[1];
    if (to.startsWith('/') && !exists(to)) badRedirects.push(`${parts[0]} → ${to}`);
  }
}

const sitemap = existsSync(join(DIST, 'sitemap-0.xml')) ? readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8') : '';
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '')));
const pages = htmlFiles.map(pageUrl).filter((u) => !u.startsWith('/404'));
const missing = pages.filter((u) => !inSitemap.has(u));
const orphan = [...inSitemap].filter((u) => !exists(u));

// Modelo do artigo (CLAUDE.md, "Fluxo de um artigo" e "Fontes").
const answerOff = [];
const sourceOff = [];
const FONTE_OK = /^https:\/\/(doi\.org|pubmed\.ncbi\.nlm\.nih\.gov|www\.gov\.br\/inca)\//;
const CONTENT = join('src', 'content', 'blog');
for (const f of readdirSync(CONTENT).filter((f) => f.endsWith('.md'))) {
  const fm = yaml.load(readFileSync(join(CONTENT, f), 'utf8').split(/^---\s*$/m)[1]);
  const frases = String(fm.answer ?? '').trim().split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/).filter(Boolean).length;
  if (frases < 2 || frases > 3) answerOff.push(`${f} (${frases} frases)`);
  const sources = fm.sources ?? [];
  if (!sources.length) sourceOff.push(`${f} (sem fontes)`);
  for (const s of sources) if (!FONTE_OK.test(s.url)) sourceOff.push(`${f} → ${s.url}`);
}

const report = (label, list, out = console.error) => {
  if (!list.length) return;
  out(`\n${label} (${list.length}):`);
  list.forEach((l) => out('  ' + l));
};
// Avisos: só os 10 maiores, para a lista não virar ruído a cada build.
const num = (l) => Number(l.match(/\((\d+)/)?.[1] ?? 0);
const reportTop = (label, list) => {
  if (!list.length) return;
  const top = [...list].sort((a, b) => num(b) - num(a)).slice(0, 10);
  console.warn(`\n${label} (${list.length}${list.length > 10 ? ', os 10 maiores' : ''}):`);
  top.forEach((l) => console.warn('  ' + l));
};
report('Links internos quebrados', broken);
report('Páginas fora do sitemap', missing);
report('URLs do sitemap sem página', orphan);
report('Alvos do _redirects sem página', badRedirects);
report('Página 404', notFound);

reportTop(`Aviso: title com mais de ${TITLE_MAX} caracteres`, longTitle);
reportTop(`Aviso: descrição com mais de ${DESC_MAX} caracteres`, longDesc);
reportTop('Aviso: answer fora de 2 a 3 frases', answerOff);
reportTop('Aviso: fonte sem DOI nem PubMed', sourceOff);

const errors = broken.length + missing.length + orphan.length + badRedirects.length + notFound.length;
const warnings = longTitle.length + longDesc.length + answerOff.length + sourceOff.length;
console.log(`\n${pages.length} páginas conferidas, ${inSitemap.size} URLs no sitemap, ${errors} erro(s), ${warnings} aviso(s).`);
process.exit(errors ? 1 : 0);
