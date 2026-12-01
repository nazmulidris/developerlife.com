# Plan: Standardize YAML Frontmatter `excerpt` to `>-` & Fix Search Index Glued Words

## 1. Objective & Root Cause

Convert all `excerpt: |` (YAML literal block scalar) frontmatter fields across
[`developerlife.com`](file:///home/nazmul/github/developerlife.com) to `excerpt: >-`
(YAML folded block scalar with strip chomping), harden `search.json` with
`normalize_whitespace | jsonify`, exclude `task/` from Jekyll builds in `_config.yml`,
rebuild the Jekyll site, and verify rendered HTML, search index, RSS feed, and SEO
metadata.

### Why This Matters (Real Bugs Discovered)

Currently, **131 posts** in `_posts/` use `excerpt: |`, which preserves literal `\n`
characters at every wrapped line and appends a trailing `\n`.

1. **Broken Client-Side Search — Glued Words (`docs/search.json`):**
   [`search.json`](file:///home/nazmul/github/developerlife.com/search.json#L12) renders
   each post excerpt on line 12 using:
   ```liquid
   "excerpt" : "{{post.excerpt | strip_html | strip_newlines | escape }}"
   ```
   Liquid's `strip_newlines` **deletes** `\n` without inserting a space. As a result, all
   **112 multi-line `excerpt: |` posts** currently have words glued together in
   `docs/search.json`, breaking search queries for those words. Real examples observed in
   `docs/search.json`:
   - `Ifmutable`, `Rust&#39;score`, `Non-LexicalLifetimes`, `illegalconcurrent`
     (`2026-09-25-rust-reborrowing.md`)
   - `thedifferences`, `leveragingcontiguous`
     (`2026-07-14-build-high-performance-flat-2d-arrays-in-rust.md`)
   - `terminalcontrol`, `standardprocess`, `andinheriting`, `cloned`
     (`2025-08-10-pty-rust-osc-seq.md`)
   - `doublesroughly`, `thatruns`, `Big-Oanalysis`, `accountsfor`
     (`2025-05-19-rust-mem-latency.md`)
   - `something amazing- react-sketchapp.`
     (`2017-04-28-painting-with-code-review-of-airbnbs-react-sketch-app.md`)

2. **Broken Client-Side Search — HTML Entities Instead of JSON Escaping (`docs/search.json`):**
   In [`_includes/search.html`](file:///home/nazmul/github/developerlife.com/_includes/search.html#L21-L22)
   and [`search-script.js`](file:///home/nazmul/github/developerlife.com/search-script.js#L6),
   `excerpt` is **never injected into `innerHTML`** (only `{url}`, `{title}`, `{date}`,
   and `{author}` are rendered) — it is only matched in memory via `indexOf` on
   `JSON.parse(responseText)`. Because `search.json` uses Liquid's HTML `escape` filter
   instead of Jekyll's `jsonify` filter:
   - Queries containing `'`, `"`, or `&` fail to match `excerpt` across **26 posts** (`22`
     with `'`, `4` with `"`, `2` with `&` — e.g., `Rust's`, `can't`, `&mut self`, and
     `"pausing a borrow"` fail against `Rust&#39;s`, `&amp;mut self`, and `&quot;...&quot;`).
   - `escape` does **not** escape backslashes (`\`), so any future excerpt containing `\`
     would emit invalid JSON and break site-wide search completely.

3. **Broken SEO `<meta name="description">` on Leading-Hyphen Wrap:**
   In [`docs/2017/04/28/painting-with-code-review-of-airbnbs-react-sketch-app/index.html`](file:///home/nazmul/github/developerlife.com/docs/2017/04/28/painting-with-code-review-of-airbnbs-react-sketch-app/index.html#L9-L10),
   `jekyll-seo-tag` runs `markdownify | strip_html` on `excerpt`, which parsed
   `\n- react-sketchapp` as a Markdown `<ul><li>` list and silently dropped the `-`
   (`"something amazing react-sketchapp"`).

4. **Why `excerpt: >-` Is the Right Frontmatter Fix:**
   - **Folds single line breaks into spaces** and **strips the trailing newline**,
     producing a clean single-line string at YAML parse time.
   - **Safe against YAML syntax characters**: colons followed by spaces (`: `), quotes
     (`"`), and backticks (`` ` ``) never trigger YAML mapping-value parse errors.
   - **Prettier-friendly**: Prettier preserves `>-` while wrapping prose cleanly.
   - **Zero multi-paragraph excerpts**: Audited all 138 frontmatter files — **0 posts**
     contain intentional blank-line paragraph breaks (`\n\n`) inside `excerpt`.

---

## 2. Complete Repository Audit & Scope

Full scan of all **141 markdown files** (**138** with YAML frontmatter; **0** current YAML
syntax errors, **0** duplicate keys, **0** CRLF files):

| Category | Count | Action |
| :--- | ---: | :--- |
| `_posts/*.md` using `excerpt: \|` (multi-line) | 112 | Convert `excerpt: \|` → `excerpt: >-` (trim trailing spaces & collapse internal double spaces on excerpt lines) |
| `_posts/*.md` using `excerpt: \|` (single-line) | 19 | Convert `excerpt: \|` → `excerpt: >-` (removes trailing `\n` & standardizes style) |
| `_posts/2026-08-22-to-async-or-not-to-async-rust-mcp-server.md` (multi-line double-quoted `excerpt:\n    "..."`) | 1 | Standardize to `excerpt: >-` (remove wrapping quotes) for 100% consistency across multi-line post excerpts |
| Single-line plain `excerpt:` (`about-me.md`, `about-site.md`, `_posts/2000-09-20-introduction-to-threads.md`) | 3 | Leave unchanged (already clean single-line strings with no `: ` or `\n`) |
| No `excerpt:` key (`index.md`, `_authors/nadiaidris.md`, `_authors/nazmulidris.md`) | 3 | Leave unchanged |
| [`search.json`](file:///home/nazmul/github/developerlife.com/search.json#L12) | 1 | Replace `"{{post.excerpt \| strip_html \| strip_newlines \| escape }}"` with `{{ post.excerpt \| strip_html \| normalize_whitespace \| jsonify }}` |
| [`_config.yml`](file:///home/nazmul/github/developerlife.com/_config.yml#L52-L57) | 1 | Add `task` to `exclude:` so internal task plans are not published to `docs/task/` or drifted when archived to `task/done/` |

**Total files to edit:** **132 markdown posts** (131 `excerpt: |` + 1 multi-line quoted)
+ **`search.json`** + **`_config.yml`** (+ regenerated `docs/` output from
`./build-site.fish`).

---

## 3. Known Edge Cases (Handle Explicitly)

### A. Trailing & Mid-Line Extra Spaces on `excerpt` Lines (18 + 2 Posts)

When converting `|` → `>-`, YAML folds each newline into a space. A line that already ends
with a trailing space (`"foo \nbar"`) would become a **double space** (`"foo  bar"`). In
addition, **2 posts** already contain mid-line double spaces inside `excerpt`.

For every line inside an updated `excerpt` block, preserve leading indentation, strip
trailing whitespace (`rstrip()`), and collapse runs of 2+ internal spaces
(`re.sub(r"  +", " ", content)` after leading indentation):

- **18 posts with trailing spaces on `excerpt` lines:**
  1. `_posts/1998-12-1-xml-and-java-tutorial-part-1.md`
  2. `_posts/2000-09-20-advanced-threads.md`
  3. `_posts/2007-01-08-creating-multi-threaded-swing-apps-that-consume-web-services.md`
  4. `_posts/2007-06-10-how-to-use-glass-pane-for-animation-swingx-and-timingframework.md`
  5. `_posts/2007-09-24-how-to-use-the-animatedtransition-api-swingx-and-timingframework.md`
  6. `_posts/2008-02-02-swingx-tutorial-busy-label-jxbusylabel.md`
  7. `_posts/2008-06-04-how-to-build-a-service-enabled-android-app-part-23-networking.md`
  8. `_posts/2008-07-15-android-app-lifecycle-activity-intent-and-service-draft.md`
  9. `_posts/2008-07-29-android-tablelayout.md`
  10. `_posts/2008-08-04-android-linearlayout.md`
  11. `_posts/2008-08-04-android-listview.md`
  12. `_posts/2018-10-21-dagger2-and-kotlin.md`
  13. `_posts/2018-10-21-kotlin-testing-setup.md`
  14. `_posts/2019-03-30-algorithms-in-kotlin-8.md`
  15. `_posts/2019-07-06-starter-project-typescript-karma-jasmine-webpack.md`
  16. `_posts/2020-07-15-non-capturing-lambda-problems.md`
  17. `_posts/2021-03-09-mechanical-keyboard-review.md`
  18. `_posts/2021-07-02-nodejs-typescript-handbook.md`

- **2 posts with existing mid-line double spaces inside `excerpt`:**
  1. [`_posts/2008-07-16-android-xml-view-inflation.md`](file:///home/nazmul/github/developerlife.com/_posts/2008-07-16-android-xml-view-inflation.md#L6) (`"this is  useful"`)
  2. [`_posts/2024-07-16-pin-box-dynamic-duo.md`](file:///home/nazmul/github/developerlife.com/_posts/2024-07-16-pin-box-dynamic-duo.md#L9) (`"demonstrate  the"`)

### B. Leading Hyphen in `excerpt` Block

- [`_posts/2017-04-28-painting-with-code-review-of-airbnbs-react-sketch-app.md`](file:///home/nazmul/github/developerlife.com/_posts/2017-04-28-painting-with-code-review-of-airbnbs-react-sketch-app.md#L4-L8):
  ```yaml
  excerpt: |
    Design engineering is becoming a thing. Airbnb has created something amazing
    - react-sketchapp. This library can generate Sketch artifacts using Javascript and
  ```
  With `excerpt: >-`, YAML folds this cleanly into
  `"...something amazing - react-sketchapp. This library..."` (confirm in `docs/index.html`,
  `docs/2017/04/28/painting-with-code-review-of-airbnbs-react-sketch-app/index.html`
  `<meta name="description">`, and `docs/search.json` after rebuild).

### C. Indentation Uniformity

In YAML folded block scalars (`>-`), lines indented deeper than the block's base
indentation are treated as "more-indented" and are **not** folded. Audited under both
Python `PyYAML` and Ruby `Psych 5.2.2`: **0 posts** have mixed indentation or tabs inside
`excerpt` blocks; re-verify after editing.

---

## 4. Implementation Steps

### Phase 1: Pre-Flight Baseline Check

- [x] Confirm clean git working tree (only untracked `?? task/fix-yaml-frontmatter.md`
  expected):
  ```bash
  git status
  ```
- [x] Snapshot baseline `excerpt` values from all `_posts/*.md` (normalized with
  `" ".join(val.split())`) into `/tmp/devlife-baseline-excerpts.json` so Phase 4 can prove
  **zero words were dropped, altered, or corrupted** across all 133 posts:
  ```bash
  python3 -c '
  import glob, json, yaml
  out = {}
  for p in sorted(glob.glob("_posts/*.md")):
      lines = open(p, encoding="utf-8").read().splitlines()
      end = next(i for i in range(1, len(lines)) if lines[i].strip() in ("---", "..."))
      data = yaml.safe_load("\n".join(lines[1:end]))
      if "excerpt" in data and isinstance(data["excerpt"], str):
          out[p] = " ".join(data["excerpt"].split())
  json.dump(out, open("/tmp/devlife-baseline-excerpts.json", "w"), indent=2, sort_keys=True)
  print(f"Saved baseline for {len(out)} posts")
  '
  ```

### Phase 2: Update YAML Frontmatter in Target Posts

- [x] Update all **131** `_posts/*.md` files with `excerpt: |` → `excerpt: >-`:
  - Only modify the `excerpt: |` header line inside the YAML frontmatter block (`---` ...
    `---`), strip trailing whitespace on lines belonging to that `excerpt` block, and
    collapse internal runs of 2+ spaces (`re.sub(r"  +", " ", content)` after leading
    indentation) to normalize the 2 mid-line double-space posts.
  - Preserve each file's existing indentation (2-space or 4-space), line endings, body
    content, TOC comments, and all other frontmatter keys byte-for-byte.
- [x] Update [`_posts/2026-08-22-to-async-or-not-to-async-rust-mcp-server.md`](file:///home/nazmul/github/developerlife.com/_posts/2026-08-22-to-async-or-not-to-async-rust-mcp-server.md#L5-L11):
  - Change:
    ```yaml
    excerpt:
        "When I/O is involved, Rustaceans often instinctively reach for Tokio. While Tokio is
        a fantastic tool for the right use cases, it should not be used indiscriminately for
        every I/O based use case. This article explores why Tokio was deliberately omitted in
        r3bl-rust-analyzer-mcp-server in favor of a simple, synchronous 3-thread pipeline over
        stdio. It is a deep dive into architectural trade-offs, async-by-default dogma, and
        fit-for-purpose architecture."
    ```
  - To:
    ```yaml
    excerpt: >-
        When I/O is involved, Rustaceans often instinctively reach for Tokio. While Tokio is
        a fantastic tool for the right use cases, it should not be used indiscriminately for
        every I/O based use case. This article explores why Tokio was deliberately omitted in
        r3bl-rust-analyzer-mcp-server in favor of a simple, synchronous 3-thread pipeline over
        stdio. It is a deep dive into architectural trade-offs, async-by-default dogma, and
        fit-for-purpose architecture.
    ```

### Phase 3: Harden `search.json` & Exclude `task/` in `_config.yml`

- [x] Edit [`search.json`](file:///home/nazmul/github/developerlife.com/search.json#L12) line 12:
  - Replace:
    ```liquid
          "excerpt" : "{{post.excerpt | strip_html | strip_newlines | escape }}"
    ```
  - With (note: no outer quotes around `jsonify`, which outputs a complete JSON string
    literal):
    ```liquid
          "excerpt"  : {{ post.excerpt | strip_html | normalize_whitespace | jsonify }}
    ```
  - Rationale:
    1. `normalize_whitespace` collapses any run of whitespace/newlines into a single space
       (defense-in-depth if any future post uses `excerpt: |` or auto-generated HTML
       excerpts).
    2. `jsonify` produces spec-valid JSON (escaping `"`, `\`, and control characters)
       without HTML-encoding `'`, `"`, or `&` into `&#39;`, `&quot;`, `&amp;` — fixing
       client-side `indexOf` search matching across 26 posts. (`title` and `author` keep
       `escape` because they are injected into `innerHTML` in `_includes/search.html`.)
- [x] Edit [`_config.yml`](file:///home/nazmul/github/developerlife.com/_config.yml#L52-L57)
  `exclude:` list to add `- task`:
  ```yaml
  exclude:
  - Gemfile
  - Gemfile.lock
  - LICENSE
  - README.md
  - CNAME
  - task
  ```
  - Rationale: Prevents internal task plans (`task/` and `task/done/`) from being copied
    into `docs/task/` during `./build-site.fish` and eliminates `docs/task/` drift when
    moving completed plans in Phase 6.

### Phase 4: Pre-Build Frontmatter & Content-Preservation Audit

- [x] Run comprehensive Python verification script checking every markdown file in the repo:
  ```bash
  python3 -c '
  import glob, json, os, re, yaml

  baseline = json.load(open("/tmp/devlife-baseline-excerpts.json"))
  skip_dirs = {".git", "node_modules", "_site", "docs", ".jekyll-cache", "vendor"}
  errors = []
  checked = 0

  for dirpath, dirnames, filenames in os.walk("."):
      dirnames[:] = [d for d in dirnames if d not in skip_dirs]
      for fn in sorted(filenames):
          if not fn.endswith((".md", ".markdown")):
              continue
          p = os.path.relpath(os.path.join(dirpath, fn), ".")
          lines = open(p, encoding="utf-8").read().splitlines()
          if not lines or lines[0].strip() != "---":
              continue
          end = next((i for i in range(1, len(lines)) if lines[i].strip() in ("---", "...")), None)
          if end is None:
              errors.append((p, "Unclosed frontmatter"))
              continue
          checked += 1
          fm_lines = lines[1:end]
          if any(re.match(r"^excerpt:\s*\|", l) for l in fm_lines):
              errors.append((p, "Still uses excerpt: |"))
          try:
              data = yaml.safe_load("\n".join(fm_lines))
          except Exception as e:
              errors.append((p, f"YAML parse error: {e}"))
              continue
          ex = data.get("excerpt") if isinstance(data, dict) else None
          if isinstance(ex, str):
              if "\n" in ex:
                  errors.append((p, f"excerpt still contains newline: {ex!r}"))
              if "  " in ex:
                  errors.append((p, f"excerpt contains double space: {ex!r}"))
              if p in baseline and " ".join(ex.split()) != baseline[p]:
                  errors.append((p, f"excerpt text drifted!\n  before: {baseline[p]}\n  after:  {ex}"))

  print(f"Verified {checked} frontmatter files. Errors: {len(errors)}")
  for p, e in errors:
      print(f"  ERROR {p}: {e}")
  assert not errors, "Validation failed!"
  '
  ```
- [x] Verify under Ruby `Psych` (the YAML parser used by Jekyll) as well:
  ```bash
  ruby -ryaml -rdate -rtime -e '
  Dir.glob("_posts/*.md").sort.each do |p|
    lines = File.read(p, encoding: "UTF-8").lines(chomp: true)
    end_idx = (1...lines.length).find { |i| ["---", "..."].include?(lines[i].strip) }
    data = YAML.safe_load(lines[1...end_idx].join("\n"), permitted_classes: [Time, Date])
    ex = data["excerpt"]
    raise "#{p}: bad excerpt #{ex.inspect}" if ex.is_a?(String) && (ex.include?("\n") || ex.include?("  "))
  end
  puts "Ruby Psych verified all #{Dir.glob("_posts/*.md").size} posts!"
  '
  ```
- [x] Audit `git diff _posts/ search.json _config.yml`:
  - Verify `git diff --stat _posts/` shows exactly 132 changed files and only frontmatter
    `excerpt` lines changed (no body/TOC/other-key collateral edits).

### Phase 5: Rebuild the Jekyll Site & Verify Generated Output

- [x] Ensure Ruby gems are installed, then run the site build script:
  ```fish
  bundle check; or bundle install
  ./build-site.fish
  ```
  *(Note: `build-site.fish` runs `trash-empty -f` if `/usr/bin/trash` exists, runs
  `bundle exec jekyll build`, replaces `docs/` with `_site/`, and copies `CNAME`.)*
- [x] Verify `docs/task` was excluded from the build output:
  ```bash
  test ! -e docs/task && echo "Confirmed: docs/task excluded"
  ```
- [x] Verify generated `docs/search.json`:
  - Valid JSON syntax:
    ```bash
    python3 -m json.tool docs/search.json > /dev/null && echo "search.json valid JSON"
    ```
  - Zero glued-word regressions, zero HTML-entity leaks in `excerpt`, and expected plain
    tokens present:
    ```bash
    python3 -c '
    import json
    data = json.load(open("docs/search.json", encoding="utf-8"))
    print(f"Total search entries: {len(data)}")
    bad_tokens = ["Ifmutable", "Rust&#39;score", "Rust\x27score", "Non-LexicalLifetimes",
                  "illegalconcurrent", "thedifferences", "terminalcontrol",
                  "doublesroughly", "Big-Oanalysis", "amazing- react-sketchapp",
                  "&amp;", "&#39;", "&quot;"]
    for item in data:
        url, ex = item["url"], item["excerpt"]
        found = [t for t in bad_tokens if t in ex]
        assert not found, f"{url} has bad tokens {found}: {ex!r}"
        assert "  " not in ex and "\n" not in ex, f"Whitespace issue in {url}: {ex!r}"
    by_url = {item["url"]: item["excerpt"] for item in data}
    assert "`&mut self`" in by_url["/2026/09/25/rust-reborrowing/"]
    assert "Rust\x27s core" in by_url["/2026/09/25/rust-reborrowing/"]
    assert "\"pausing a borrow\"" in by_url["/2026/09/25/rust-reborrowing/"]
    assert "something amazing - react-sketchapp." in by_url["/2017/04/28/painting-with-code-review-of-airbnbs-react-sketch-app/"]
    for item in data[:5]:
        print("OK:", item["title"], "->", item["excerpt"][:110])
    '
    ```
- [x] Verify generated `docs/feed.xml` is well-formed XML:
  ```bash
  python3 -c '
  import xml.etree.ElementTree as ET
  root = ET.parse("docs/feed.xml").getroot()
  print("feed.xml valid XML, root tag:", root.tag)
  '
  ```
- [x] Verify rendered HTML & SEO metadata:
  - Spot-check `docs/index.html` around `react-sketchapp`, `pin-box-dynamic-duo`, and
    recent posts to confirm excerpts have clean spacing (no glued words or double spaces).
  - Spot-check `<meta name="description">`, `og:description`, and JSON-LD `description` in
    both `docs/2026/09/25/rust-reborrowing/index.html` and
    `docs/2017/04/28/painting-with-code-review-of-airbnbs-react-sketch-app/index.html`
    (confirm `"something amazing - react-sketchapp"` preserves its hyphen).
- [x] Local smoke test in browser:
  - Serve `docs/` locally (`miniserve --index index.html docs/` or via `./run.fish`).
  - Open homepage, confirm post cards and excerpts look clean.
  - Test the client-side search bar with terms that were previously broken in
    `docs/search.json` (e.g., `mutable references`, `Non-Lexical Lifetimes`, `Big-O
    analysis`, `react-sketchapp`, `&mut self`, `Rust's`, `"pausing a borrow"`).
  - Open 2–3 individual post pages and verify layout/content is unaffected.
- [x] Clean up temporary baseline file:
  ```bash
  rm -f /tmp/devlife-baseline-excerpts.json
  ```

### Phase 6: Mandatory Manual Review & Completion

- [x] Review `git status` and sample diffs across:
  - [x] `_posts/` (sample multi-line post, single-line post, trailing-space post,
        mid-line double-space post `2024-07-16-pin-box-dynamic-duo.md`,
        `2017-04-28-painting-with-code-review-of-airbnbs-react-sketch-app.md`, and
        `2026-08-22-to-async-or-not-to-async-rust-mcp-server.md`)
  - [x] `search.json` and `_config.yml`
  - [x] `docs/search.json` (confirm clean word spacing and unescaped `'`, `"`, `&` across
        entries) and confirm `docs/task/` removal
  - [x] `docs/index.html` & `docs/feed.xml`
- [x] Get user sign-off before committing changes.
- [x] After completion, move this task file from `task/fix-yaml-frontmatter.md` to
  `task/done/fix-yaml-frontmatter.md`.
