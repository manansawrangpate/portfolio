// Runs after `astro build` and fails if the output is not fit to publish.
// Usage: node scripts/check-build.mjs [output folder]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? 'dist');
const MAX_PAGE_BYTES = 1024 * 1024;
const TEXT = new Set(['.html', '.css', '.js', '.json', '.svg', '.txt', '.xml', '.webmanifest']);
// A course report can hide student numbers in compressed text, so only the resume may ship as a PDF.
const ALLOWED_PDFS = new Set(['resume.pdf', 'Manan_Sawrangpate_Resume.pdf']);

const problems = [];
const report = (file, message) => problems.push(`${relative(root, file)}: ${message}`);

const files = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));

// The base is read from the build itself, so both hosting modes work.
const home = readFileSync(join(root, 'index.html'), 'utf8');
const canonical = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical) throw new Error('index.html has no canonical URL');
const origin = new URL(canonical).origin;
const base = new URL(canonical).pathname.replace(/\/?$/, '/');

const decode = (s) => s.replaceAll('&amp;', '&').replaceAll('&#38;', '&').replaceAll('&quot;', '"');
const attribute = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}(?:\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+)))?(?=[\\s/>])`, 'i'));
  return match && decode(match[1] ?? match[2] ?? match[3] ?? '');
};

/** Resolve a link to a file in the output. Returns undefined for other sites. */
function target(href, page) {
  const pageUrl = new URL(relative(root, page).replaceAll('\\', '/'), origin + base);
  const link = new URL(href, pageUrl);
  if (link.origin !== origin) return undefined;
  if (!link.pathname.startsWith(base) && link.pathname + '/' !== base) return { file: null, link };
  const path = join(root, decodeURIComponent(link.pathname.slice(base.length)));
  const isFile = existsSync(path) && statSync(path).isFile();
  return { file: isFile ? path : join(path, 'index.html'), link };
}

for (const file of files) {
  if (extname(file) === '.pdf' && !ALLOWED_PDFS.has(relative(root, file))) report(file, 'unexpected PDF');
  if (!TEXT.has(extname(file))) continue;
  const text = readFileSync(file, 'utf8');
  if (/\[(MANAN|TODO)/i.test(text)) report(file, 'contains an unanswered [MANAN or [TODO marker');
  if (/(?<!\d)100\d{7}(?!\d)/.test(text)) report(file, 'contains what looks like a student number');
}

for (const page of files.filter((file) => extname(file) === '.html')) {
  const html = readFileSync(page, 'utf8');
  const tags = html.replace(/<!--[\s\S]*?-->/g, '').match(/<[a-z][^>]*>/gi) ?? [];
  const weight = new Map([[page, statSync(page).size]]);

  for (const tag of tags) {
    const name = tag.match(/^<([a-z0-9]+)/i)[1].toLowerCase();

    if (name === 'img' && !attribute(tag, 'alt')?.trim()) report(page, `image without alt text: ${attribute(tag, 'src')}`);

    const refresh = name === 'meta' && /refresh/i.test(attribute(tag, 'http-equiv') ?? '');
    const hrefs = [
      attribute(tag, 'href'),
      attribute(tag, 'src'),
      refresh ? attribute(tag, 'content')?.match(/url=(.+)$/i)?.[1] : null,
    ].filter((href) => href != null && !/^(mailto|tel|data):/i.test(href));
    const srcset = (attribute(tag, 'srcset') ?? '').split(',').map((part) => part.trim().split(/\s+/)[0]).filter(Boolean);

    let heaviest = null;
    for (const href of [...hrefs, ...srcset]) {
      const found = target(href, page);
      if (!found) continue;
      if (!found.file || !existsSync(found.file)) {
        report(page, `broken link: ${href}`);
        continue;
      }
      if (found.link.hash) {
        const id = decodeURIComponent(found.link.hash.slice(1));
        if (id && !readFileSync(found.file, 'utf8').includes(`id="${id}"`)) report(page, `broken anchor: ${href}`);
      }
      const loads = name === 'img' || name === 'source' || name === 'script' || (name === 'link' && /stylesheet|preload|icon/.test(attribute(tag, 'rel') ?? ''));
      if (loads && (!heaviest || statSync(found.file).size > statSync(heaviest).size)) heaviest = found.file;
    }
    // One tag loads one file. Count the largest it could choose.
    if (heaviest) weight.set(heaviest, statSync(heaviest).size);
  }

  // Fonts and images named in stylesheets, or in styles inlined in the page, count too.
  for (const css of [...weight.keys()].filter((file) => file === page || extname(file) === '.css')) {
    for (const [, href] of readFileSync(css, 'utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      const found = href.startsWith('data:') ? null : target(href, css);
      if (found?.file && existsSync(found.file)) weight.set(found.file, statSync(found.file).size);
    }
  }
  const total = [...weight.values()].reduce((sum, size) => sum + size, 0);
  if (total > MAX_PAGE_BYTES) report(page, `page weighs ${(total / 1024).toFixed(0)} KB, limit 1024 KB`);
}

if (problems.length) {
  console.error(`\ncheck-build: ${problems.length} problem(s)\n` + problems.map((p) => `  - ${p}`).join('\n') + '\n');
  process.exit(1);
}
console.log(`check-build: ${files.length} files passed`);
