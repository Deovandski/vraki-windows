// Checks the built site's pages after `node tools/i18n.mjs build` and `node tools/stats.mjs` (#12).
// Run: node tools/test-site.mjs [_site]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const out = process.argv[2] || '_site';
const read = (f) => fs.readFileSync(path.join(out, f), 'utf8');
const langs = fs.readdirSync(out).filter((d) => fs.existsSync(path.join(out, d, 'meta.json')) || fs.existsSync(path.join(out, d, 'index.html')) && /^[a-z]{2}$/.test(d));

test('Every page has the header, the menu, Settings and the loading screen', () => {
  for (const page of ['index.html', 'debug/index.html', ...langs.flatMap((l) => [`${l}/index.html`, `${l}/debug/index.html`])]) {
    const html = read(page);
    assert.doesNotMatch(html, /data-shared="[^"]*"><\/|data-rebase=/, `${page}: every shared block is filled in`);
    assert.match(html, /<header class="top"/, `${page}: has the header`);
    assert.match(html, /class="settings-close" value="close" aria-label="[^"]+"/, `${page}: Settings has the × close button`);
    assert.doesNotMatch(html, /<button value="close">/, `${page}: no Done button`);
    assert.match(html, /class="debug-btn" href="(\.\.\/)?debug\/"/, `${page}: Settings has the DEBUG button, staying in the language`);
    // Pixel loader (#15): first thing in <body>, with its sprite and script, and its words translated.
    assert.match(html, /<body[^>]*>\s*(<!--[^]*?-->\s*)?<div class="pixel-loader[^"]*" role="status" aria-label="[^"]+" data-pixel-loader(="")? data-sprite="peeta"/, `${page}: the pixel loader comes first in <body>`);
    assert.match(html, /<script src="(\.\.\/)*pixel-sprites\.js"><\/script>\s*<script src="(\.\.\/)*pixel-loader\.js"><\/script>/, `${page}: the loader's scripts follow it`);
    assert.match(html, /<link rel="stylesheet" href="(\.\.\/)*pixel-loader\.css">/, `${page}: the loader's stylesheet is linked`);
    // The menu (#19): a row and a drop-down with the same links, the script and stylesheet, and nothing hidden on phones.
    assert.match(html, /<nav class="navmenu" aria-label="[^"]+" data-navmenu(="")?>\s*<ul class="navmenu__row">/, `${page}: the header has the menu's row`);
    assert.match(html, /<details class="navmenu__drop">\s*<summary><span class="navmenu__here">[^<]+<\/span>/, `${page}: the menu has its phone drop-down`);
    const rowLinks = html.match(/<ul class="navmenu__row">([^]*?)<\/ul>/)[1].match(/href="[^"]+"/g);
    const listLinks = html.match(/<ul class="navmenu__list">([^]*?)<\/ul>/)[1].match(/href="[^"]+"/g);
    assert.deepEqual(listLinks, rowLinks, `${page}: the drop-down has every link the row has`);
    assert.doesNotMatch(html, /<[a-z][^>]*\sdata-copy-from=/, `${page}: the build filled every data-copy-from`);
    assert.doesNotMatch(html, /hide-sm/, `${page}: no links hidden on phones`);
    assert.match(html, /<script src="(\.\.\/)*nav-menu\.js" defer><\/script>/, `${page}: the menu's script`);
    assert.match(html, /<link rel="stylesheet" href="(\.\.\/)*nav-menu\.css">/, `${page}: the menu's stylesheet`);
    // Share this page (#21): in Settings › App after Install app, hidden until the script finds the installed app.
    assert.match(html, /<div class="install-app" data-install-app(="")?>[^]*?<\/div>\s*(<!--[^]*?-->\s*)?<div class="share-page" data-share-page(="")? data-when="installed" hidden(="")?>/, `${page}: Share this page follows Install app, hidden`);
    assert.match(html, /<script src="(\.\.\/)*share-page\.js" defer><\/script>/, `${page}: the share button's script`);
    assert.match(html, /data-k="share-page\.copied"/, `${page}: the share button's words are in the page`);
    if (page.includes('/') && !page.startsWith('debug/')) assert.doesNotMatch(html, /<summary[^>]*lang="en"|navmenu__here"[^>]*lang="en"/, `${page}: the menu button is translated (not left in English)`);
    if (page.includes('/') && !page.startsWith('debug/')) assert.doesNotMatch(html, /pixel-loader__bubble">Please wait a sec/, `${page}: the loader's bubble is translated`);
  }
});
test('Stats for nerds is not indexed or translated', () => {
  for (const page of ['debug/index.html', ...langs.map((l) => `${l}/debug/index.html`)]) {
    const html = read(page);
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/, `${page}: not indexed`);
    assert.doesNotMatch(html, /<link rel="alternate" hreflang=/, `${page}: no hreflang links`);
    assert.match(html, /translate="no"[^>]*>\s*<div class="term-hi">/, `${page}: the terminal is translate="no"`);
  }
});
test('The AI files leave out /debug/', () => {
  for (const f of ['sitemap.xml', 'llms.txt', 'llms-full.txt', 'index.md']) assert.doesNotMatch(read(f), /debug/i, `${f} leaves out /debug/`);
});
test('stats.json has the code, the site, the languages and the app', () => {
  const stats = JSON.parse(read('stats.json'));
  assert.ok(stats.code.builtAt && stats.site.files > 0 && stats.i18n.languages.length === langs.length, 'stats.json has code, site and languages');
  assert.ok(stats.app.version && stats.app.storeId, 'stats.json has the Windows app');
});
