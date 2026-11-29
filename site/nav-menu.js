/*
 * Nav menu (#19): closes a menu's drop-down on Esc (focus goes back to its button), on a press outside it, and when a
 * link inside is followed (so the Back button doesn't come back to an open menu). The menu itself opens and closes
 * without this script: it's a <details>. Styles and theming are in nav-menu.css.
 *
 * Ported from the Deovandski site's NavMenu.astro (Deovandski/Deovandski#402), the cross-site header standard
 * (Deovandski/Deovandski-repo-template#23).
 *
 * Usage: the same links twice, a row for wide screens and a list for phones (only one shows at a time, and the hidden
 * one is display: none). On this site the page writes the row and the build fills the list from it
 * (<ul class="navmenu__list" data-copy-from=".navmenu__row"></ul>, fillCopies() in tools/i18n.mjs); written out:
 *
 *   <nav class="navmenu" aria-label="Main" data-navmenu>
 *     <ul class="navmenu__row">
 *       <li><a href="./" aria-current="page">Home</a></li>
 *       <li><a href="contact/">Contact</a></li>
 *     </ul>
 *     <details class="navmenu__drop">
 *       <summary><span class="navmenu__here">Home</span><span class="navmenu__caret" aria-hidden="true">▾</span></summary>
 *       <ul class="navmenu__list">
 *         <li><a href="./" aria-current="page">Home</a></li>
 *         <li><a href="contact/">Contact</a></li>
 *       </ul>
 *     </details>
 *   </nav>
 *   <script src="nav-menu.js" defer></script>
 *
 * Options (in the HTML):
 *   aria-current="page"   on the current page's links. Its label is the button's text (.navmenu__here);
 *                         with no current page, the button says "Menu" (or whatever the page writes there).
 *   aria-label            the menu's name for screen readers.
 * All its words are in the page, so the site's translations reach them. Several menus on one page work: each one only
 * touches its own drop-down. No scroll or resize listeners: the 640px breakpoint in CSS does the switch.
 */
(function () {
  document.querySelectorAll('[data-navmenu]').forEach(function (nav) {
    var drop = nav.querySelector('.navmenu__drop');
    if (!drop) return;
    function close() { drop.open = false; }
    document.addEventListener('pointerdown', function (e) {
      if (drop.open && !drop.contains(e.target)) close();
    });
    drop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drop.open) {
        close();
        var summary = drop.querySelector('summary');
        if (summary) summary.focus();
      }
    });
    drop.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    addEventListener('pageshow', close);
  });
})();
