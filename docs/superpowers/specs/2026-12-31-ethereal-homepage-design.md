# Ethereal Official Homepage Design Spec

- **Date**: 2026-12-31
- **Repository (Local)**: `/home/kirin/workspace/ethereal-site`
- **Repository (Publish)**: `https://github.com/ethereal-kardia/ethereal-kardia.github.io`
- **Public URL**: `https://ethereal-kardia.github.io/`
- **Maintenance Cadence**: Initial release 2026-12-31; next scheduled review end of February 2027.

---

## 1. Purpose & Core Experience

Build the official homepage for **Ethereal** as a calm, late-night café immersion site that brings together:
1. The **Ethereal Cafe** atmosphere and **Kardia** (single character focus).
2. Ethereal's **software philosophy** (quiet, light, unburdened tools).
3. A **manually curated shelf of tools** linking directly to GitHub and Releases.

The site must remain **effortless to maintain months later**: editing copy, toggling products, or adjusting colors must never require hunting through monolithic HTML or CSS files.

---

## 2. Worldview, Tone & Copy Direction

### Tagline
- **JP**: 要塞を後ろに隠して、丸腰で出かける。
- **EN**: *A borrowed fortress behind the café. Empty hands ahead.*

### Worldview Core (Ethereal Cafe & Kardia)
> 深夜の **Ethereal Cafe** の裏手には、本来なら引き籠ってしまいそうな塔も、静かな図書館も、要塞めいた仕組みも隠れている。
> けれど、どれも自分の所有物というより、ほんの少し借りて使わせてもらっているだけのもの。
> だから閉じ籠ることもなく、なぜかいつも丸腰のまま、ふらっと外へ出かけてしまう。
> 書架の片隅に佇む **カルディア** のそばには、そんなおでかけに持ち出すための、軽くて静かな道具だけが並んでいる。

### Software Philosophy (3 Pillars)
1. **借り物のように軽く（Light as Borrowed）**
   塔も図書館も裏手に隠してあるけれど、重く抱え込まない。過剰な所有にも、誰かの決めた枠にも縛られない。
2. **丸腰で出かける（Step Out Empty-Handed）**
   大仰な仕組みはカフェの裏手に預けたまま、手元はスマホひとつで完結する身軽さに削ぎ落とす。
3. **空気のように透明に（Stay Ethereal）**
   主張しすぎず、邪魔をせず、毎日使って存在を忘れるくらい静かに手になじむ道具だけをつくる。

### Strict Tone Constraint (Non-Negotiable)
- **No app-store sales or defensive negation copy**: Do **not** mention "広告なし" (no ads), "テレメトリなし" (no telemetry), or "ベンダー依存排除" in the homepage narrative or philosophy copy. Those technical guarantees belong in each repository's GitHub README; the homepage expresses purity through quietness and restraint.

---

## 3. Architecture & Maintainable File Structure

Zero-dependency static site (no bundler, no framework, no external trackers, no mandatory external web fonts). Deployable directly to GitHub Pages.

```text
ethereal-site/
├── index.html                 # Minimal semantic 4-section skeleton + static fallback copy
├── README.md                  # Maintenance map ("Which file to edit for what") + local preview command
├── content/                   # ★ Primary editing surface (data & copy only)
│   ├── site.json              # Title, tagline, entrance copy, worldview narrative, Kardia profile, links
│   ├── philosophy.json        # Ordered list of philosophy principles (title, subtitle, body)
│   └── tools.json             # Manually curated tool catalog with `visible` toggle
├── css/                       # ★ Small, single-purpose stylesheets (~100-180 lines each)
│   ├── tokens.css             # Design tokens only (colors, fonts, spacing, radii, transitions)
│   ├── base.css               # Reset, typography defaults, container rhythm, focus styles
│   ├── sections.css           # Layout for the 4 sections (Entrance / Philosophy / Tools / World)
│   └── components.css         # Sticky nav, tool cards, modal/detail sheet, buttons, badges
├── js/                        # ★ Single-responsibility modules (~80-120 lines each, ES modules)
│   ├── main.js                # Entrypoint: loads content/*.json, triggers render, initializes optional modules
│   ├── render.js              # Safe DOM rendering from JSON (textContent / createElement; no raw innerHTML)
│   ├── ambient.js             # Subtle late-night lantern glow & gentle scroll reveal (respects reduced-motion)
│   └── release_badge.js       # Optional GitHub Releases latest tag fetch (fails silently)
└── assets/
    └── images/                # Optimized Kardia visuals (WebP + PNG fallback/favicon)
```

