# Saha Pankao — OEM rice noodle site (local build, 7 Dec 2026)

Built from scratch from `Saha_Pankao_Opus_5_5_Three_Brain_Website_Prompt.pdf`. No earlier Pankao preview code, copy or layout was opened. Local only, `noindex`, nothing published.

## Run

```bash
node src/build.mjs   # writes public/index.html and public/products/*.html from src/data.mjs
node serve.mjs       # http://localhost:4563  (preview entry: pankao-oem)
```

No dependencies. Edit facts, pairings and image choices in `src/data.mjs`; pages, CSS and JS are in `src/build.mjs`, `public/styles.css`, `public/app.js`.

## What is in it

- Home: first-visit wordmark (CSS-timed, about 1.4 s; once per session; skipped under reduced motion; never blocks clicks), a rice hero with the name, an OEM line and "See the four noodles"; Products (a swipeable collection with previous/next buttons and arrow keys), the Mr. Noodles entry, six serving suggestions, About and Contact. Tabs: Home, Products, About, Contact, with an underline beyond colour. On phones: Menu plus a direct Contact link.
- One product template per noodle (`products/<id>.html`): the dry noodle beside a cooked dish, facts from Pankao's own page, a pairing section with why the shape suits the dish, and "Discuss this noodle", which opens Contact with that noodle chosen and puts its name in the email subject.
- Pairings are stored by product and dish id. Back from a product reopens the collection on that noodle, with its link focused.

## Reference elements kept

| Source | Kept for Pankao | Buyer benefit |
|---|---|---|
| Monograno, Today's suggestion | Large isolated noodle, short name under it | Tell four formats apart at a glance |
| Monograno, image strip | Re-purposed as the serving-suggestion rail (no social feed) | Browse dishes, each opens its noodle |
| La Molisana, Rigacuore | Shape → its dish → back to the same product | Dish ideas without losing the product |
| Agrumea Farm | Compact fact row under the product introduction | Buyer questions answered in one line each |
| Dek Sen Yai | Dishes grouped by cut | Start from the noodle in hand |
| Phukumhom | Name-first opening that hands off quickly | Recognition without waiting |
| Monograno / Pasta Mancini | Place-led opening | Rice before company story |

Not taken: shop, prices or baskets (OEM site), Instagram metrics, parallax.

## Facts and sources

Every product fact comes from pankaothai.com (English pages, read 7 Dec 2026): vermicelli, rice stick / pad tai, rice flake, rice brown, history, process, Mr. Noodles, contact. The email is Cloudflare-obscured on that site; decoded as `pk_pankao@hotmail.com`. Phones `tel:+6621506697` and `tel:+66849798034`; fax +66 2 150 6640 is labelled as fax and is not a link. The old legal name printed on pankaothai.com is not used (see `context/clients/pankao.md`).

## Images

All from the owner's library embedded in the PDF (`assets/library/`, git-ignored; copies in `public/img/`): generated dry-noodle studies and dish photographs from the earlier previews, and the rice-grain photograph used as hero and About picture. The Daraz pack photograph is not used (no permission recorded). Codex was not used for images (the owner's word: the PDF has them all).

## Checked (Chromium, Claude's Browser pane)

- No broken images, no sideways scroll at 375 px and at the pane's desktop width; first-screen CTA and the Contact link visible at 375 × 812.
- All six serving suggestions open the intended product's `#pairing`; all four product pages have a heading and a pairing section; Mr. Noodles links only vermicelli and rice stick.
- `tel:` targets, the email, the fax (text only) and the map link match the official listing. No price, cart or checkout text.
- Rice flake → "All noodles" returns to `#products` with the collection scrolled to rice flake and its link focused; the intro does not replay.

## Still open

- Not run: WebKit/Safari, a real phone or dialler, reduced motion, a failed hero image, keyboard-only walk of the rails, contrast measured by tool (colours chosen for > 4.5:1).
- Gemini's reference review was started; its return was not read before the usage stop (`/private/tmp/…/scratchpad/gemini-return.txt` if it finished).
- The three Codex skills were not installed or applied: the Codex CLI here (0.153.2) is refused the account's models.
- The hero is a rice-grain photograph, not the brief's Thai field scene (no landscape in the library).
- Owner confirmations: legal and brand names, the map pin, brown rice noodle width and cooking directions, pack sizes, approved Mr. Noodles pack photography, permission to publish the generated images.
