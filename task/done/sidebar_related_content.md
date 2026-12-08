# Plan & Implementation Log: Sidebar Related Content, End-of-Post CTAs, and Post Layout Cleanup (`developerlife.com`)

**Status:** Done

## 1. Sidebar Related Content & Personalized Recommendations

- **Removed sticky sidebar (`position: static`)** in [`_sass/minima/_base.scss`](file:///home/nazmul/github/developerlife.com/_sass/minima/_base.scss) so the sidebar scrolls naturally with the page (no viewport clipping, no nested scrollbars).
- **Card styling** in [`_sass/minima/_base.scss`](file:///home/nazmul/github/developerlife.com/_sass/minima/_base.scss): translucent dark cards matching `.app-container` with purple/pink gradient hover, static `#fff` foreground text (subtle `:visited` dimming, no teal hover flash), and muted uppercase date + `#category` metadata eyebrows.
- **Post pages (`layout: post`)**:
  - Created [`_includes/sidebar-related-posts.html`](file:///home/nazmul/github/developerlife.com/_includes/sidebar-related-posts.html): pure build-time Liquid rendering top **8** `Related articles 📚` ranked by shared-category overlap (desc) + newest-first (falls back to newest 8 if 0 matches).
  - Removed duplicate bottom `_includes/related-posts.html` from [`_layouts/post.html`](file:///home/nazmul/github/developerlife.com/_layouts/post.html), deleted `_includes/related-posts.html`, and removed unused `.related-post-block` from [`_sass/styles.scss`](file:///home/nazmul/github/developerlife.com/_sass/styles.scss).
  - Attached `data-post-url` and `data-post-categories` on `<section class="sidebar">` so JS records visits to `localStorage` without touching post-page sidebar DOM.
- **Home & non-post pages (`home`, `category`, `page`, `author`)**:
  - Created [`_includes/sidebar-recommendations.html`](file:///home/nazmul/github/developerlife.com/_includes/sidebar-recommendations.html): statically prefills newest **8** `Recent articles 📝` at build time (excluding `page.category` on category pages) so the sidebar is never empty.
  - Created [`assets/js/sidebar-recommendations.js`](file:///home/nazmul/github/developerlife.com/assets/js/sidebar-recommendations.js): tracks reading history in `localStorage` (`developerlife_reading_history`, max 20 entries). When history exists on non-post pages, fetches `/search.json`, scores unread posts by recency-weighted category overlap, safely decodes HTML entities (`DOMParser`), swaps in **8** `Recommended for you ✨` cards, and exposes a `clear` button that wipes history and immediately restores the static prefill.

---

## 2. Category-Aware End-of-Post CTA Card & `CLI` Category Audit

- Removed buried `{% include featured-bottom.html %}` from [`_layouts/home.html`](file:///home/nazmul/github/developerlife.com/_layouts/home.html) (was sitting below all 133 posts with heavy iframe + MP4 videos).
- Created [`_data/featured_cta.yml`](file:///home/nazmul/github/developerlife.com/_data/featured_cta.yml) driving category-matched end-of-post CTAs (with optional per-post `featured_cta: <id>` override):
  - `AI-LLM` -> `r3bl-rust-analyzer-mcp-server` (`OPEN SOURCE · MCP SERVER`)
  - `TUI`, `CLI`, `Linux` -> `r3bl-cmdr` (`OPEN SOURCE · RUST TUI APPS`)
  - `Rust` -> `r3bl-vscode-extensions` (`OPEN SOURCE · IDE EXTENSION PACK`)
  - `default` -> `r3bl-shortlink` (`OPEN SOURCE · BROWSER EXTENSION`)
- Rewrote [`_includes/featured-bottom.html`](file:///home/nazmul/github/developerlife.com/_includes/featured-bottom.html) and styled `.featured-cta-card` in [`_sass/styles.scss`](file:///home/nazmul/github/developerlife.com/_sass/styles.scss): 2-column layout (48px product icon left; title, `.category`-matched green/teal pill badge, description, CTA button, and optional `cargo install` command right; zero video/iframe bloat).
- Audited all 31 posts tagged `CLI` and removed boilerplate `CLI` category from 20 non-CLI posts (leaving 11 genuine `CLI` posts).

---

## 3. Hero Image Cleanup, Post Excerpts & Duplicate Intro Removal

- **Hero images**: Stripped top hero images from 85 technical posts (12 non-Stories `hero-image:` frontmatter lines + 73 leading `<img class="post-hero-image" .../>` lines above TOC). Preserved all **11 `Stories`** hero images (via [`_includes/header-hero-image.html`](file:///home/nazmul/github/developerlife.com/_includes/header-hero-image.html)) and both mid-article diagrams in [`_posts/2022-02-24-rust-non-binary-tree.md`](file:///home/nazmul/github/developerlife.com/_posts/2022-02-24-rust-non-binary-tree.md).
- **Shortlink post cleanup**: Removed outdated `"Next steps: Contribute to the Shortlink project"` section and its TOC entry from [`_posts/2023-08-11-chrome-extension-shortlink.md`](file:///home/nazmul/github/developerlife.com/_posts/2023-08-11-chrome-extension-shortlink.md).
- **Post excerpts**:
  - Created [`_includes/post-excerpt.html`](file:///home/nazmul/github/developerlife.com/_includes/post-excerpt.html) and included it in [`_layouts/post.html`](file:///home/nazmul/github/developerlife.com/_layouts/post.html) right above the TOC, rendering `{{ page.excerpt | markdownify }}` in full body typography (skips `Stories` and verbatim no-TOC duplicates).
  - Removed exact-duplicate `## Introduction` sections (and `- [Introduction](#introduction)` TOC entries) from 10 posts (preserving inline backticks in `2024-08-20-tty-linux-async-rust.md`).
  - Updated [`_includes/post_list_item.html`](file:///home/nazmul/github/developerlife.com/_includes/post_list_item.html) to render `{{ post.excerpt | markdownify }}` inside `.post-list-excerpt` so inline code and formatting render properly on Home and Category pages too.

---

## 4. Verification

- Built cleanly into `docs/` via `./build-site.fish` (zero Liquid/Sass warnings or errors; `node --check` passed on `assets/js/sidebar-recommendations.js`).
- Verified across Home, Category, Static, Story, and multi-category Post pages in local browser via `miniserve --index index.html docs/`.
