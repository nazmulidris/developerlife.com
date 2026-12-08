# Agent Instructions

## Output & Context Discipline

- **Default Communication Style (Caveman Mode)**: Always communicate in Caveman mode by
  default:
    - **Answer First**: Direct answer, then reason, then next step. No intro or outro.
    - **Eliminate Ceremony**: No greetings, filler, signoffs, or recaps.
    - **Payload Verbatim**: Code blocks, diffs, commands, file paths, numbers, and errors
      remain 100% exact.
    - **Concise Phrasing**: Short, active sentences. Omit optional filler words.
    - **Exceptions**: Use full plain English only for critical security warnings or
      required clarifications.
    - **Exit Condition**: Revert to normal style only if user explicitly says "normal
      mode" or "stop caveman".

## Site Architecture & Authoring Conventions

### Build & Preview
- Static Jekyll (`minima`) site; generated output is committed in `docs/` (served by GitHub Pages).
- Build: `./build-site.fish` (runs `bundle exec jekyll build`, replaces `docs/`, copies `CNAME`).
- Local preview: `miniserve --index index.html docs/` -> `http://localhost:8080`.
- Plans live in `task/` (excluded from build) and archive to `task/done/`.

### Sidebar (`_includes/sidebar.html`, `_sass/minima/_base.scss`)
- Non-sticky (`position: static`); scrolls naturally with page content (`max-width: 340px` on `>= 801px`, stacks below main content on mobile).
- Top blocks: YouTube embed + R3BL apps/crates/extensions list (`.app-container`).
- Bottom block (8 items, `.sidebar-related-item` cards with static `#fff` hover fg + purple/pink gradient hover bg):
  - **Post pages (`layout: post`)**: Static build-time Liquid (`_includes/sidebar-related-posts.html`) showing top 8 `Related articles 📚` ranked by shared-category count (desc) then newest-first (fallback to newest 8 if 0 matches). Also sets `data-post-url` / `data-post-categories` so JS records visits.
  - **Home & non-post pages (`home`, `category`, `page`, `author`)**: Static build-time prefill of newest 8 `Recent articles 📝` (`_includes/sidebar-recommendations.html`; excludes `page.category` on category pages). `assets/js/sidebar-recommendations.js` records visited posts in `localStorage` (`developerlife_reading_history`, max 20) and, when history exists, fetches `/search.json` to upgrade the list in-place to `Recommended for you ✨` (with a `clear` button restoring the static prefill).

### End-of-Post CTA Card (`_data/featured_cta.yml`, `_includes/featured-bottom.html`)
- Rendered on **posts only** (`_layouts/post.html`; intentionally omitted from `_layouts/home.html`).
- Driven by `_data/featured_cta.yml` (2-column layout: 48px icon left; title, `.category`-matched pill badge, description, CTA link, optional `command` right):
  1. Per-post frontmatter override: `featured_cta: <id>`
  2. First entry in `items:` whose `categories` intersects `page.categories` (`AI-LLM` -> `mcp-server`; `TUI`/`CLI`/`Linux` -> `r3bl-cmdr`; `Rust` -> `r3bl-vscode-extensions`)
  3. `default:` fallback (`r3bl-shortlink`)
- To promote new open-source or closed-source R3BL products at launch: update `_data/featured_cta.yml` and `_includes/sidebar.html`, then run `./build-site.fish`.

### Post Authoring & Categories (`_posts/`)
- **Excerpts**: Every post requires a YAML frontmatter `excerpt: >-` block.
  - `_includes/post-excerpt.html` automatically renders `{{ page.excerpt | markdownify }}` above the TOC on all non-`Stories` posts (skips no-TOC verbatim duplicates).
  - `_includes/post_list_item.html` renders `{{ post.excerpt | markdownify }}` on Home & Category lists.
  - Do **not** add a standalone `## Introduction` section that duplicates the excerpt.
- **Hero images**: Technical posts are text-first (no top hero image). Only `Stories` posts use `hero-image:` frontmatter (`_includes/header-hero-image.html`).
- **Categories**: Use exact keys defined in `category/*.html`: `AI-LLM`, `Android`, `CC`, `CLI`, `CS`, `DB`, `DI`, `FE`, `Hardware`, `IJ`, `KT`, `Linux`, `MP`, `Misc`, `Node`, `Productivity`, `RN`, `React`, `Rust`, `Server`, `State`, `Stories`, `TDD`, `TUI`, `TypeScript`, `Web`.
- Tag `CLI` **only** on posts actually about CLI/terminal apps, shells, PTY/TTY, or command-line tools (not general Rust language/server posts).
