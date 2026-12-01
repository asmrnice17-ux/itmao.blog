import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const DIST = path.join(ROOT, 'dist');
const AIRPORTS_DIR = path.join(ROOT, 'src', 'data', 'airports');
const CONTENT_AIRPORTS_DIR = path.join(ROOT, 'src', 'content', 'airports');
const CONTENT_ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');

const errors = [];
const warnings = [];

// 1. Validate 20 airports & -03 AFF integrity
const manifest = JSON.parse(fs.readFileSync(path.join(AIRPORTS_DIR, 'manifest.json'), 'utf8'));
if (manifest.totalAirports !== 20) {
  errors.push(`Expected 20 airports in manifest.json, got ${manifest.totalAirports}`);
}
const allowedHosts = new Set(manifest.allowedAffHosts);
const seenUrls = new Set();

for (const entry of manifest.airports) {
  const data = JSON.parse(fs.readFileSync(path.join(AIRPORTS_DIR, `${entry.slug}.json`), 'utf8'));
  if (data.aff.codeNumber !== '03' || !data.aff.id.endsWith('-03')) {
    errors.push(`Airport ${entry.slug} does not use -03 AFF link (${data.aff.id})`);
  }
  const u = new URL(data.aff.url);
  if (u.protocol !== 'https:' || !allowedHosts.has(u.hostname)) {
    errors.push(`Airport ${entry.slug} has non-whitelisted host ${u.hostname}`);
  }
  const codeCount = (data.aff.url.match(/code=/gi) || []).length;
  if (codeCount !== 1) {
    errors.push(`Airport ${entry.slug} has ${codeCount} code= params: ${data.aff.url}`);
  }
  if (seenUrls.has(data.aff.url)) {
    errors.push(`Duplicate AFF URL detected: ${data.aff.url}`);
  }
  seenUrls.add(data.aff.url);

  const reviewMdPath = path.join(CONTENT_AIRPORTS_DIR, `${entry.slug}.md`);
  if (!fs.existsSync(reviewMdPath)) {
    errors.push(`Missing review markdown for airport: ${entry.slug}`);
  } else {
    const body = fs.readFileSync(reviewMdPath, 'utf8').replace(/^---[\s\S]*?---/, '');
    const cjkCount = (body.match(/[\u4e00-\u9fff]/g) || []).length;
    if (cjkCount < 1500) {
      warnings.push(`Airport review ${entry.slug}.md has only ${cjkCount} CJK chars (target 1800+)`);
    }
  }
}

// 2. Validate Tech Articles count & depth
const articleFiles = fs.readdirSync(CONTENT_ARTICLES_DIR).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
if (articleFiles.length < 10) {
  errors.push(`Expected at least 10 tech articles, found ${articleFiles.length}`);
}
for (const f of articleFiles) {
  const body = fs.readFileSync(path.join(CONTENT_ARTICLES_DIR, f), 'utf8').replace(/^---[\s\S]*?---/, '');
  const cjkCount = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  if (cjkCount < 2000) {
    warnings.push(`Tech article ${f} has only ${cjkCount} CJK chars (target 2500+)`);
  }
}

// 3. Validate built dist/ HTML, SEO, Canonical, H1, JSON-LD, internal links
if (!fs.existsSync(DIST)) {
  errors.push('dist/ directory not found — run `npm run build` first.');
} else {
  const htmlFiles = [];
  function walk(dir) {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) walk(full);
      else if (item.name.endsWith('.html')) htmlFiles.push(full);
    }
  }
  walk(DIST);

  const titles = new Map();
  let checkedPublicPages = 0;

  for (const fp of htmlFiles) {
    const rel = '/' + path.relative(DIST, fp).replace(/\\/g, '/');
    const html = fs.readFileSync(fp, 'utf8');

    // Skip /go/* redirect pages & 404 from standard indexable page checks
    const isRedirect = rel.startsWith('/go/');
    const is404 = rel === '/404.html';

    if (isRedirect) {
      if (!html.includes('noindex, nofollow')) {
        errors.push(`Redirect page ${rel} missing noindex, nofollow`);
      }
      continue;
    }

    checkedPublicPages++;

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch) errors.push(`Missing <title> in ${rel}`);
    else {
      const t = titleMatch[1].trim();
      if (!is404) {
        if (!titles.has(t)) titles.set(t, []);
        titles.get(t).push(rel);
      }
    }

    if (!/<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html)) {
      errors.push(`Missing meta description in ${rel}`);
    }
    if (!/<link[^>]+rel="canonical"[^>]+href="https:\/\/itmao\.blog\//i.test(html)) {
      errors.push(`Missing/invalid canonical in ${rel}`);
    }
    if (!/<html[^>]+lang="zh-CN"/i.test(html)) {
      errors.push(`Missing lang="zh-CN" in ${rel}`);
    }
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      errors.push(`Expected exactly 1 <h1> in ${rel}, found ${h1Count}`);
    }
    if (!is404 && !html.includes('application/ld+json')) {
      errors.push(`Missing JSON-LD structured data in ${rel}`);
    }
    if (!is404 && /name="robots"[^>]+noindex/i.test(html)) {
      errors.push(`Unexpected noindex on public page ${rel}`);
    }
    const imgsWithoutAlt = [...html.matchAll(/<img\b[^>]*>/gi)].filter((m) => !/\balt="/i.test(m[0]));
    if (imgsWithoutAlt.length) {
      errors.push(`${imgsWithoutAlt.length} <img> missing alt in ${rel}`);
    }
  }

  for (const [t, rels] of titles.entries()) {
    if (rels.length > 1) {
      errors.push(`Duplicate title "${t}" across: ${rels.join(', ')}`);
    }
  }

  // Required root files
  for (const reqFile of ['robots.txt', 'sitemap.xml', 'rss.xml', 'llms.txt', 'llms-full.txt', 'search-index.json', '_redirects', '_headers', '404.html']) {
    if (!fs.existsSync(path.join(DIST, reqFile))) {
      errors.push(`Missing required root artifact in dist/: ${reqFile}`);
    }
  }

  console.log(`Scanned ${checkedPublicPages} indexable HTML pages + 20 /go/ redirect pages.`);
}

if (warnings.length) {
  console.log('\n⚠️  Warnings:');
  warnings.forEach((w) => console.log('  - ' + w));
}

if (errors.length) {
  console.error('\n❌ Validation Errors:');
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}

console.log('\n✅ ALL AUTOMATED VALIDATION CHECKS PASSED (20 airports -03, 10+ tech articles, SEO, Schema, Redirects).');
