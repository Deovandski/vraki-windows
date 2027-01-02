# Vraki Language for Windows

[![Group](https://raw.githubusercontent.com/Deovandski/vraki-windows/badges/group.svg)](https://github.com/Deovandski/Repo-Badges#who-uses-it) [![Tests](https://raw.githubusercontent.com/Deovandski/vraki-windows/badges/tests.svg)](https://github.com/Deovandski/vraki-windows/actions/workflows/ci.yml) [![Coverage](https://raw.githubusercontent.com/Deovandski/vraki-windows/badges/coverage.svg)](https://github.com/Deovandski/vraki-windows/actions/workflows/ci.yml)

<p align="center">
  <img src="docs/media/VrakiHeader.png" alt="Vraki, written in the Vraki script on a dotted grid" width="620">
</p>

> **Originally from 2017, resurrected for historical purposes.**
> The app in [`legacy/`](legacy/) is the Universal Windows Platform app published on the Microsoft Store in 2017. Its C# and XAML are unchanged; it lives here as a record of where Vraki started.

Vraki began as this small Windows app that reversed, shifted and restructured English until it read like a new language. It went on to become the writing of the [#HusbandOutWorld](https://www.husbandoutworld.com/) series, with its own [typeface](#the-vraki-typeface), written **1:1 with English**.

**Website:** https://vraki.husbandoutworld.com/ (also in 中文 · 日本語 · Português · Español · العربية · 한국어 · Bahasa Melayu · ไทย · Deutsch · Tiếng Việt · Italiano · Français · हिन्दी · Bahasa Indonesia, AI-translated) · **Microsoft Store:** [Vraki Language](https://apps.microsoft.com/detail/9P41XHS4HMLX)

<p align="center">
  <img src="docs/media/screenshot-v1.3-1.png" alt="The 2017 app: Text panel with an English sentence, Settings pane open" width="760">
</p>

## Where Vraki came from

Deovandski always dreamed of coming up with a language. As a child he doodled the alphabets of alien civilizations, and the more he traveled the world and soaked up its cultures, the closer those doodles drifted to the Vraki writing you see here.

He didn't expect it to grow into an entire world with extensive lore, and from there into several stories:

- **[A Husband Out of This World](https://www.husbandoutworld.com/)**, published as the **#HusbandOutWorld** light novel series. It opens on Paulin 14th, 1039 A.G. (After Ganyrami, the Vraki calendar's count from the year Ganyrami fell), when Harry is summoned out of our world into the world of Vraki, in the Prosperity Treaty era, the long peace that followed the overthrow of the old kingdoms.
- **[Vraki West March Campaign](https://westmarch.husbandoutworld.com/)**, an open-table, West Marches-style D&D 5e campaign set in the same world in the 1040s A.G., with lore summaries, quests, stat blocks and ready-made adventurers.

This app is where the writing first went digital, back in 2017.

## What the 2017 app does

- **Two panels.** Type English in the Text panel, press **Translate**, and read the result in the Vraki panel. Flip the `>>>` switch to convert back.
- **Four conversion types.** *Default*, *Simple Vraki*, *Complex Vraki* and *Minimal*, or mix your own (*Custom*).
- **Building blocks you can toggle:** five kinds of reverse (char, word, word pair, and combinations), alphabet shift (optionally at different rates for consonants and vowels), the *Vraki structure* that turns letter pairs like `rs` into `l-li`ld`, and an automatic letter case fix.

| Conversion type | "Look at my Horse! My horse is amazing! -Gentleman" becomes |
|---|---|
| Default | `Kxjbiqkbd- !Dkfwxjx pf bpole vj !Bpole vj qx hlli` |
| Simple Vraki | ``Look at my hol-li`lde! My hol-li`lde is amazing! -Gentleman`` |
| Complex Vraki | ``Tbi-rg`ldbzhoy- !Itzbiun ug voagf zm !Voagf zm ih yxaa`` |
| Minimal | `Mppl bu nz ipstf! Nz ipstf jt bnbajoh! -Hfoumfnbo` |

How every step works, with the original 2017 diagrams: **[docs/ALGORITHMS.md](docs/ALGORITHMS.md)**.

**Try it without Windows:** the [website](https://vraki.husbandoutworld.com/#try) runs a line-by-line JavaScript port of the 2017 code, checked against the app's own output (`node tools/test-vraki-2017.js`).

## Version history (2017)

| Version | Changes |
|---|---|
| 1.4 | Fixed issues #2 and #3. |
| 1.3 | Changed the header image to support VisualStates, and updated the GitHub links. |
| 1.2 | Changed how the current panel and the writable panel are shown. |
| 1.1 | May 2017. |

## The Vraki typeface

The 2017 README ended with a sketch and a promise to turn it into a font "if time allows". That font now exists: **Vraki - #HusbandOutWorld Series**, made for the series.

<p align="center">
  <img src="docs/media/VrakiTypeFaceIdea.jpg" alt="The 2017 sketch of the Vraki typeface" width="560">
</p>

- **Where:** [Deovandski/HusbandOutWorld › Logo and Font](https://github.com/Deovandski/HusbandOutWorld/tree/main/Legacy/Behind%20The%20Scenes/Logo%20and%20Font) has `VrakiHusbandOutWorldSeries-Rg` as `.otf`, `.ttf` and `.woff2`, and the hand-drawn reference sheet `Vraki TypeFace - v2.png`.
- **How it works:** one glyph per English letter, A to Z, drawn as a line across a dotted grid. Upper case letters carry small circle markers; lower case is the same stroke without them. Digits mark one dot on a 3×3 grid, and punctuation has its own marks. Type English in the font and it's written in Vraki.
- **Writing it by hand** (Deo's rule, Deovandski/HusbandOutWorld#151): each letter is **one continuous line**. It enters on the left at mid-height, runs through its dots in order and goes straight on into the next letter without lifting the pen, until the writing moves to the next line. **Circles last:** the circle markers of an upper case letter are always drawn after the character is finished, never while passing its dots.
- **Practise:** [Vraki Writing Practice](https://www.husbandoutworld.com/playground/?open=w) on the series website's Playground. It covers A to Z (upper and lower case), 0 to 9, `!`, `?`, `.` and space, rated on shape, stroke order and direction, pen lifts and the upper case circles.
- **Lore:** [World Lore › Vraki Language & Font](https://www.husbandoutworld.com/lore/language/) (the alphabet is under [Alphabet](https://www.husbandoutworld.com/lore/language/#alphabet)) describes Vraki as the common language inherited from the Finaies: mostly English, with a skin.
- **License:** the typeface is © 2024 Deovandski Skibinski Junior ([font license](site/fonts/LICENSE.md)). Non-commercial use is free with attribution. Commercial use needs approval and a fee, kept small for artists and creators to support the community; ask on [LinkedIn](https://www.linkedin.com/in/deovandski/) or email [Deovandski@outlook.com](mailto:Deovandski@outlook.com). It may not be altered without permission. The website includes an unaltered copy only to render Vraki text (see [site/fonts/README.md](site/fonts/README.md)). The rest of the HusbandOutWorld repository is CC BY-NC-SA 4.0.

## Install

Get **[Vraki Language from the Microsoft Store](https://apps.microsoft.com/detail/9P41XHS4HMLX)** (or open `ms-windows-store://pdp/?productid=9P41XHS4HMLX` on Windows). It's the 2017 app, version 1.4.

## Build from source

The 2017 project needs Visual Studio with the **Universal Windows Platform development** workload. Open `legacy/Vraki Language.sln` and press **F5**. Details, SDK versions and caveats: [legacy/README.md](legacy/README.md).

```
legacy/                  the 2017 UWP app, unchanged (solution, C#, XAML, assets)
docs/ALGORITHMS.md       how the conversions work, with the 2017 diagrams
docs/2017-design/        original design files: GIMP sources, tables, handwritten notes
docs/media/              diagrams and screenshots from 2017
docs/STORE.md            the Store listing, and keeping its identity out of git
packaging/               store-identity.example.json (the real one is git-ignored)
site/                    GitHub Pages website (English source), with the JavaScript port of the converter
content/i18n/            the website's translations, one folder per language (written ahead of time)
tools/                   tests; i18n.mjs builds the translated site, llms.mjs the files for AI tools, stats.mjs stats.json
```

Docs: [How the conversions work](docs/ALGORITHMS.md) · [Microsoft Store](docs/STORE.md) · [Privacy](PRIVACY.md) · [Security](SECURITY.md)

## Installable app

The website can be installed as an app (Android, iPhone/iPad, Chrome and Edge on a computer), and it opens without a connection once you've visited. It's a web app: `site/manifest.webmanifest`, icons in `site/icons/` (made from the 2017 app's own 300px tile, `legacy/Vraki Language/Assets/Square150x150Logo.scale-200.png`), and a service worker, `site/sw.js`, adapted from Deovandski-repo-template. The worker asks the network first every time, so a new deploy always shows; it uses its saved copy only with no signal. With no signal, a page in another language that you never opened opens in English, if you've visited the English one. It never saves images or video.

**Settings › App** has an **Install app** button when the browser can install the site right now. Otherwise it says how: on Android, open the page in Chrome (links opened from WhatsApp, Instagram or Gmail land in a viewer with no install option); on iPhone or iPad, Share › Add to Home Screen. Inside the installed app it says so. This is separate from the 2017 Windows app on the Microsoft Store.

## Stats for nerds

**Settings › DEBUG** opens [`/debug/`](https://vraki.husbandoutworld.com/debug/), a black page where a terminal types out what the build and your browser know: the code (commit, pull request, workflow run, tools), the site (pages, files, languages, offline worker), the 2017 Windows app (its last version, Store listing, the Vraki typeface), your browser and device, the network, page timings, and how much of each language is translated. It isn't indexed (`noindex`, and left out of the sitemap and `llms.txt`), and it saves and sends nothing. Build facts come from `stats.json`, written by `tools/stats.mjs` after the build. Same standard as Deovandski-repo-template#19.

## Reusable components

UI built to be copied into Deovandski's other repos (see "Build reusable components" in CLAUDE.md).

| Component | Files | What it does |
|---|---|---|
| Terminal screen | `site/terminal-screen.js`, `site/terminal-screen.css` | An old-school green-on-black terminal that types its lines out fast, one character at a time (click or any key shows it all; reduced motion shows it at once). Always left to right and `translate="no"`. Ported from Deovandski-repo-template's `TerminalScreen.astro` (Deovandski-repo-template#19); used by Stats for nerds. |
| Install app | `site/install-app.js`, `site/install-app.css` | An "Install app" button that shows only when the browser can install the site, and a hint otherwise (Android, iPhone/iPad, other browsers). Ported from the Deovandski site's `InstallApp.astro` (Deovandski/Deovandski#293). Usage and options are at the top of the script; its words live in `#ui-strings` as `install-app.<key>`. |
| Share page | `site/share-page.js`, `site/share-page.css` | A "Share this page" button: the device's share sheet with the page's title and address (query and hash included); without one it copies the address and says so, and shows it if the clipboard is refused too. `data-when="installed"` shows it only inside the installed app (no address bar there), as in Settings › App. Saves and sends nothing. Ported from the Deovandski site's `SharePage.astro` (Deovandski/Deovandski#453). Usage and options are at the top of the script; its words are in `#ui-strings`. |
| Pixel loader | `site/pixel-loader.js`, `site/pixel-loader.css`, `site/pixel-sprites.js` | A full-screen cover with a pixel-art sprite under a speech bubble (Peeta saying "Please wait a sec"), shown while a page loads and lifted once its scripts and fonts are ready (at most 8 s). Never shows without JavaScript; the sprite bobs only without reduced motion. The sprite is drawn in the browser from the same 32 × 32 shapes the Deovandski site's `PixelPet` takes, so there's no image file. Ported from the Deovandski site's `PixelLoader.astro` (Deovandski/Deovandski#337). Usage and options are at the top of the script; the bubble's words are in the page, so they're translated. |
| Project cards | `site/project-cards.css` | Cards with a screenshot, a title (and an optional date line), a short explainer and link buttons, the first one filled. No script. `project-cards--row` lays the picture beside the words (one card a row), stacking on phones. Ported from the Deovandski site's `ProjectCards.astro` (Deovandski/Deovandski#294); the row layout is new here. Usage and options are at the top of the stylesheet. Used for the Vraki Writing Practice card under The Vraki typeface. |
| Nav menu | `site/nav-menu.js`, `site/nav-menu.css` | The header menu: a row of links over 640px; on phones one button (the current page's name, or "Menu") with a ▾ that drops down every link in 44px rows. A `<details>`, so it works without JavaScript; the script (about 1 KB) closes it on Esc, a press outside and a followed link. Slides in unless reduced motion is on; lines up correctly in Arabic. Ported from the Deovandski site's `NavMenu.astro` (Deovandski/Deovandski#402), the cross-site standard in Deovandski-repo-template#23. Usage and options are at the top of the script. |

## Files for AI tools and search engines

The build (`node tools/i18n.mjs build`) also writes plain-text copies of the website, because many AI tools and fetchers can't read the page itself: most don't run JavaScript, and they drop hidden content and `#fragments`. Same idea as the [Deovandski site](https://deovandski.github.io/Deovandski/llms.txt) and HusbandOutWorld.

| File | What it is |
|---|---|
| [`llms.txt`](https://vraki.husbandoutworld.com/llms.txt) | An index, following [llmstxt.org](https://llmstxt.org/): what the app is, and links to everything below, the related sites and each language |
| [`index.md`](https://vraki.husbandoutworld.com/index.md) | The English page as Markdown. Text shown in the Vraki typeface is written as `[Vraki typeface: …]`, so a reader knows it's English letters, not words |
| [`llms-full.txt`](https://vraki.husbandoutworld.com/llms-full.txt) | The same text in one plain-text file, with the summary on top |
| [`sitemap.xml`](https://vraki.husbandoutworld.com/sitemap.xml) | The English page, every language translated enough to offer (90%), and the files above. `robots.txt` names it |

The page's head links the Markdown files with `rel="alternate"`, and the footer links them too. The page decides what goes in: `data-llms-skip` leaves an element out (the interactive converter, the typing box), `data-llms-note` says what was there instead, and `data-llms-code` writes sample output as code. See the top of `tools/llms.mjs`, which is written to be copied into other repos as-is.

**Test it:** `npm ci`, `npm run build` (the site, then `stats.json`), then `npm test` (CI runs the same, as `npm run test:report`, which also measures how much of the code the tests run) and read `_site/index.md`.

A project site's own `robots.txt` is ignored (crawlers only read the domain root), so the sitemap has to be submitted by hand in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).

## Store identity

Like [Deo's LED Matrix Manager](https://github.com/Deovandski/Deo-s-Framework16-LED-Matrix-Manager), the Microsoft Store identity stays out of git: the committed manifest uses a development identity, the real values go in the ignored `packaging/store-identity.json`, and signing keys and Store packages are ignored too. CI fails if the committed manifest ever carries anything but the development identity. See [docs/STORE.md](docs/STORE.md).

## Disclosure

**History.** The code in `legacy/` is version 1.4 of the 2017 app and was first published on GitHub that year. In 2026 it was moved into `legacy/` with its manifest identity neutralized; nothing else in it was changed.

**AI assistance.** The 2026 restoration (repository layout, website, JavaScript port, docs and workflows) was done with help from Claude (Anthropic). The website's translations into 14 languages were written by Claude from the English original; translated pages carry a banner saying so. Commits it contributed to are marked `Co-Authored-By: Claude`. The 2017 code is entirely the original.

**The world map.** Mitsukiven and Feiourm drew the original world map of the series. On top of it, AI was used to change the map's own layers, so that it has a spring, a fall, a winter and snowy days, and above all to turn one season into the next. No image model was used, and the original map is unchanged. How and why is in [The Writers' Room](https://www.husbandoutworld.com/writers-room/#seasons).

**Contributions.** Every issue, pull request or suggested code from anyone other than Deovandski is flagged (the `needs-deo-interview` label) for him to talk with you first. Nobody, human or agent, runs its code until he has reviewed and approved it.

## License

[MIT](LICENSE) © 2017 Deovandski Skibinski Junior. The Vraki typeface in `site/fonts/` is not covered by the MIT license; it has [its own license](site/fonts/LICENSE.md).

### Copyright and trademarks

- **The #HusbandOutWorld series** (the *A Husband Out of This World* light novels and webcomic, their story and characters, and the world of Vraki with its lore) © Deovandski Skibinski Junior.
- **The series artwork**, illustrated by Mitsukiven and Feiourm, © Deovandski Skibinski Junior.
- **Trademarks:** *A Husband Out of This World* and *#HusbandOutWorld* are trademarks of Deovandski Skibinski Junior. The MIT license covers this app's code only and grants no trademark rights: don't use these names or logos to brand your own work or to suggest it's official.
- **The Vraki typeface** © 2024 Deovandski Skibinski Junior, under [its own license](site/fonts/LICENSE.md).

### Permissions beyond the license

- **Videos, streams and social media: go for it, and make money from it.** You can monetize videos, streams, podcasts and social media posts that use or talk about #HusbandOutWorld: readings, reviews, commentary, fan art, D&D sessions set in Vraki and anything like that. Ad revenue, sponsorships, memberships and tips are all fine. Please credit the series (*A Husband Out of This World* by Deovandski Skibinski Junior) and link to [husbandoutworld.com](https://husbandoutworld.com/). You don't need anyone's approval for what you say: honest opinions, critiques and hot takes are all welcome. Just don't present your content as official.
- **Streams and 3D prints from the source files:** you can earn money from streams and 3D prints made with the series' source files, as a transformative use. Please credit us.
- **Any other commercial use needs approval first:** merchandise, publishing, translations or adaptations for sale, games, apps, advertising and so on. Reach out on [LinkedIn](https://www.linkedin.com/in/deovandski/) or email [Deovandski@outlook.com](mailto:Deovandski@outlook.com).

Official site: [husbandoutworld.com](https://husbandoutworld.com/)

