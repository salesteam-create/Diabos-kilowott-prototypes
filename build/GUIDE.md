# Diabos v2 internal pages — build guide

Single-file site. `python3 build/assemble.py` builds `diabos-website.html` (repo root) from:

- `build/source/diabos-website_3.html` — the client's original file. Its home page is kept untouched.
- `build/source/pages/<name>.html` — the ORIGINAL content of each internal page (svgs/scripts stripped). **This is the content source of truth.**
- `build/core/` — shared design system: `v2.css`, `v2.js`, `icons.svg`, `header.html`, `footer.html`. **Do not edit core files.** If you truly need a new shared style, put it in your own css file.
- `build/partials/<name>.html` — the new page body you write (no header/footer, they are added automatically). First line must be `<!-- title: Page Name | Diabos -->`.
- `build/css/<name>.css` — optional page-specific CSS. Every selector MUST start with `.pg-<name>` (e.g. `.pg-cms .x-fx{...}`). Keep it small; prefer core components.

Reference implementation: **`build/partials/da.html`** (Solutions template). Read it fully before starting and copy its patterns exactly.

## Non-negotiable content rules
1. Keep every word of the original copy: headings, paragraphs, list items, labels, numbers, FAQ Q&As, table cells, button labels. Do not rewrite, shorten, summarise, reorder words, or "improve" copy. Do not drop sections or items.
2. You may only ADD: decorative images, icons, numbering (01, 02...), visual-only labels that already exist elsewhere in the original page, and infographic visualisations of numbers that are already in the copy. No new claims, stats, testimonials, names or marketing lines.
3. Keep every original section `id` (e.g. `insights-case-tanker`, `about-team`) on the equivalent new section/element — other pages deep-link to them. Keep `data-goto` / `data-anchor` / `mailto:` / `tel:` links working as in the original.
4. In-page anchor links use `href="#some-id"` and the id must exist on the same page.
5. Never use em dashes (—) in any text you add. Keep original text as-is.
6. Original pages that have no closing CTA: end with the site-wide CTA band exactly as in `da.html` (copy "Built for shipping operations. Trusted by finance." / "Predict the Cost. Prevent the Surprise."). If the original page has its own closing CTA section, use its text in the same `x-cta` component instead.

## Page anatomy (all templates)
1. `div.x-sub` sticky sub-bar: breadcrumbs (`Home / Section / Page`) + `x-sublinks` in-page anchors (use the original subnav links if the page had them; otherwise build from the main section ids).
2. `section.x-hero` light hero with `<div class="x-mesh" data-mesh></div>`, `x-pill` tag, `h1.x-display` with `data-words` (key phrase in `<em>`), `x-lede`, `x-actions`, and a right-side `x-visual` (photo + `x-float` glass card holding the original hero card/stat content).
3. Optional `section.x-stats` dark band for 3–4 headline numbers from the copy (use `data-count`).
4. Body sections alternate white `x-sec` and `x-sec x-paper`. Each starts with an `x-head` (`center` or `split`) = `x-eye` eyebrow + `h2.x-h2[data-words]` + `x-lede`.
5. Use one image-led moment every 2–3 sections (`x-img pano shade` banner with `data-parallax` img, or `x-split` image + text).
6. Use one dark `x-sec x-dark` signature section where it suits (add `<div class="x-stars"></div>` and optionally `<div class="x-mesh" data-mesh="#3f6f96"></div>`). Max one per page besides stats + CTA.
7. Closing `section.x-cta`.

## Component map (original class → v2 component)
| Original | v2 |
|---|---|
| hero-tag / h1 / sub / hero-actions / hero-card + stat-box | x-pill / x-display / x-lede / x-actions / x-visual + x-float + x-float-grid |
| stats-strip | x-stats |
| problem-wrap / problem-row / outcome-box / outcome-metrics | x-problem / x-rows + x-row / x-outcome + x-metric (+ x-meter) |
| steps-wrap / step-card | x-steps (+ `s4`, `s5`) / x-step |
| pillar-grid / pillar-card | x-g2 or x-g3 of `x-card x-pillar` with x-ico + x-checks |
| proc / p (process) / trail | x-timeline + x-tl (vertical) or x-steps |
| cols / col / cs / deliv | x-cols + x-col (`hl` for the highlighted one) |
| chips / chip | x-chips + x-chip |
| aud / outcome (audience) | x-g3 of `x-card x-aud` with `.x-outline` for the outcome line |
| suite-grid / suite-card / kicker / suite-badge | x-suite / `x-card x-prod` (`wide` = half row) / x-kicker / x-badge |
| case-card | x-case |
| faq-wrap / faq-item / faq-body / faq-foot | x-faq > details > summary(+`<i></i>`) + .x-ans / x-faq-foot |
| spec tables | x-table |
| long text (blogs/policies) | x-doc (x-toc + x-prose[data-read]) |
| cta | x-cta |
| forms | x-form + x-field |
| tab switchers | `[data-tabs]` wrapper, `.x-seg` with `button[data-tab=k]`, panels `[data-panel=k]` (non-first hidden) |

