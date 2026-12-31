// Service worker: makes the site installable and lets the installed app (and the site in any browser) open with no signal.
// Adapted from Deovandski-repo-template's public/sw.js (same freshness rule as the Deovandski site, Deovandski/Deovandski#160).
//
// What it saves on the visitor's device (Cache Storage, never sent anywhere):
//   - when it installs: the home page and the scripts and font it loads, plus the manifest and icons;
//   - the page the visitor was on when it installed (so a first visit to /ja/ works offline too);
//   - every page the visitor opens afterwards, in any language;
//   - scripts, stylesheets and fonts as they load.
// What it never saves: images, video, or anything from other websites, so it can't fill the phone's storage.
//
// Everything it handles comes from the network first, asked with `cache: 'no-cache'` so the browser's own cache can't
// hand back an old copy (GitHub Pages lets browsers keep files for 10 minutes). When nothing changed, the server answers
// with a tiny "not modified". With no answer in 4 seconds, or no signal, the saved copy is used if there is one.
// So the first visit after a deploy always shows the new site. (This site has no build hashes in file names, so
// nothing is ever served from the saved copy first.)
// With no signal, a translated page that was never saved (/ja/debug/) sends the visitor to its English address
// (/debug/?offline-english) when the English copy is saved (#29, the template's Deovandski/Deovandski-repo-template#50
// done another way). The template shows the English copy at the translated address, but pages here use relative links
// (site.css, data-root="./"), which only work at their own address. The mark tells the head script in index.html not to
// send the visitor back to the translated page.
// Every address the worker handles is under its scope, so on a shared address like github.io it never touches the
// other repos' sites, and its saved files are named after that path.
//
// Change VERSION to throw away everything saved and start over (do it whenever this file's rules change).
// v2: a translated page that was never saved sends the visitor to its saved English copy (#29).
// v4: when an address has moved, the browser follows the move by itself.
const VERSION = 'v4';
const SCOPE = new URL(self.registration.scope);
const PREFIX = `site${SCOPE.pathname}`;         // "site/", or "site/<repo>/" on a shared origin: one name per site
const CACHE = `${PREFIX}${VERSION}`;
const HOME = SCOPE.href;
const EXTRA = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png', 'icon.png'].map((p) => new URL(p, SCOPE).href);
const WAIT_MS = 4000;

/** A request that skips the browser's own cache, so what gets saved is what the server has now. */
const fresh = (href) => new Request(href, { cache: 'no-cache', credentials: 'same-origin' });
const inScope = (url) => url.origin === SCOPE.origin && url.href.startsWith(SCOPE.href);
/** A page's address without #hash or ?query, so /?x and /#try share one saved copy. */
const pageKey = (url) => url.origin + url.pathname;

/** The mark on an English address the worker sent the visitor to (index.html's head script reads it too: change both). */
const ENGLISH_MARK = 'offline-english';

/** The English address of a translated page (/ja/debug/ -> /debug/?offline-english), when that page is saved. A first
 *  folder counts as a language only when the English copy's own Language menu lists it, so /debug/ itself never does. */
async function savedEnglish(cache, pageUrl) {
  const url = new URL(pageUrl);
  const [, lang, rest] = /^([^/]+)\/(.*)$/.exec(pageKey(url).slice(SCOPE.href.length)) ?? [];
  const copy = lang && (await cache.match(SCOPE.href + rest));
  if (!copy || !(await copy.text()).includes(`<option value="${lang}"`)) return undefined;
  const english = new URL(SCOPE.href + rest);
  english.search = url.search;
  english.searchParams.set(ENGLISH_MARK, '');
  return english.href.replace(`${ENGLISH_MARK}=`, ENGLISH_MARK);
}

/** Same-site stylesheets, scripts and preloads (the Vraki font) in a page's HTML, never its images. */
function assetsOf(html, pageUrl) {
  const found = new Set();
  for (const m of html.matchAll(/<(?:link|script)\b[^>]*?\s(?:href|src)="([^"]+)"[^>]*>/gi)) {
    if (/^<link/i.test(m[0]) && !/rel="(?:stylesheet|modulepreload|preload)"/i.test(m[0])) continue;
    const url = new URL(m[1].replace(/&amp;/g, '&'), pageUrl);
    if (inScope(url)) found.add(url.href);
  }
  return [...found];
}

/** Fetch a page, save it and (best effort) the files it needs. */
async function savePage(pageUrl) {
  const url = new URL(pageUrl);
  if (!inScope(url)) return;
  const cache = await caches.open(CACHE);
  const res = await fetch(url.href, { cache: 'no-cache' });
  if (!res.ok || !(res.headers.get('content-type') || '').includes('text/html')) return;
  const html = await res.clone().text();
  await cache.put(pageKey(url), res);
  await Promise.allSettled(assetsOf(html, url.href).map((f) => cache.add(fresh(f))));
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    await savePage(HOME).catch(() => {});
    const cache = await caches.open(CACHE);
    await Promise.allSettled(EXTRA.map((f) => cache.add(fresh(f))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

// The page that registered the worker loaded before the worker existed; it asks to be saved (see index.html).
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'save-page' && typeof data.url === 'string') event.waitUntil(savePage(data.url).catch(() => {}));
});

/** The latest copy from the server, saved for offline; the saved copy only with no signal or no answer in WAIT_MS.
 *  A navigation request can't be copied with new options, so it is fetched again by its address. */
async function networkFirst(request, key) {
  const cache = await caches.open(CACHE);
  // A page that is somewhere else (/ja -> /ja/, or a site that moved): the browser refuses an answer that the worker
  // fetched through a redirect, so it gets the redirect itself ('manual') and goes there on its own.
  const redirect = request.mode === 'navigate' ? 'manual' : 'follow';
  const network = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin', redirect }).then((res) => {
    if (res.ok) cache.put(key, res.clone());
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, WAIT_MS));
  try {
    const res = await Promise.race([network, timeout]);
    if (res) return res;
  } catch {
    // no signal: fall through to the saved copy
  }
  const saved = await cache.match(key);
  if (saved) return saved;
  // Never saved: wait for the network. With no signal, a translated page can still open in English, at its own address.
  // (The browser keeps the #hash across the redirect.)
  return network.catch(async (error) => {
    const english = request.mode === 'navigate' && (await savedEnglish(cache, request.url));
    if (english) return Response.redirect(english, 302);
    throw error;
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!inScope(url)) return; // other websites, and other repos' sites on the same address: hands off

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, pageKey(url)));
    return;
  }
  if (!['style', 'script', 'font', 'manifest'].includes(request.destination)) return; // images, video: the browser's normal way
  event.respondWith(networkFirst(request, url.href)); // the query string counts (x.js?v=2 is not x.js?v=1)
});
