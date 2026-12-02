# Round 3 clean-up rules ("no AI look")

The client says parts of the site look AI-generated. The target is the live landing page: quiet, editorial, white space, real imagery, uppercase Google Sans headings, grey pill labels, navy dark bands with ocean texture. Reference frames from the landing recording (open them):
`/tmp/claude-0/-home-user-Diabos-kilowott-prototypes/fc8cac6f-4eca-55a6-b0b5-3d199572490e/scratchpad/vid/f22.jpg` (dark band, glass case card), `f34.jpg` (light section with wave), `f40.jpg` and `f52.jpg` (light product UI preview), `f3.jpg` (closing + footer), `land.jpg` (whole page contact sheet).

Core files `build/core/v2.css` + `build/core/v3.css` (v3 loads LAST and overrides) define the system. Do not edit anything in `build/core/`. Only edit your own `build/partials/*.html` and `build/css/*.css`. Note that page CSS loads BEFORE v3.css, so if v3 overrides something you need, raise specificity in your page css (e.g. `.v2.pg-x .thing`).

## Remove / never use
- Fake app-window chrome: traffic-light dots, "live" status lights, glowing nodes, pulsing rings, scanning lines, typing cursors that loop, ticker effects.
- Hub-and-spoke / orbit diagrams, rotating rings, spinning discs, radial glow blobs, neon cyan accents, gradient orbs, glass panels stacked on photos, floating chips stuck to image corners.
- Letter-spaced uppercase micro labels, mono fonts, "01 / 05" decoration everywhere, blue-tinted accent words in headings, orange tags.
- Infinite CSS animations (the only looping motion allowed on the site is the two provided videos). Allowed motion: reveal on scroll (`data-r`), count-up numbers (`data-count`), a bar or line that fills ONCE when it enters view.
- Icons on every card by reflex. Use a line icon only when it helps scanning.

## Do instead ("proper models")
- Diagrams are flat and precise: 1px lines, ink/grey palette (#0b1b30, #55616f, #d9dee4, #eceef1) plus at most one muted accent (#4fb3d9) for a single highlight. Build them as real structures: tables, step rows, comparison columns, stacked layers, bar charts with labelled axes/values. Every shape must mean something in the copy.
- Product mock-ups (only where the original page had one) must look like a real, light SaaS screen like `f40.jpg`: white surface, thin borders, small grey labels, navy/blue bars, no glow, no dark glass.
- Hero: `.x-hero` with the wave video (automatic via `<div class="x-mesh" data-mesh></div>`), `.x-eye` pill, `h1.x-display` WITHOUT any custom font-size override (all heroes must match), `.x-lede`, `.x-actions`. Right side: either one real photo (`.x-visual > .x-photo`) with at most one clean static white card (`.x-float`) holding the original hero-card copy, or nothing (let the wave breathe). No stacks of panels.
- Globe video: `<div class="x-globe" data-globe></div>` (grey wireframe globe, loads lazily). Use ONLY where your brief says.
- Labels: sentence case, normal tracking, `.x-eye` grey pill for section labels. One pill per heading block.
- Dark bands: `.x-sec.x-dark` (ocean texture is automatic). Max one per page plus stats band.

## Content rules (unchanged)
Every original word stays (`python3 check_text.py <name>` must report only arrow/● glyphs missing), all ids and data-goto/data-anchor/mailto links stay, no new claims/numbers/quotes, no em dashes in anything you add.

## QA before finishing
```
cd build && python3 assemble.py
node shot.js <name> qa/<name>.png && python3 slice.py qa/<name>.png
node shot.js <name> qa/<name>-m.png 390 && python3 slice.py qa/<name>-m.png 1 2400
node sweep.js <names...>      # prints only problems (JS errors / horizontal overflow)
python3 check_text.py <name>
```
Look at every slice at desktop and mobile. Other agents work in parallel on other pages; `assemble.py` output is shared, so re-run it before each screenshot.