### Data & Rendering Flow

```mermaid
flowchart TD
    A[Browser loads index.html] --> B[main.js fetches content/site.json, philosophy.json, tools.json]
    B -->|All JSON valid| C[render.js builds DOM safely via textContent]
    B -->|Fetch/Parse error| F[Keep static fallback copy in index.html + subtle notice]
    C --> D[ambient.js attaches subtle glow & reveal animations]
    C --> E[release_badge.js fetches latest GitHub release tags]
    E -->|200 OK| E1[Render version badge on tool card]
    E -->|Network error / Rate limit| E2[Silent no-op; card stays clean]
```

---

## 4. Navigation & Page Structure (Non-Labyrinthine 4-Act Scroll)

To preserve café immersion without becoming a confusing maze, the site uses a single vertical scroll paired with a quiet sticky top navigation bar (`Entrance` / `Philosophy` / `Tools` / `World`).

1. **Act 1: Entrance (`#entrance`)**
   - Midnight-to-dawn deep navy canvas with soft warm amber lantern glow.
   - Brand title (`Ethereal`), Japanese & English tagline, concise invitation, and a quiet circular Kardia emblem framed by warm window light (full portrait appears in Act 4).
   - Single subtle scroll cue leading inward.
2. **Act 2: Philosophy (`#philosophy`)**
   - Styled like open notes resting on a dark wooden counter.
   - Displays the 3 philosophy pillars from `content/philosophy.json`.
3. **Act 3: Tools (`#tools`)**
   - Styled as a calm wooden shelf holding curated tools from `content/tools.json`.
   - Only entries with `"visible": true` are rendered.
   - **Initial Visible Catalog (2026-12-31)**:
     1. **Ethereal Launcher** (`ethereal-launcher`) — Android home launcher built for quiet, high-density personal layouts.
     2. **Ethereal Lapdock** (`linux-lapdock`) — Software lapdock turning a smartphone into a self-contained desktop on Linux.
     3. **Agent Inbox** (`agent-inbox`) — Lightweight mobile inbox bridging remote AI coding agents in your pocket.
   - **Hidden / Staged Catalog (`"visible": false`)**:
     - **Ethereal Window** (`ethereal-window`) — Kept in `tools.json` with `"visible": false` until ready (scheduled review: end of February 2027).
   - Each tool card shows name, short poetic/clear summary, key highlights, GitHub repository link, and direct `/releases/latest` link (so app updates require zero homepage edits).
4. **Act 4: World & Kardia (`#world`)**
   - The Ethereal Cafe narrative ("borrowed tower and library behind the café").
   - Kardia visual sourced from `/home/kirin/workspace/kardia-lora/official_assets/` (optimized into `assets/images/`) with concise character note.
   - Quiet footer with `@ethereal-kardia` GitHub link and copyright.

---

## 5. Visual Design & Assets

### Color Palette (`css/tokens.css`)
- **Canvas Background**: `#0b0f17` (deep midnight navy)
- **Elevated Surface (Cards / Counter)**: `#121826` with hairline border `rgba(224, 164, 88, 0.16)`
- **Lantern Accent (Primary)**: `#e0a458` (warm amber), soft highlight `#f2c683`
- **Ethereal Accent (Secondary)**: `#8cb4d8` (pale ice blue)
- **Primary Text**: `#e6e2d8` (warm off-white)
- **Muted Text**: `#9aa3b2` (cool slate)

