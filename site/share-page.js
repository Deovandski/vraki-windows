// Share page: a "Share this page" button (#21). It opens the device's share sheet with the page's title and address
// (navigator.share); where there is none (most desktop browsers) it copies the address instead and says so, and if the
// clipboard is refused too, it shows the address. Closing the share sheet says nothing. The address is the page as it
// is now, query and hash included, so whatever the page remembers there goes with it.
// Built for Settings › App: an installed app has no address bar, so this is the way to pass a page on.
//
// Ported from the Deovandski site's src/components/reusable/SharePage.astro (Deovandski/Deovandski#452, #453).
//
// Usage:
//   <link rel="stylesheet" href="share-page.css">
//   <div class="share-page" data-share-page data-when="installed" hidden>
//     <button type="button" class="share-page__btn"><svg …></svg><span>Share this page</span></button>
//     <p class="share-page__note" aria-live="polite"></p>
//   </div>
//   <div id="ui-strings" hidden>
//     <span data-k="share-page.copied">Link copied. Paste it anywhere.</span>
//     <span data-k="share-page.failed">Couldn’t share it here. The address is {url}</span>
//   </div>
//   <script src="share-page.js" defer></script>
//
// Options (data attributes on the [data-share-page] element):
//   data-when="always"|"installed"   "installed" shows it only inside the installed app (display-mode: standalone,
//                                    or iOS's home-screen app); start it with `hidden` so it never flashes. Default always.
//   data-strings="#ui-strings"       where its words live (default #ui-strings), as [data-k="share-page.<key>"], so the
//                                    site's translations reach them. A [data-k] inside the element itself wins.
//                                    The button's label is in its own HTML.
//
// Nothing is saved or sent: the share sheet and the clipboard are the browser's own, used only when the button is
// pressed. A real button; the line under it is read out when it changes (aria-live). No motion. Safe to use several
// times on one page.
(function () {
  "use strict";
  var mq = matchMedia("(display-mode: standalone)");
  var standalone = function () { return mq.matches || navigator.standalone === true; };

  document.querySelectorAll("[data-share-page]").forEach(function (root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";
    var btn = root.querySelector(".share-page__btn");
    var note = root.querySelector(".share-page__note");
    if (!btn) return;
    var msg = function (k) {
      var el = root.querySelector('[data-k="share-page.' + k + '"]') ||
        document.querySelector((root.dataset.strings || "#ui-strings") + ' [data-k="share-page.' + k + '"]');
      return el ? el.textContent : "";
    };
    var say = function (text) { if (note) note.textContent = text; };

    if (root.dataset.when === "installed") {
      var show = function () { root.hidden = !standalone(); };
      show();
      if (mq.addEventListener) mq.addEventListener("change", show);
    } else {
      root.hidden = false;
    }

    btn.addEventListener("click", function () {
      say("");
      var url = location.href;
      var data = { title: document.title, url: url };
      var copy = function () {
        var done = function () { say(msg("copied")); };
        var fail = function () { say(msg("failed").replace("{url}", url)); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fail);
        else fail();
      };
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
        navigator.share(data).catch(function (e) {
          if (e && e.name === "AbortError") return; // closed the share sheet: nothing to say
          copy();
        });
      } else {
        copy();
      }
    });
  });
})();
