// Puts another address into the site's files: tools/i18n.mjs (BASE_URL) and the head of the two English pages.
// The Website workflow runs it on its own copy, with the address GitHub gives, so the site is right wherever it is served.
//
//   node tools/address.mjs https://vraki.husbandoutworld.com
import fs from 'node:fs';
import { BASE_URL } from './i18n.mjs';

const to = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+(\/[\w.-]+)*$/i.test(to)) {
  console.error(`Not an address: "${to}". Usage: node tools/address.mjs https://example.com`);
  process.exit(1);
}
for (const file of ['tools/i18n.mjs', 'site/index.html', 'site/debug/index.html']) {
  const url = new URL(`../${file}`, import.meta.url);
  const text = fs.readFileSync(url, 'utf8');
  if (!text.includes(BASE_URL)) throw new Error(`${file} doesn't name ${BASE_URL}`);
  fs.writeFileSync(url, text.replaceAll(BASE_URL, to));
}
console.log(`Building for ${to}/`);