### Typography
- **Headings & Narrative**: System serif stack (`"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", Georgia, serif`) — zero external font latency or tracking.
- **UI & Tool Descriptions**: System sans-serif stack (`"Hiragino Kaku Gothic ProN", "Yu Gothic", system-ui, sans-serif`).
- **Tags / Version Badges**: System monospace stack (`ui-monospace, SFMono-Regular, Menlo, monospace`).

### Visual Assets
- Source official Kardia assets from `/home/kirin/workspace/kardia-lora/official_assets/`:
  - `kardia.png` → optimized WebP for the World & Kardia showcase.
  - `kardia_original_icon.png` → resized favicon / emblem.
- Responsive images with explicit `width`, `height`, and `loading="lazy"` (except hero/above-the-fold).

### Accessibility & Motion
- Contrast ratio ≥ 4.5:1 for body text and interactive labels.
- Full keyboard focus visibility (`:focus-visible`) on nav links, tool cards, and buttons.
- `@media (prefers-reduced-motion: reduce)` disables ambient lantern pulse and scroll reveal transitions.

---

## 6. Content JSON Schemas

### `content/site.json`
```json
{
  "brand": "Ethereal",
  "taglineJa": "要塞を後ろに隠して、丸腰で出かける。",
  "taglineEn": "A borrowed fortress behind the café. Empty hands ahead.",
  "entranceLead": "...",
  "world": {
    "title": "Ethereal Cafe",
    "paragraphs": ["..."],
    "kardia": {
      "name": "カルディア",
      "nameEn": "Kardia",
      "role": "特別書架の賢者",
      "note": "...",
      "image": "assets/images/kardia.webp",
      "imageAlt": "深夜の書架に佇むカルディア"
    }
  },
  "links": {
    "github": "https://github.com/ethereal-kardia"
  }
}
```

### `content/philosophy.json`
```json
{
  "sectionTitle": "Philosophy",
  "sectionLead": "カウンターの隅に置かれたノートから。",
  "items": [
    {
      "id": "borrowed",
      "number": "01",
      "title": "借り物のように軽く",
      "titleEn": "Light as Borrowed",
      "body": "..."
    }
  ]
}
```

### `content/tools.json`
```json
{
  "sectionTitle": "Tools",
  "sectionLead": "おでかけのポケットに収まる、静かな道具棚。",
  "items": [
    {
      "id": "ethereal-launcher",
      "visible": true,
      "name": "Ethereal Launcher",
      "category": "Android Home",
      "summary": "...",
      "highlights": ["...", "..."],
      "repo": "ethereal-kardia/ethereal-launcher",
      "repoUrl": "https://github.com/ethereal-kardia/ethereal-launcher",
      "releaseUrl": "https://github.com/ethereal-kardia/ethereal-launcher/releases/latest"
    }
  ]
}
```

---

## 7. Verification Plan

Before publishing to GitHub Pages, verify:
1. **JSON & Asset Integrity**: All `content/*.json` files parse cleanly and match expected keys; all referenced images exist in `assets/images/`.
2. **Visibility Filter**: Confirm `ethereal-launcher`, `linux-lapdock`, and `agent-inbox` render while `ethereal-window` (`visible: false`) does not appear in DOM.
3. **Zero Console Errors & Fallback**: Serve via `python3 -m http.server`, confirm zero console/network errors, and verify fallback behavior when JSON fetch is simulated as failed.
4. **Responsive Layout**: Verify clean rendering without horizontal overflow at both desktop (`1440x900`) and mobile (`390x844`) viewports.
5. **Tone Audit**: Grep all `content/*.json` and `index.html` to verify banned sales/negation terms (`広告`, `テレメトリ`, `ベンダー`) do not appear in site copy.

---

## 8. Maintenance Schedule

- **2026-12-31**: Initial build and GitHub Pages publication (`ethereal-kardia.github.io`) with 3 visible tools.
- **End of February 2027**: Scheduled first review — evaluate `Ethereal Window` readiness (`visible: true`), refresh tool summaries if needed, and refine café copy.
