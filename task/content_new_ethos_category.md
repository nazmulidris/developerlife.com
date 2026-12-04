# Plan: Create `Ethos` Category, Recategorize Existing Post, & Draft Two Independent Articles (`developerlife.com`)

## 1. Objective & Scope

Create a new top-level category **`Ethos`** (`category/Ethos.html`) on
[`developerlife.com`](file:///home/nazmul/github/developerlife.com) representing the
guiding beliefs that drive how you live and how you code/create across
[`developerlife.com`](https://developerlife.com) and [`r3bl.com`](https://r3bl.com),
recategorize your existing 2015 ethos essay, and draft **both** new independent, clean
text-first articles:

1. **Existing Post Recategorization:** Move
   [`2015-11-05-loosely-coupled-strongly-coherent.md`](file:///home/nazmul/github/developerlife.com/_posts/2015-11-05-loosely-coupled-strongly-coherent.md)
   (*"How I code and how I live"* — which literally says *"I have been coding to this
   ethos"*) from `Stories` to **`Ethos`**.
2. **Article 1 — From Silicon Valley (2015/2016 → Leaving Google in 2021) to R3BL, Personal
   Ethos, & Hope After Nov 3:** A candid, first-person reflection framed as a **covenant of
   trust** with your customers, people, and country—grounded in empathy, love for all living
   things and our precious biological ecosystem, and `developerlife.com`'s unbroken 1998
   founding mandate. Anchored in your lived arc: believing in the Silicon Valley dream for
   over a decade (hosting *Design for Humans* at Venrock HQ in Palo Alto), starting the pivot
   when **`trnql` ended in 2015/2016** and you **joined Google**, witnessing Silicon Valley's
   2015-onward descent into corporate greed, tech oligarchy, MAGA fascism, AI/SaaS
   echo-chamber psychosis, and emotional disconnection, **leaving Google in 2021 (during
   COVID times)** and leaving Silicon Valley behind to search for a new home, channeling your
   ethos into `r3bl.com` and `developerlife.com`, and grounded hope following the November 3,
   2026 midterm elections.
3. **Article 2 — Developer Workflow Thesis ("Designed for Humans"):** An independent
   thesis on how software development is changing—why invention and programming are
   non-linear, why rigid frameworks (Scrum, Agile, external ticket boards) work against
   creativity, how Coding Agents should serve as *"machine buddies"* that augment rather
   than replace human agency, 2D spatial context preservation (Opened Tabs + Jump Point
   Navigation + Task Stack), and the
   [`r3bl-vscode-extensions`](file:///home/nazmul/github/r3bl-vscode-extensions/README.md)
   tooling built to support this workflow.

> **Constraints & Guiding Arc (Both Articles):**
> - Article 1 and Article 2 are **completely unrelated in content** and must not mix topics
>   (zero IDE/extension mechanics in Article 1; zero political or Silicon Valley commentary
>   in Article 2).
> - Both new posts are **clean, text-first** (no hero images).
> - **Show Both the Dark and the Light (Endgame = Hope, Empowerment, & Individual Agency):**
>   In *both* articles, naming dark truths is never about surrendering to the status quo or
>   becoming disheartened. Seeing one's real context clearly is the starting point for
>   taking concrete steps to exercise **agency and action on an individual level**—not just
>   collectively—so each article lands firmly on hope, empowerment, and practical agency.

---

## 2. Category Setup & Existing Post Migration (`Ethos`)

### A. Create `category/Ethos.html`

Follow the exact 6-line pattern of
[`AI-LLM.html`](file:///home/nazmul/github/developerlife.com/category/AI-LLM.html) and
[`Stories.html`](file:///home/nazmul/github/developerlife.com/category/Stories.html):

```yaml
---
layout: category
title: Ethos
category: Ethos
description: Guiding beliefs that drive how I live and the work I create
---
```

- Automatically generates `/category/Ethos/index.html`.
- Automatically adds `Ethos` to the site header nav
  ([`header.html`](file:///home/nazmul/github/developerlife.com/_includes/header.html#L4-L5)),
  renders `#ethos` chips
  ([`category-chips.html`](file:///home/nazmul/github/developerlife.com/_includes/category-chips.html#L7-L15)),
  and populates `Related Posts` across all `Ethos` articles
  ([`related-posts.html`](file:///home/nazmul/github/developerlife.com/_includes/related-posts.html#L13-L18)).
- Optionally add `[Ethos](https://developerlife.com/category/Ethos/)` to the category list
  in [`about-me.md`](file:///home/nazmul/github/developerlife.com/about-me.md#L176-L186).

### B. Move Existing Post from `Stories` → `Ethos`

Update
[`_posts/2015-11-05-loosely-coupled-strongly-coherent.md`](file:///home/nazmul/github/developerlife.com/_posts/2015-11-05-loosely-coupled-strongly-coherent.md#L9-L10):

- Change:
  ```yaml
  categories:
    - Stories
  ```
- To:
  ```yaml
  categories:
    - Ethos
  ```
- **Permalink Safety:** Because [`_config.yml`](file:///home/nazmul/github/developerlife.com/_config.yml#L64)
  uses `permalink: :year/:month/:day/:slug/`, the post's URL
  (`/2015/11/05/loosely-coupled-strongly-coherent/`) does **not** change—zero broken
  inbound links.

---

## 3. Article 1 Specification: Silicon Valley's Rot, Personal Ethos, & Hope

### Target File & Frontmatter
- **Target File:** `_posts/2026-12-03-from-silicon-valley-to-r3bl.md` *(slug adjustable to chosen title)*
- **Working Title Options:**
  1. `"From Silicon Valley to R3BL: What Broke in 2015, My Ethos, and Why There Is Hope"`
  2. `"Leaving Silicon Valley Behind: Tech Oligarchy, Personal Ethos, and Hope"`
  3. `"What Happened to Silicon Valley, What I Believe, and Why I Still Have Hope"`
- **Frontmatter:**
  ```yaml
  ---
  title: "<Chosen Title>"
  author: Nazmul Idris
  date: 2026-12-03 10:00:00+00:00
  excerpt: >-
      I am putting my ethos on the record as a covenant of trust with my customers, the
      people who rely on my work, and my country. I once believed in Silicon Valley as a
      force for good and lived inside that ecosystem for over a decade, until everything
      shifted around 2015—from the end of my startup trnql and joining Google through
      leaving Google and Silicon Valley in 2021 during COVID. This is a personal reflection
      on Silicon Valley's descent into corporate greed, oligarchy, and disconnection, the
      unbroken 1998 mandate of building technology in service of all living things that
      drives everything I create at R3BL and developerlife.com, and why the November 3
      election results give me real hope for our democracy.
  layout: post
  categories:
      - Ethos
  ---
  ```
- **Presentation:** Clean text-first (no hero image), `<!-- cspell:words ... -->`,
  `<!-- BEGIN mktoc -->` ... `<!-- END mktoc -->`, and optional `<p class="big-quote">` for
  the closing line.

### Chronological Arc & Source Conversation Notes (Preserve Voice & All Points)

**Narrative Timeline:**
1. **1998 Founding Mandate (`developerlife.com` / *About Us*):** Started `developerlife.com`
   in November 1998 with an explicit, unbroken mandate stated on
   [`about-site.md`](file:///home/nazmul/github/developerlife.com/about-site.md#L57-L60)
   (`/about-site`): *"What hasn't changed is the goal of the content, which is in service of
   the creation of technology that adapts to the needs of all living things."*
2. **Pre-2015 Context:** Over a decade living in Silicon Valley, believing in the dream as
   a force for good, participating fully—startup/VC (`trnql`), Google, and running the
   **Design for Humans** meetup at Venrock HQ in Palo Alto, CA.
3. **2015/2016 Pivot (`trnql` ends → joining Google):** Right as `trnql` wound down in
   2015/2016 and you joined Google, Silicon Valley itself began transforming from inclusion,
   equity, excitement, and *"anything is possible"* into unimaginable corporate greed and
   public unmasking.
4. **2015–2021 Inside the Shift → Leaving Google in 2021 (COVID Times) & The Unbroken
   Covenant:** Watching the industry rot from the inside until **leaving Google in 2021
   during COVID times**, leaving Silicon Valley behind to look for a new home (still
   looking), and channeling your covenant—empathy, love for all living things and our
   biological ecosystem, and that founding 1998 mandate—into `r3bl.com` &
   `developerlife.com`.
5. **November 3, 2026 & Hope:** Refusing cynicism—grounded democratic hope born of taking
   your country and its people seriously, as people wake up to 50 years of neoliberalism and
   billionaire/tech-elite collusion.

**Verbatim Source Notes to Preserve:**
```text
Prompting exchange:
"That is very true about the big tech companies trying to please their shareholders and
prioritizing stocks than making something that is meaningful to the people. I'm glad you
stuck to your journey and trying your best to contribute something meaningful to the
society."

Author's response / core points:
Thank you! I once believed in the dream that was Silicon Valley - as a force of good in
the world. I even lived there for over a decade. And participated in the ecosystem fully
(my startup / VC, Google, etc.). I even ran a meetup there for a long time (Design for
Humans, which I hosted at a Venrock HQ in Palo Alto, CA).

But everything changed in 2015. It went from a place of inclusion & equity, excitement &
anything is possible - to corporate greed at a scale that is hard to imagine. And so many
psychopaths, sociopaths, malignant narcissists unmasking publicly:
- esp. w/ the rise of the MAGA fascist movement & its support from the Big Tech Nerd Reich,
- the AI "rationalist" / "extreme altruist" cult,
- emergence of toxic leadership by "business" people & management consultants, not
  technologists,
- the relentless pursuit of social media, and engagement at all costs, creation of the
  attention economy,
- the creation of the gig economy - creation of a kind of modern slave class,
- the subsumption of provenance, sovereignty, and ownership; rent all the things on a
  recurring subscription basis,
- full-blown echo-chamber-psychosis across AI, SaaS, growth at all cost, infinite scale,
- doomerism & disempowerment (the 'inevitability' narrative) for all!

It has become a place where so many people who are so disconnected from feeling, empathy
for other living beings, and their own emotions congregate. So alone, and always in pain,
with no connection or joy for our living planet or anything in the universe. Clutching to
their own psychoses. Burning everything in their path, to make their lies come true.

So after Covid, we left all that behind and started looking for a new home. We haven't
found that yet, but we are still looking.

Sorry for the vivid / graphic depictions of their darkness. There is hope. People are very
aware of the Billionaire / tech elite class, and how they are in collusion w/ our corrupt
government to wipe out the middle class. The regulation against corporate greed wasn't
eroded yesterday; it started a few decades ago. But I am hopeful after the Nov 3 midterm
results that enough people have understood how neoliberalism simply made the cost of
living unaffordable for most over the past 50 years or so. Looking forward to a seachange
of policy, and an engaged and aware population that is a key ingredient for a healthy
democracy.

Additional author notes (Covenant, Empathy, Ecosystem & 1998 Mandate):
I am writing this because I take the needs of my customers, of people very seriously. I
take my country and its needs seriously. I am not in this for my sycophantic ego and
psychopathic/sociopathic end-game of malignant narcissism.

I feel like this is the basis or bedrock or foundation of trust between me, my code and
products, and my customers. This is my covenant. I take this very seriously. This is the
cornerstone of empathy and love.

Love for all living things and our biological ecosystem - which is precious and must be
protected.

In fact, this is the mandate of developerlife since its inception - it's been in the
About Us page (/about-site) since the start:
"What hasn't changed is the goal of the content, which is in service of the creation of
technology that adapts to the needs of all living things."

Cross-cutting editorial intent (both articles — Dark & Light / Individual Agency):
Show both the dark and the light. The endgame is hope, empowerment, and agency. Discussing
the dark truths does not mean giving in to the status quo and becoming disheartened—it is
all about becoming aware of one's context and then taking steps from there to exercise
agency and take action on an individual level (not just collectively).
```

### Section-by-Section Outline (Article 1)

1. **Why I'm Writing This: A Covenant of Trust**
   - Sparked by a quiet exchange about Big Tech prioritizing stock prices and shareholders
     over making things meaningful to people.
   - Frame the reason for putting your ethos on the public record: **not** for clout,
     sycophantic ego, or the psychopathic/sociopathic endgame of malignant narcissism—you
     are writing because you take the needs of your customers, of people, and of your
     country very seriously.
   - Name this plainly as the **bedrock and foundation of trust**—your **covenant**—between
     you, your code and products, and your customers across [`r3bl.com`](https://r3bl.com)
     and [`developerlife.com`](https://developerlife.com).
2. **The Dream & The 2015/2016 Inflection (`trnql` Ending → Joining Google)**
   - Brief grounding in your decade+ inside Silicon Valley: believing in it as a force for
     good—inclusion, equity, excitement, *"anything is possible"*, running the **Design
     for Humans** meetup at Venrock HQ in Palo Alto.
   - Starting the main arc right as **`trnql` ended in 2015/2016** and you **joined
     Google**—the exact moment the broader Silicon Valley culture began to invert.
3. **When the Mask Came Off: Silicon Valley's Rot (2015–2021)**
   - Unpack the shift to corporate greed at an unimaginable scale and the public unmasking
     of psychopaths, sociopaths, and malignant narcissists across all 8 dimensions:
     1. Rise of the **MAGA fascist movement** & its backing from the **Big Tech Nerd Reich**.
     2. The **AI "rationalist" / "extreme altruist" (Effective Altruism) cult**.
     3. Emergence of **toxic leadership by "business" people & management consultants**,
        not technologists.
     4. Relentless pursuit of social media & engagement at all costs → the **attention
        economy**.
     5. Creation of the **gig economy** → a modern serf/slave class.
     6. Subsumption of **provenance, sovereignty, and ownership** → rent all the things on
        a recurring subscription basis.
     7. Full-blown **echo-chamber psychosis** across AI, SaaS, growth at all costs, and
        infinite scale.
     8. **Doomerism & disempowerment** — pushing the *"inevitability"* narrative on all of
        us.
   - The deeper emotional/spiritual emptiness (setting up the direct counterpoint in
     Section 4): people disconnected from feeling, empathy for other living beings, and
     their own emotions—alone, always in pain, devoid of connection or joy for our living
     planet or universe, clutching their psychoses and burning everything in their path to
     make their lies come true.
   - **Why name the dark clearly:** Stating these realities plainly is not cynicism or
     surrender to the status quo—you have to see your context with clear eyes before you
     can break free of the *"inevitability"* spell and act.
4. **Leaving Google in 2021 (COVID Times), Searching for Home, & My Covenant**
   - Leaving Google in **2021** during COVID times and walking away from Silicon Valley
     altogether to search for a new home (*"We haven't found that yet, but we are still
     looking"*)—framing that pivot as a concrete exercise of **individual agency** rather
     than passively accepting a broken status quo.
   - **The Covenant — Empathy, Love, & Protecting Life (Direct Counterpoint to Section 3):**
     Articulate that this foundation of trust between you, your code/products, and your
     customers is the **cornerstone of empathy and love**—specifically **love for all living
     things and our biological ecosystem**, which is precious and must be protected.
   - **The Unbroken 1998 Mandate (`developerlife.com` *About Us*):** Show that this ethos
     wasn't invented after leaving Silicon Valley; it has been `developerlife.com`'s mandate
     since its inception, quoting and linking
     [`about-site.md`](file:///home/nazmul/github/developerlife.com/about-site.md#L57-L60)
     (`/about-site`):
     > *"What hasn't changed is the goal of the content, which is in service of the creation
     > of technology that adapts to the needs of all living things."*
   - How that unbroken mandate translates into everything you build at `r3bl.com` and
     `developerlife.com`: human agency over *"inevitability,"* data sovereignty and
     ownership over rent-seeking, local-first privacy, and building meaningful tools in
     service of people rather than shareholder extraction.
5. **Why There Is Hope: Awareness, Individual Agency, & Democratic Renewal**
   - Acknowledging the vividness of naming that darkness while refusing despair—tying back
     to taking your country and its people seriously.
   - **Dark → Light (Awareness to Action):** Seeing the dark truths clearly is not about
     becoming disheartened or giving in to the status quo; awareness of your context is
     where empowerment begins.
   - **Individual Agency + Collective Action:** Highlight both levels of agency:
     - *Collectively:* People are wide awake to the billionaire / tech-elite class
       colluding with a corrupt government to wipe out the middle class and how 50 years of
       neoliberalism eroded regulations against corporate greed and made the cost of living
       unaffordable—making the **November 3 midterm results** a genuine signal of a sea
       change in policy and an engaged, aware democracy.
     - *Individually:* Real change doesn't wait solely for elections or institutions—each
       person can take concrete individual steps from where they stand to reclaim agency in
       what they build, support, refuse to normalize, and put into the world.

---

## 4. Article 2 Specification: Developer Workflow Thesis ("Designed for Humans")

### Target File & Frontmatter
- **Target File:** `_posts/2026-12-03-developer-workflow-thesis.md` *(timestamp offset
  `11:00:00+00:00` or dated `2026-12-04` for deterministic post ordering)*
- **Working Title Options:**
  1. `"Designed for Humans: My Developer Workflow Thesis in the Age of Coding Agents"`
  2. `"The Dashboard Workflow: A Thesis on Non-Linear Software Invention and Coding Agents"`
  3. `"Fluid Over Rigid: How Software Development Is Changing and the Workflow I Built for It"`
- **Frontmatter:**
  ```yaml
  ---
  title: "<Chosen Title>"
  author: Nazmul Idris
  date: 2026-12-03 11:00:00+00:00
  excerpt: >-
      Invention, creativity, and programming are not linear—projects take twists, detours,
      and story arcs that rigid frameworks like Scrum, Agile, and ticket boards fight
      against. This article articulates my thesis on how software development is changing,
      why Coding Agents should act as machine buddies that augment rather than replace
      human creativity, and how The Dashboard Workflow and R3BL VS Code extensions preserve
      spatial context across non-linear work.
  layout: post
  categories:
      - Ethos
      - Productivity
      - AI-LLM
  ---
  ```
- **Presentation:** Clean text-first (no hero image), crisp ASCII diagrams where helpful,
  `<!-- cspell:words ... -->`, `<!-- BEGIN mktoc -->` ... `<!-- END mktoc -->`.
- **Primary Reference Material:**
  - [`r3bl-task-management/README.md`](file:///home/nazmul/github/r3bl-vscode-extensions/packages/r3bl-task-management/README.md)
  - [`r3bl-vscode-extensions/README.md`](file:///home/nazmul/github/r3bl-vscode-extensions/README.md)
  - [`about-me.md`](file:///home/nazmul/github/developerlife.com/about-me.md#L66-L119) (`r3bl-rust-analyzer-mcp-server` & ecosystem context)

### Section-by-Section Outline (Article 2)

1. **Core Thesis: Invention Is Non-Linear ("Start With Anything on a Blank Page")**
   - Programming and invention are inherently non-linear: you discover the real problem
     surface only after taking your first steps, encountering detours, refactorings, and
     story arcs along the way.
   - **The Dark (Naming the Broken Status Quo):** Honest critique of Scrum ceremonies,
     Agile sprints, and external ticket/issue systems—they enforce linear *"Ready → Doing →
     Done"* bureaucracy, context-switching friction, and process theater that suffocate
     fluid discovery and drain creative joy.
   - **The Light (Fluidity Over Rigidity):** The Dashboard Workflow mantra: **"Start with
     anything on a blank page, then refine over time"**—prioritizing fluidity over rigidity
     and opportunistic quality (*"fix things when you see them"*).
2. **How Software Development Is Changing: Machine Buddies, Not Replacements**
   - **The Dark (Disempowering "Replacement" Anxiety):** Acknowledge the dark, demoralizing
     framing surrounding AI in software—the narrative that developers are being sidelined
     or replaced, coupled with the cognitive whiplash of juggling sprawling codebases and
     chaotic agent sessions without spatial grounding.
   - **The Light (Augmentation & Human Agency):** Your human-centric thesis on AI / Coding
     Agents (`Claude Code`, `Gemini CLI`, `Antigravity`): tooling exists to **augment you,
     not replace you**—liberating you from manual/menial labor and *"keeping it all in your
     head."*
   - Division of strengths: humans bring intent, architectural taste, creativity, and
     judgment; machine buddies bring rapid pattern matching, mechanical execution, and
     context synthesis.
3. **Principles of the Dashboard Workflow**
   - **1:1 Markdown-in-Git Mapping (`task/*.md`):** Why a plain Markdown file in `task/`
     *is* the task—versioned in your repo, archived to `task/done/` as durable
     institutional memory (the *"why"* behind past decisions), relegated to
     `task/pending/` when paused, and shared natively with your team and Coding Agents
     without external SaaS project boards.
   - **2D Spatial Context Preservation:** Eliminating the mental tax of task switching
     across two orthogonal dimensions:
     - *Breadth:* **Opened Tabs** (exact open files, tab order, active tab, pinned state).
     - *Depth:* **Jump Point Navigation** (the ordered trail of symbol definitions and
       pinned lines recorded as you trace call chains across Rust, TypeScript, and
       Markdown).
   - **Fluid Routing Within a Single Branch (Flat Switch vs. Explicit Task Stack):**
     - Non-destructive **Flat Switching** across concurrent workflows on the same git
       branch (feature work, research, PR review) without branch-checkout churn.
     - Explicit workspace **Task Stack** (`empty` | `on-stack` | `browsing-stack` |
       `parked`) for opportunistic detours: pushing a clean subtask when 6 definitions deep
       without polluting the parent's tabs or jump trail, browsing lower stack frames, or
       parking the stack and resuming `[Head]` intact.
   - **Parallel Coding Agents & Multi-IDE Workflows:** Running parallel Coding Agent
     sessions in terminal panes alongside multiple IDEs (`VS Code`, `VS Code Insiders`,
     `VSCodium`, `Antigravity IDE`) opened on the same project folder—each holding its own
     per-instance active task space while syncing shared workspace task spaces, stack, and
     jump points live via the filesystem.
4. **The Extensions & Tooling Built to Support This Workflow**
   - How these beliefs translate directly into open-source tools you build and use daily
     (published on both VS Code Marketplace and Open VSX):
     - **[R3BL Task Management](https://open-vsx.org/extension/R3BL/r3bl-task-management):**
       Task Spaces dashboard, Task Stack, Jump Point Navigation (`.code-search` export),
       and `/r3bl-task` Coding Agent slash-command integration.
     - **[R3BL Extension Pack](https://github.com/r3bl-org/r3bl-vscode-extensions):**
       Supporting ergonomics including `r3bl-fuzzy-search` (interactive fuzzy search & Git
       Diff Search Editor), `r3bl-opened-editors`, `r3bl-copy-selection-path-and-range`
       (compiler-syntax file/line citations for agent prompts), `r3bl-semantic-config`, and
       `r3bl-theme`.
     - **Local Semantic Infrastructure:** Pairing IDE spatial context with
       [`r3bl-rust-analyzer-mcp-server`](https://crates.io/crates/r3bl-rust-analyzer-mcp-server)
       so Coding Agents navigate Rust codebases with compiler-accurate LSP intelligence
       rather than blind text grepping.
5. **Closing: Reclaiming Hope, Empowerment, and Individual Agency in Your Craft**
   - **Dark → Light (From Awareness to Individual Action):** Calling out rigid processes
     and disempowering AI narratives isn't about resigning yourself to them or feeling
     disheartened—seeing your workflow context clearly is how you take back control.
   - **Actionable Individual Agency:** You don't have to wait for your organization or
     industry frameworks to change before improving how you think and create. Every
     developer can take concrete individual steps today—owning their task context in plain
     Markdown + git, preserving 2D spatial state, directing Coding Agents as machine
     buddies, and choosing or building human-centered tools that restore joy, flow, and
     creative ownership.

---

## 5. Execution Steps Checklist (When Ready to Execute)

- [ ] **Step 1 — Create `Ethos` Category & Recategorize Existing Post:**
  - Create `category/Ethos.html` (`layout: category`, `title: Ethos`, `category: Ethos`).
  - Update [`_posts/2015-11-05-loosely-coupled-strongly-coherent.md`](file:///home/nazmul/github/developerlife.com/_posts/2015-11-05-loosely-coupled-strongly-coherent.md#L9-L10)
    from `categories: [Stories]` → `categories: [Ethos]`.
  - Optionally add `[Ethos](https://developerlife.com/category/Ethos/)` to
    [`about-me.md`](file:///home/nazmul/github/developerlife.com/about-me.md#L176-L186).
- [ ] **Step 2 — Draft Article 1 (Silicon Valley's Rot, Ethos, & Hope):**
  - Write `_posts/2026-12-03-from-silicon-valley-to-r3bl.md` following Section 3 above
    (framed as a covenant of trust with customers, people, and country; anchored in the
    1998 `developerlife.com` mandate from
    [`about-site.md`](file:///home/nazmul/github/developerlife.com/about-site.md#L57-L60)
    → 2015/2016 end of `trnql` → joining Google → leaving Google in 2021 during COVID →
    empathy, love for all living things and our biological ecosystem, R3BL & Nov 3 hope;
    explicitly balancing the dark and the light toward hope, empowerment, and both
    individual and collective agency).
  - Ensure `excerpt: >-` (single-spaced, zero trailing spaces), clean text-first (no hero
    image), `<!-- cspell:words ... -->`, and run `mktoc`.
- [ ] **Step 3 — Draft Article 2 (Developer Workflow Thesis):**
  - Write `_posts/2026-12-03-developer-workflow-thesis.md` (with offset timestamp or next
    date) following Section 4 above under `categories: [Ethos, Productivity, AI-LLM]`
    (balancing the dark of rigid process/AI-replacement anxiety with the light of
    human-centered tooling, empowerment, and actionable individual developer agency).
  - Ensure `excerpt: >-` (single-spaced, zero trailing spaces), clean text-first (no hero
    image), `<!-- cspell:words ... -->`, and run `mktoc`.
- [ ] **Step 4 — Editorial & Voice Review:**
  - Review both drafts with Nazmul to tune phrasing, titles, intensity, dark-to-light
    balance (ensuring both land on hope, empowerment, and individual agency), and flow
    before building/publishing.
- [ ] **Step 5 — Build & Verify Site Output:**
  - Run `./build-site.fish` to build `_site/` into `docs/`.
  - Validate `docs/search.json` (valid JSON, no glued words or HTML entities in `excerpt`),
    `docs/feed.xml` (valid XML), `docs/category/Ethos/index.html` (lists all 3 `Ethos`
    posts: *Loosely Coupled and Strongly Coherent*, Article 1, and Article 2),
    `docs/category/Stories/index.html` (no longer lists *Loosely Coupled and Strongly
    Coherent*), unchanged permalink `docs/2015/11/05/loosely-coupled-strongly-coherent/index.html`,
    and confirm `docs/task` remains excluded.
  - Archive `task/content_new_ethos_category.md` → `task/done/content_new_ethos_category.md` after
    sign-off.
