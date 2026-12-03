// Ganti domain placeholder dengan domain asli Anda di semua file SEO.
// Pemakaian:  node scripts/set-domain.mjs https://domainanda.com
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const PLACEHOLDER = 'https://your-domain.com';
const target = (process.argv[2] || '').replace(/\/+$/, '');

if (!/^https?:\/\/[^\s/]+$/.test(target)) {
    console.error('Pemakaian: node scripts/set-domain.mjs https://domainanda.com');
    process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const file of ['index.html', 'robots.txt', 'sitemap.xml']) {
    const path = join(root, file);
    const before = readFileSync(path, 'utf8');
    const count = before.split(PLACEHOLDER).length - 1;
    writeFileSync(path, before.split(PLACEHOLDER).join(target));
    console.log(`${file}: ${count} penggantian`);
}
