import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

const SITE_HOST = 'itmao.blog';
const INDEXNOW_KEY = process.env.INDEXNOW_KEY;

if (!INDEXNOW_KEY) {
  console.error('❌ Missing INDEXNOW_KEY environment variable. Set INDEXNOW_KEY before running IndexNow submission.');
  console.error('   Example (PowerShell): $env:INDEXNOW_KEY="your-key"; npm run seo:indexnow');
  process.exit(1);
}

const sitemapPath = path.join(ROOT, 'dist', 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('❌ dist/sitemap.xml not found. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urls = [...xml.matchAll(/<loc>(https:\/\/itmao\.blog\/[^<]*)<\/loc>/g)].map((m) => m[1]);

const args = process.argv.slice(2);
const targetUrls = args.length ? args.filter((u) => u.startsWith(`https://${SITE_HOST}/`)) : urls;

if (!targetUrls.length) {
  console.error('❌ No valid URLs found to submit.');
  process.exit(1);
}

const payload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
  urlList: targetUrls.slice(0, 10000),
};

console.log(`Submitting ${payload.urlList.length} URL(s) to IndexNow for ${SITE_HOST}...`);

const resp = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${resp.status} ${resp.statusText}`);
if (!resp.ok) {
  const txt = await resp.text();
  console.error(txt);
  process.exit(1);
}
console.log('✅ IndexNow submission accepted.');