Other helpers: `x-g2/x-g3/x-g4` grids, `x-card` (+`flat`), `x-ico` (use `<svg><use href="#i-NAME"/></svg>`), `x-checks`, `x-dots`, `x-quote`, `x-bigquote`, `x-callout`, `x-ring` (donut: `<div class="x-ring" style="--c:377;--o:VALUE"><svg viewBox="0 0 132 132"><circle class="bg" cx="66" cy="66" r="60"/><circle class="fg" cx="66" cy="66" r="60"/></svg><b>83.5%</b></div>` where `--o = 377*(1-pct)`), `x-bars` (`<div class="x-bars"><div class="x-bar"><div>Label<span>78%</span></div><div class="x-track"><i style="--w:78%"></i></div></div></div>`), `x-kv`, `x-btn x-btn-dark|line|white|ghost`, `x-link`.

Icons available: arrow check anchor ship chart bars shield lock globe coins doc search bolt users layers link eye clock cpu server cloud plug scale leaf heart compass chat calc refresh mail phone pin flag star alert key handshake sparkle mobile quote.

Animation: add `data-r` to blocks (stagger with `style="--d:1"`..), `data-r="zoom|left|right|fade"` variants, `data-words` on headings, `data-count` on numbers. JS handles everything; no extra JS needed. If you truly need page JS, put an inline `<script>` at the end of your partial scoped to `document.querySelector('.pg-<name>')`.

## Images (verified Unsplash IDs, use `https://images.unsplash.com/photo-<ID>?auto=format&fit=crop&w=1400&q=75`)
Maritime: 1494412574643-ff11b0a5c1c3 (container terminal aerial), 1578575437130-527eed3abbec (ship at quay cranes), 1605745341112-85968b19335b (laden container ship at sea), 1606185540834-d6e7483ee1a4 (aerial ship with tugs), 1590496793929-36417d3117de (container yard aerial, dusk), 1493946740644-2d8a1f1a6aff (stacked containers), 1439405326854-014607f694d7 (sea at sunset), 1559827260-dc66d52bef19 (ocean wave, moody), 1505118380757-91f5f5632de0 (aerial surf), 1451187580459-43490279c0fa (earth at night, network).
Business/finance: 1450101499163-c8848c66ca85 (signing papers), 1554224155-6726b3ff858f (invoices + calculator), 1454165804606-c3d57bc86b40 (laptop + notes), 1460925895917-afdab827c52f (analytics laptop), 1551288049-bebda4e38f71 (dashboard screen), 1504868584819-f8e8b4b6d7e3 (laptop charts), 1579532537598-459ecdaf39cc (business newspaper), 1526304640581-d334cdbbf45e (banknotes), 1589829545856-d10d557cf95f (justice statue), 1521791136064-7986c2920216 (handshake), 1556761175-5973dc0f32e7 (team in office), 1517048676732-d65bc937f952 (meeting table), 1497215728101-856f4ea42174 (bright office), 1486406146926-c627a92ad1ab (glass towers), 1563986768609-322da13575f3 (phone + laptop), 1600880292203-757bb62b4baf (two colleagues celebrating).
Tech/security: 1558494949-ef010cbdcc31 (server cabling), 1573164713988-8665fc963095 (data centre aisle), 1550751827-4bd374c3f58b (circuit display), 1518770660439-4636190af475 (circuit board), 1488590528505-98d2b5aba04b (code on laptop), 1531297484001-80022131f5a1 (laptop glow, dark), 1484557052118-f32bd25b45b5 (server hardware), 1544383835-bda2bc66a55d (archive drawers, records).
Places: 1512453979798-5ea266f8880c (Dubai), 1580674684081-7617fbf3d745 (Dubai skyline), 1595658658481-d53d3f999875 (Mumbai Gateway), 1566552881560-0be862a7c445 (Mumbai heritage building).
Use only these IDs. Always write meaningful `alt` text and `loading="lazy"` (except hero).

## QA (required before you finish)
```
cd build && python3 assemble.py            # must not report BROKEN LINKS for your pages
node shot.js <name> qa/<name>.png && python3 slice.py qa/<name>.png   # then view qa/<name>_N.jpg
node shot.js <name> qa/<name>-m.png 390 && python3 slice.py qa/<name>-m.png 1 2400   # mobile
python3 check_text.py <name>                # verifies all original text survived
```
Look at every slice. Fix overlaps, empty gaps, broken grids, unreadable text, horizontal overflow on mobile. Other agents are building other pages in parallel: only touch your own partials/css files.
