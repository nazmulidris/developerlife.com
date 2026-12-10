# Plan: Consolidate Site Fonts on `Iosevka Term Web`, Unify Inline SVGs & Drop `minima` Gem (`developerlife.com`)

**Status:** Done

## 1. Drop `minima` Gem Dependency
- Replace `gem "minima"` in `Gemfile` with explicit `gem "jekyll-feed"` and `gem "jekyll-seo-tag"` (both already installed in `Gemfile.lock`), and update `Gemfile.lock` via `bundle lock --local`.
- Remove `theme: minima` from `_config.yml` and add `- jekyll-seo-tag` under `plugins:`.
- Remove unused `site.disqus.shortname` / `disqus_comments.html` block from `_layouts/post.html`.

## 2. Fix `Iosevka Term Web` `@font-face` & Sass Cleanup
- `_sass/fonts.scss`:
  - Remove all commented-out legacy `@font-face` blocks (`Gotham Bold`, `Monocraft`, `Victor Mono`, `Spline Sans`, `JetBrains Mono`, `Fira Mono`, `Helvetica Neue`, `Mabry Pro`, `Ndot-55`, `webfont-iosevka`).
  - Fix `.woff2` declarations from `format("woff")` -> `format("woff2")`.
  - Fix invalid `font-style: bold;` -> `font-style: normal;`.
  - Add `font-display: swap;` across 5 faces from `assets/webfont-iosevka-term/woff2/`:
    - `400 normal` -> `iosevka-term-regular.woff2`
    - `500 normal` -> `iosevka-term-medium.woff2`
    - `700 normal` -> `iosevka-term-bold.woff2`
    - `400 italic` -> `iosevka-term-italic.woff2`
    - `700 italic` -> `iosevka-term-bolditalic.woff2`
- `_sass/minima/_base.scss`:
  - Export `:root` CSS custom properties (`--font-base`, `--font-heading`, `--font-special-heading`, `--font-code`) derived from `globals.*`.
  - Replace all 4 hardcoded `"Victor Mono Bold"` / `"JetbrainsMono-*"` rules (`.p-tag`, `.sidebar-h3 code`, `.sidebar-clear-btn`, `.sidebar-related-meta`) with `globals.$codeFontFamily`.
  - Add `.inline-icon` styling alongside `.svg-icon` (`display: inline-block; width: 1em; height: 1em; vertical-align: -0.125em; fill: currentColor;`).
- `_sass/kbd.scss`: simplify duplicate 3-var list to `globals.$codeFontFamily`.
- `_sass/footer.scss`: remove commented-out `font-family` lines.

## 3. Wire Mermaid & `about-me.md` to CSS Globals
- `_includes/mermaid.html`: replace `fontFamily: "Fira Code"` with `getComputedStyle(document.documentElement).getPropertyValue("--font-code").trim() || "monospace"`.
- `about-me.md` + `_sass/styles.scss`: replace inline `<pre>/<span style="... font-family: monospace ...">` with `.ascii-art-banner` class using `font-family: globals.$codeFontFamily`, `overflow: visible`, and `span { vertical-align: top; }` (prevents global `pre { overflow-x: auto }` from triggering a vertical scrollbar).

## 4. Unify All Icons into `_includes/icons/*.svg` (Purge Font Awesome CDN + `minima-social-icons.svg`)
- Create 15 standalone inline SVGs in `_includes/icons/`:
  - Inline text icons (`.inline-icon`): `heart.svg`, `code.svg`, `terminal.svg`, `coffee.svg`, `exclamation-circle.svg`, `long-arrow-alt-down.svg`, `arrows-alt-v.svg`, `arrows-alt-h.svg`
  - Social/UI icons (`.svg-icon`, extracted from `assets/minima-social-icons.svg`): `email.svg`, `youtube.svg`, `linkedin.svg`, `dribbble.svg`, `rss.svg`, `menu.svg`
  - Shared icon: `github.svg` (accepts `class="{{ include.class | default: 'inline-icon' }}"`)
- Replace `<i class="fas/fab ...">` with `{% include icons/<name>.svg %}` in `_includes/bio.html`, `_posts/2018-08-15-introduction-to-vue.md`, `_posts/2018-08-22-vue-vueitfy-webpack.md`, and `_posts/2017-11-15-flexbox-building-a-navigation-bar-part-2-2.md` (sync TOC anchor for the Chrome heading).
- Replace `<svg class="svg-icon"><use xlink:href="...minima-social-icons.svg#..."></svg>` in `_includes/header.html`, `_includes/rss_footer.html`, and `_includes/post_title_social.html`.
- Remove Font Awesome `<link>` from `_includes/head.html`.
- Delete `assets/minima-social-icons.svg`.

## 5. Purge Unused Font Asset Files
- Delete 10 unused font dirs in `assets/`: `firamono`, `gothambold`, `helveticaneue`, `jetbrainsmono`, `maybry_pro`, `monocraft`, `ntypefont`, `spline_sans_mono`, `victor_mono`, `webfont-iosevka`.
- Delete `assets/webfont-iosevka-term/ttf/` (330 MB) and `assets/webfont-iosevka-term/iosevka-term.css`.
- Keep `assets/webfont-iosevka-term/woff2/` (51 MB).

## 6. Build & Verify
- Ran `./build-site.fish` (1.732s, zero warnings/errors).
- Verified `docs/assets/main.css` and `docs/` have zero `Victor Mono`, `JetbrainsMono`, `Fira Code`, `format("woff")`, `font-style:bold`, `fontawesome`, or `minima-social-icons.svg` references.
- Verified `docs/` size dropped **895 MB -> 179 MB**.
- Manually verified locally via `miniserve --index index.html docs/` (sidebar cards, bio/social/menu/RSS icons, `/about-me/` ASCII banner, Flexbox arrows + Chrome heading/TOC link, Vue GitHub link icon).
- Archived to `task/done/task_fix_font_inconsistency.md`.
