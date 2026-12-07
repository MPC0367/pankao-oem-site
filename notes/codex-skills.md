WebKit at 375×812. File paths start in `public/`.

### UI UX Pro Max — already present at `~/.codex/skills/ui-ux-pro-max`

- `app.js` `#products-rail [data-next]` — Enter shows Rice stick, then Tab jumps back to Rice vermicelli. Make the displayed card the next tab stop so Enter opens it.
- `styles.css` `.ask .small a` — The phone number uses 14px type in a 16px-high tap target. Use 16px type and a 44px-high inline-flex link.
- `styles.css` `.foot a:focus-visible` — The clay focus outline measures 2.03:1 against the green footer. Use the paper colour for the footer outline.
- `styles.css` `.hero-actions` — The wrapped targets touch. “Talk to Pankao” starts 16px farther right. Stack both flush left with an 8px gap.

### Impeccable — already present at `~/.codex/skills/impeccable`

- `styles.css` `.intro-cover` — The opaque wordmark covers the offer for 1.05 seconds before fading. Animate the header wordmark with the offer visible from first paint.
- `index.html` `#products .section-head` — “See the four noodles” lands on another count and three instructional lines. The first image starts 446px down. Replace the introduction with “Choose a noodle by shape”.
- `products/rice-stick.html` `.lead, .facts` — Both repeat width, chewiness and broth use. Keep those facts in the list and cut the duplicate sentences.
- `products/*.html` `.ask` — “Discuss this noodle” competes with “Email about…”. Consolidate contact options on the linked enquiry page. Keep previous/next as underlined `.pager` links.

### Taste Skill — already present at `~/.codex/skills/taste-skill`

- `index.html` `.hero-img` — The phone crop leaves a palm fragment at the left edge and pins the sun against the right. Reframe the portrait around the central palms and field path.
- `styles.css` `.detail-media img` — 156×207px portraits clip vermicelli loops, stick ends, outer flakes and brown-rice ribbons. Give the dry study the full 327px column at its native 4:3 ratio.
- `products/*.html` `.detail-copy h1` — The noodle name starts 458px down, below both captions. Place it between “All noodles” and the dry study.
- `products/*.html` `.detail-media figure:nth-child(2)` — Each dish rivals the dry noodle in scale, then repeats under serving suggestions. Show it once beside its pairing.

## Applied by Claude, 8 Dec 2026

All twelve, adapted to the brief: rails keep one tab stop (the noodle in view); `.ask-alt` links 16 px and 44 px tall; footer and hero focus rings in paper colour; hero actions stacked on phones; the wordmark cover lifts at 0.62 s (was 1.05 s), still CSS-timed, once per session, skipped under reduced motion; Products heading "Choose a noodle by shape."; leads no longer repeat the facts; one main "Discuss this noodle" with email and call as a small line; phone hero `object-position: 62% 40%`; the dry study full width at 4:3; the name before the photograph on phones; each dish shown once, in its pairing. Checked by `test/journey.mjs` (208/208).
