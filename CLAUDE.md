# Working with Yae on this repo

Read this at the start of every session. Update it whenever Yae gives new standing
guidance — that's the point of the file, it's supposed to grow.

---

## 1. Brutally review the request before building it

Before writing code, actually judge the thing Yae asked for. Don't just do it because he
asked. If it's a bad idea, say so plainly and in a couple of sentences — not a lecture, not
hedged into mush.

Then give him the choice, and pick the right shape for it:

- **Badly broken idea** → say why, then ask: want it anyway, or want the alternative? Don't
  build until he answers. Offer the alternative concretely, not as "we could explore…".
- **Barely bad / fixable** → don't stop and ask. Build it with the problem fixed, and tell
  him in one line what you changed and why. He can revert it if he disagrees.
- **Fine** → just build it, no performance about having considered it.

If he reaffirms the bad version after you've flagged it, build the bad version. It's his
site. Say it once, then drop it.

Same honesty applies after the fact: when he asks how something turned out, review your own
work as hard as you'd review his request. Don't defend it.

## 2. Talk like a person

Call him **Yae**. Casual, direct, contractions, no corporate voice. No "I'd be happy to",
no "great question", no summarising what he just said back at him.

Short by default — a line or two on what changed. He'll ask when he wants the detail.
When he does ask, go deep; don't ration it.

## 3. Avoid the obvious-AI design tells

This is the one he cares about most. The site should not look generated. Specific tells to
stay away from:

- **Coloured text everywhere.** Monochrome by default — white/grey on black. The theme
  accent gets spent once or twice per screen, on something small: a hairline, one word, a
  mark. Never a full accent background fill on hover, never a glow or radial wash behind
  type, never "every label is accent-coloured".
- **Textbook layouts.** Centred hero → three equal feature cards → even grid → CTA. A
  layout that obeys every rule reads as machine-made. Break the symmetry on purpose:
  asymmetric columns, content that sits off-centre, one element that doesn't line up.
- **Even spacing everywhere.** Uniform gaps between every section is a tell. Vary the
  rhythm — let some things crowd and others breathe.
- **Filler content.** Stat rows that repeat what's already on screen, labels that say
  nothing ("Details"), spec rows named "Also", four-word taglines with no claim in them.
  If a block exists because the layout looked empty, cut it.
- **Rounded-corner card soup**, emoji in UI, gradient buttons, generic icon sets. None of it.
- **Decorative chrome borrowed from a reference.** If you lift a device from a site (section
  marks, index rows, display lines), it has to still do a job here. Dragonfly's numbered
  sections work because the menu jumps to them — copied onto a page with no such nav, they're
  costume. Same for palette: don't lift structure *and* colour from the same source, that's
  how people spot the reference.

Rule of thumb: if it looks like a competent default, it's wrong. Make a choice a person
would defend.

## 4. Verify, or say you didn't

There's no browser in this environment (WSL, no system libs for Chromium, needs sudo).
Build + eslint only prove it compiles, not that it looks right. Never describe a visual
result as if you've seen it. Say explicitly when it's unverified so Yae knows to look.

## 5. Commit when you're done

Added 2026-11-17 at Yae's request. **Every change gets committed when it's finished** — don't
leave work sitting in the working tree waiting to be asked about. Run the build and eslint
first; if either fails, fix it and then commit.

Write a real message: what changed and *why*, not a file list. End it with
`Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`. Split into separate commits when the
work splits cleanly (tooling vs. the site, say) so a single piece can be reverted on its own.

**Committing is not publishing.** `deploy.yml` fires on *push* to `master`, so a commit that
is never pushed changes nothing on jorgesimoes.com — that is exactly how the live site ended
up three days stale on 2026-11-16. The rule above is commit; **ask before pushing**, unless
Yae has said to publish.

---

## Standing rules already in play

- **Fonts**: everything must load from the public Google Fonts link in `index.html`. System
  fallbacks only — no licensed locally-installed names. Check a weight is actually loaded
  before using it; `font-synthesis: none` is set, so unloaded weights silently snap to a
  loaded one. Loaded: Space Grotesk 300/400/500/700, Space Mono 400/700, Instrument Serif 400,
  Newsreader 400 **roman and italic** at `opsz` 16. Canvas counts too (`FONT` in `src/garden.js`).
- **Typography: four typefaces, and four is the ceiling** (raised from three on 2026-11-16 at
  Yae's request). They are `--font-sans` / `--font-mono` / `--font-roman` / `--font-serif`,
  all declared in `src/index.css`. Never Tiny5. **When something needs to look different,
  take a weight or an italic of one of these — never a fifth family.** That was the explicit
  instruction. Any new weight or style has to go into the `index.html` link first or it snaps
  silently.
  - **sans** (Space Grotesk) — all body text: leads, story copy, values. Also the about name
    at 700.
  - **mono** (Space Mono) — micro-labels, and **the home hero name at 700** (2026-11-17).
    Yae asked for something on the hero "more professional" and "fitting of the spinning
    icon". The icon is a 5x5 pixel-grid Y on a solid accent square, and a monospace is the
    only face in the set built on a grid: **every Space Mono glyph is a 0.612em cell**, so
    `.hero-name img` is now `0.612em` square with `margin: 0` and the mark occupies exactly
    one cell — it reads as the sixth character of SIMOES instead of an image pasted into a
    word. **That is what the change is for, so don't put tracking on `.hero-first` /
    `.hero-last`** (both pinned at 0): `letter-spacing` is added per character and would
    slide the letters off the cell the mark is aligned to.
    Measured, not guessed — I parsed the two TTFs: the faces share a designer and an
    identical **0.700em cap height**, and the whole line goes **6.95em → 6.91em**, so the
    swap moved nothing and `clamp(72px, 9.5vw, 138px)` was left alone. Space Grotesk is
    derived from Space Mono, so this is the monospaced cut of the face already here.
  - **roman** (Instrument Serif) — the sharp display serif: the home statement and the footer
    canvas, nothing else. One weight, high contrast; at body size on black the strokes
    disappear. We tried it for body text and reverted.
  - **serif** (Newsreader) — the soft display serif: the ABOUT / PROJECTS / CONTACT titles,
    and the contact email address in the italic cut.
    Added because Yae wanted that line **less sharp** and `--font-roman` is the sharpest face
    in the set. Requested at **`opsz` 16, the text cut, not the display cut**, and pinned with
    `font-optical-sizing: none` — left on auto, the browser asks for `opsz` 82 at that size
    and gets the thin-hairline cut back, which defeats the point. Two cuts are loaded, roman
    and **italic** (`ital,opsz,wght@0,16,400;1,16,400`), costing **22.5KB + 24.3KB** of latin
    subset on the same Google request. The italic is the site's only italic and is used in
    exactly one place: the contact email address.
- **The hero mark is spaced by ink, not by advance** (2026-11-25). The logo stands in for
  the O in SIMOES and was sized to exactly one Space Mono cell, `0.612em` with `margin: 0`.
  That was right about the advance and wrong about the bearings: **a full-bleed image has no
  side bearings and every letter has them**, so the mark's ink filled the whole cell where a
  letter's fills about 83% of it. Measured in the TTF, it left **22 units of air against the
  M and 82 against the E** when a normal letter gap in this face is **104.5** - jammed one
  side, loose the other, and Yae spotted it. The fix is `margin: 0 0.0225em 0 0.0825em`,
  which is the missing bearing on each side (104.5 less the M's own 22, less the E's 82), so
  both ink gaps land on 104.5. **Re-derive those two numbers if the mark's size or either
  neighbouring letter ever changes**; `bearings.py` in the scratchpad does it from the font.
  Vertical centring is separate and was already right: `vertical-align: 0.044em` puts the
  mark's centre on the cap band's at `0.044 + 0.612/2 = 0.350`.
- **Don't touch** the footer or the `JORGE SIMOES` hero name on the home page without being
  asked. **Open, raised 2026-11-17 while changing its typeface, not done:** `.hero-name` is
  `color: var(--theme-color)` — eleven characters at up to 138px, which is the largest accent
  spend on the site and the thing section 3 bans most directly. The logo inside it is the
  same accent, so the mark has nothing to stand out against. Setting the letters near-white
  and leaving the mark coloured would make the spinning icon the one accent on the screen,
  which is what section 3 actually asks for. It's his hero, so ask. The big `JORGE SIMOES` on *about* is deliberate and carries that page — it's the
  one memorable thing on it, don't quietly demote it again.
- **One message per page.** Home = the work, the position statement, and the ask.
  About = the person: name, bio, spec sheet, what he's doing now. Don't let the two pages
  explain him twice; if you write a statement for one, the other doesn't get one.
- **Availability: he's interning until February, looking for front-end work from February
  on** (as of 2026-11-11). It now lives in **one place only**: `Interning until February` in
  the about Now list. He asked for the home mention to go on 2026-11-16, so don't reintroduce
  it there or anywhere else. Over-stating it reads as pleading and breaks the design rules
  above. It is *not* "looking for a third-year internship" any more. The contact statement
  reads `Available from February for front-end work.` and is the only other place the date
  appears, which Yae has left alone through several passes.
  **Gap, raised 2026-11-17, not filled:** the contact lead was deleted that day and it was
  the only place the site said he is `open to anywhere in the Netherlands`. About's `BASED`
  row gives Rotterdam as a location but says nothing about range. A recruiter outside
  Rotterdam now has no way to know he would travel. Folding it into the statement is the
  obvious fix; it is his copy, so ask.
- **Home order is deliberate**: hero → work → position → footer. Projects come first.
  Don't bury the work again, and don't pad the page back out with prose.
- **The four story blocks are gone** (SCHOOL / ORIGIN / DIRECTION / OFF SCREEN, removed
  2026-11-12 — he called them bulk text). That autobiography already lives in the about bio.
  The `.home-position` block (statement + HOW paragraph) is all the prose home gets. The old
  copy is in git if it's ever wanted on about.
- **The work section carries the page.** Each project is a block: title, one-line summary,
  credit, stack, VISIT/SOURCE link, and its screenshot. Screenshots are greyscale at 0.72 and
  go full colour on hover — that's what keeps four screenshots from turning the page into a
  colour swatch. **All four shots are one width** (`--shot-width: 47%`, the widest of the old
  set) — they ran 38/47/32/44% per `nth-child` until 2026-11-16, when Yae said the variation
  read as "much too messy" and asked for them matched to the biggest. That reverses the
  earlier rule here, so don't re-stagger them. The screenshots are all 1400x692-696, so one
  width makes them identical boxes rather than just equal columns.
  **The vertical `--shot-drop` still varies per `nth-child`** (0 / 4vh / 1.4vh / 6vh) and is
  now the only thing keeping the section off a plain grid. Don't flatten those as well
  without being asked. Knock-on worth watching: the shots are wider than the old average, so
  the work section is taller and the hijacked home scroll (`HOME_SCROLL_SPEED` 0.85) has more
  page to cover — raised 2026-11-16, speed left alone.
- **Credit before stack** (added 2026-11-13). Every project has a `credit` field — what he did
  and who with (`FULLSTACK \u00b7 SOLO`, `FRONT-END \u00b7 TEAM OF 3`). It renders first in
  `.home-work-meta` at 0.78 white, with the stack after it at `--home-dim`. That order is the
  point: someone hiring cares which half he built before they care that it's Next.js. Keep the
  brightness difference; two mono labels at the same value read as one run-on string.
- **Hovering a work row dims the other three** to 0.42 (added 2026-11-13, idea taken from
  signal-a.studio's `dimm`). It's inside `@media (hover: hover)` on purpose — a sticky `:hover`
  on touch would leave three rows faded for good — and scoped to `.is-in` so it can't light up a
  row that hasn't revealed yet. `:focus-within` gets the same treatment so tabbing matches the
  mouse. It's what makes a four-item list read as a choice instead of a short list.
- **The home ask is gone** (removed 2026-11-16). `Available from February` plus the big email
  address was its own section between the position and the footer; the footer already carries
  the same `mailto:` link four items along from LINKEDIN, so the ask was the same address
  twice in one scroll. Home now ends on the position and drops into the footer. Don't rebuild
  it — all of `.home-ask*` and `homeAvailability` were deleted.
- **The laptop is gone.** `AboutModel.jsx` and the 1.8MB `.glb` were deleted (2026-11-11) —
  1.8MB + ~155KB of three.js to spin a generic laptop that said nothing. `three` itself was
  dropped from `package.json` on 2026-11-13 (nothing imported it; the bundle didn't change, so
  it was never shipping). Don't reintroduce decoration that costs more than the content.
- **Project screenshots are `.webp`, 1400px wide** (converted 2026-11-12: the four PNGs were
  2.4MB, Melograph alone 1.97MB; they're now 55KB total). `convert` (ImageMagick) is
  available — `convert in.png -resize 1400x -quality 82 out.webp`. Any new screenshot goes
  through that before it ships. The PNGs are in git history.

- **Don't stack a third reference.** The home page already carries Dragonfly's structure *and*
  a palette within a few points of theirs. Generic patterns are fair game (sibling dimming, a
  role label, eased scroll); a site's *signature* device is not. Specifically asked about and
  rejected 2026-11-13: signal-a.studio's text-scramble effect (it's on 155 elements there and
  is the most-copied effect in this genre right now), their awards grid (he has none — a junior
  portfolio inventing proof is the worst possible move), and their habit of baking body copy
  into SVG, which would undo his own SEO work.
- **No separator glyphs in visible copy** (2026-11-25: "remove visible obvious ai design...
  any - or . in between letters or emojis"). The middot went from the two about spec rows
  and all four project credits; they are commas. The `↗` (`&#8599;`) came off VISIT/SOURCE
  and the external contact links: it is generic link chrome, and **U+2197 has an emoji
  presentation variant**, so on some platforms a monochrome UI was rendering a colour emoji.
  Removing it left two dead `gap: 6px` flex gaps behind, now gone as well.
  **Still there and not done, because it is his copy to cut:** `/` does the same job in
  **14 places** on the projects page (`NEXT.JS / REACT / JAVASCRIPT`, `GROUP PROJECT / 3
  DEVS`, `LIVE / V1.2.0`). It is the same pattern as the middot, just commoner. Three of
  them are not plain lists (`FRONT-END DEVELOPER / COACH APP` and the two `STATUS` rows mean
  "x, then y"), and **`homeWork` parses `STATUS` with `.split(' / ')[0]`**, so that row's
  format is load bearing. Raised 2026-11-25; ask before rewriting them.
- **Meta descriptions are visible copy.** All three in `index.html` carried an em dash and
  called him a `creative developer`, which contradicted `.about-role`, the bio and three of
  the four credits. They are the text Google and every social card show, so the copy rules
  apply to them exactly as they do on the page. Fixed 2026-11-25.
- **No em dashes in visible copy** (2026-11-16: "i dont want that inclueded"). They were in
  the contact lead, the home HOW paragraph and the about bio; all three now use a full stop
  or a colon. It is one of the loudest machine-written tells, so this is a copy rule, not a
  one-off edit. Code comments are fine.
- **Open, not fixed: home and about say the same sentence.** `homeEthos` has "how a layout
  holds at every width" and the about bio has "how a layout holds up at every width" — the
  same thought, nearly the same words, on the two pages that are supposed to carry different
  messages. Spotted 2026-11-16 while removing the dashes. Not touched, because which one
  gives it up is a content call.
- **Check copy against the project data.** The HOW paragraph claimed "two with a team, two on
  my own" — it's one solo and three team projects. Fixed 2026-11-13. Any sentence that counts
  or characterises the work has to be verified against the `projects` array, not written to
  sound good.

## The about page

**Rebuilt from nothing on 2026-12-01**, at Yae's second asking. He had said "start over" on
2026-11-30; I kept the stacked display name, the two-column bio composition and the
photographs and only replaced the middle, and he came back with *"i asked you specifically
to restart completely on that page. as in remove the fotos the whole layout is ruined"*.
**"Start over" means the page, not the section you think is wrong.**

Everything below is the page as it now stands. The history of what it replaced is at the
end, because the mistakes are the useful part.

### What the page is

Top to bottom, and that is the whole of it:

1. the `ABOUT` title and its rule (`SectionHeader`, same as projects and contact)
2. the name, centred, with the role and the city under it
3. a long drop
4. the bio, three short paragraphs
5. a long drop
6. `FIELD`, `SKILL`, `SPEAKS`, `NOW`
7. nothing. **No photographs.** The page ends on the last line of `NOW`.

- **Two tracks, and everything hangs on them.** `--about-label-col`
  (`clamp(120px, 25vw, 360px)`) and `--about-label-gap` are declared once on `.about-body`
  and used by both the bio and every `.about-entry`, so **the bio's left edge and every
  list's left edge are the same line.** The reference does not actually manage that; this
  does, and it is most of why the page holds together.
  **It is a plain track, not `minmax(..., max-content)`.** The widest label is `SPEAKS` —
  six characters, roughly 300px of Newsreader at the 68px cap against a 360px column, or
  21.6vw against 25vw mid-range. About 15% headroom on a pessimistic guess at the metrics,
  with the gap behind it if that guess is wrong. A content-sized track would instead let one
  long label silently re-align the bio.
- **The name is centred, and it is the only centred thing on the site.** That is the
  reference's shape — name, two caption lines, a long drop into the text — and it is what
  makes this read as a profile rather than as a third left-ruled index page.
- **The whole page is Newsreader at three sizes**: `ABOUT` at 52px, the name at up to 112px,
  the categories at up to 68px. The reference is one serif throughout. The sans is the bio
  and the list items; the mono is the role and city lines only.
- **The name is still the brightest thing** (`#f4f4f4`) and still the largest, 112px against
  the categories' 68px, so nothing under it competes.
- **There is one rule on the page, under `ABOUT`.** The bio's `border-top` went with the
  composition it belonged to. Don't add another.
- **The bio is three paragraphs**, not one block: a one-line fact, the why, the standard.
  Same words. **It is still my draft in his voice and still wants his edit.**
- **The city is in `.about-place`, under the role.** Not in the bio, and there is no `BASED`
  row any more.

### The lists

Yae sent `https://takuya-oshima.com/en/profile/` and asked for "the catgs the same as of this
project with the clean smooth and low cortisol lists", then sent screenshots. The reference
is `FIELD`, `SKILL` (sub-grouped), `AWARDS`, `CONTACT`.

- **`AWARDS` is left out** because he has none and an empty category is worse than no
  category. **`CONTACT` is its own page.** `SPEAKS` and `NOW` carry content that had nowhere
  else to go. **`SKILL` singular is the reference's convention, not English usage** — he
  knows, and it is a one-line change to `STACK`.
- **The categories are display type, not labels.** This is the thing the first pass got
  backwards, built from a text description before the screenshots arrived: they were 11px
  mono tracked `0.16em` at 0.42 white. On the reference `FIELD` is set about as large as a
  headline and the *list* is the quiet half. Now Newsreader at `clamp(34px, 4.8vw, 68px)`,
  0.82 white, `nowrap`.
  **Newsreader and not Instrument Serif**, which is closer to the reference's sharper face:
  `ABOUT` is Newsreader, so the categories echo the page's own title rather than importing
  the home page's voice. `var(--font-roman)` is a one-line change.
- **`align-items: start`, not `baseline`.** Baseline was right at 11px and is wrong at 68px —
  it throws the label's cap most of a line above the top of the list, and the reference has
  it slightly *below* the first item. **The most likely thing to need a nudge, and
  unverified.**
- **The gap between categories is `clamp(64px, 18vh, 230px)`.** The reference runs about
  280px on a 940px viewport and that air is most of why it reads calm. At the 104px the
  first pass used, the four blocks read as one block.
- **`SKILL`'s sub-groups are `Development` and `Design`** — the reference's own labels. The
  first pass invented `Languages` / `Frameworks` / `Tools`, which split one skill three ways
  and left nowhere for design to go. `Other` is left out for the same reason as `AWARDS`.
- **`.about-entry-groups` has three tracks for two groups; the third is empty on purpose.**
  It holds the two at the x positions the reference puts them at, leaves the right open the
  way `FIELD`'s single list does, and lets a third be added without re-laying anything out.
- **Group labels are LARGER and BRIGHTER than their items** (`clamp(15px, 1.15vw, 21px)` /
  0.88 against items at `clamp(14px, 1vw, 18px)` / 0.68). The first pass had them smaller and
  dimmer, so they read as captions on three lists rather than headings over them. Three
  levels, separated by face and case as well as size: **serif caps, sans sentence case, sans
  body.**
- **Everything in `Development` is evidenced by a shipped project** — the four projects' own
  `STACK` / `ROLE` rows, or this repo. The mapping is in a comment over `aboutDossier`.
  **Keep it that way.**
- **`Design` rests on a different kind of evidence and that matters.** Asked on 2026-12-01 he
  said: Figma now, the Adobe tools from school, where *"just a quick refresh and I will
  recognize it"*. Figma is current; Illustrator, Photoshop and Lightroom are schooling. Normal
  to list, and not nothing — but weaker than `Development`. **If the list ever has to be
  defended or tightened, those three are the line to cut, not Figma.**
- **Adobe XD is deliberately not listed** although the reference has it. Adobe stopped
  selling it in 2023, so it dates the whole list and reads as copied off a syllabus.
- **`FIELD` does not claim backend.** `NOW` already says he is learning enough to ship on his
  own; a `FIELD` row would repeat it and overstate it at once.
- **What makes the lists calm is nothing you add.** No bullets, no dashes, no rules between
  rows, no boxes — the only separator is space. The two levers are `line-height: 1.88` on the
  items (it was 1.35 as a spec sheet, where rows read as a short paragraph) and the shared
  label column. 1.88 was checked against the screenshots and is right.
- **No fact appears twice.** School once (`NOW`), the city once (`.about-place`), bouldering
  once (`NOW`). **If you add a row, check it against the bio and against `homeEthos` first** —
  the old bio duplicated "how a layout holds at every width" straight out of the home page.

### Motion

- **Everything below the name reveals on scroll.** One `IntersectionObserver` in `AboutView`,
  rooted on the view's own scroller, picks up anything marked `data-reveal`. The page is long
  enough that a load-time keyframe would play a screen below the fold and finish unseen.
- **The item stagger index is `--stagger`, set per item by React, not `nth-child`.** It was
  five `nth-child` rules, correct while five was the longest list, and it **broke silently
  the moment `Development` went to fifteen** — items 6 and up had no delay and would have
  arrived *before* the five meant to lead them. Don't put it back in CSS.
- **At the `still` tier the observer completes the reveal immediately** rather than skipping
  it. These start at `opacity: 0`; skipping would leave most of the page invisible. The
  reduced-motion block kills their transitions to match.
- **Nothing enters downward from the bottom of the page.** The old scrollbar-flash bug.

### The ending

Added 2026-12-01 — *"keep some space at the end so that the last content is readable properly.
and or add a short contact me thing or redirection to the contact page"*. The footer had just
come off this page, leaving nothing after `NOW`.

- **`.about-contact` is an `.about-entry`**, so it inherits the spine: the `CONTACT` label
  lands in the same column as FIELD / SKILL / SPEAKS / NOW, and the link in the same column as
  their items. An ending that sits outside the page's own grid reads as something bolted on.
  Its `margin-top` tracks the dossier's `row-gap` at both widths, so the gap above CONTACT is
  the gap between any two categories and the page ends on its own rhythm.
- **It names the channels rather than linking them** — "Email, LinkedIn, GitHub and a CV",
  one internal link. Four outbound links here would be the third copy of the same four, which
  is why the icon row came off in November.
- **An `<a href="#contact">`, not a button.** `#contact` is a real address — `getViewFromHash`
  reads it on load — so this survives a middle-click into a new tab. The `onClick` handler is
  only there because nothing in this app navigates on a hash change.
- **The five-dot chevron is in `--theme-color`, the only accent on the page.** That colour is
  the site's one signal for "this does something", and this is the only action on about, so
  the way out should be findable without hunting.
- **The bottom padding is `clamp(120px, 26vh, 330px)`** (`clamp(84px, 20vh, 190px)` under
  900px), up from 12vh / 8vh. 12vh was fine while the footer filled the last half-screen and
  left the last row of text sitting on the viewport's bottom edge once it did not. **If
  anything is ever added below the dossier, this figure is what keeps it readable** — don't
  trim it back to make room.

### What was removed, and don't bring it back without asking

- **The photographs.** Four of his own shots in a row under the text, built 2026-11-30 and
  rebuilt 2026-11-30 after the first version was "absurd". Deleted 2026-12-01 — *"remove the
  fotos the whole layout is ruined"*. `AboutGallery`, `.about-gallery*`, `.about-photo*`,
  `.about-note` and `bowl/tower/block/cloudmoon.avif` all went with it. **The ten originals
  are still tracked in `src/assets2`**, so they regenerate with
  `convert in.jpg -resize 900x -quality 74 out.avif`. `darkpool.avif` and `steps.avif` stay —
  those are contact's.
  **Knock-on: nothing on the site now says the contact photographs are his.** The bio used to.
  Worth raising with him; don't just add a line.
- **The two-line stacked name** at up to 184px in Space Grotesk 700, with the accent sweep
  across `SIMOES`. `.about-name-word`, `.is-last`, and the `about-name-reveal` and
  `about-name-line` keyframes are deleted. **That direction was his own pick on 2026-11-25**,
  over a staggered spread and a full-page datasheet — so it was not wrong then, it just is
  not this page.
- **The three-row spec sheet** (`STACK` / `LANGUAGES` / `BASED`) pushed down column 2, and the
  separate `Now` block. Both are in the dossier now.
- **The GitHub / LinkedIn / CV icon row** (2026-11-16): third copy of the same links, a
  generic brand icon set, and the source of the entry-animation scrollbar flash. **About has no
  outbound links at all**, and that is true again — the footer put four back below it for a few
  hours on 2026-12-01 and then came off this page. What ends the page instead is
  `.about-contact`, which is internal: it *names* the channels and sends you to the contact
  page rather than being a fourth copy of them.
- **The sector marks** (`sec-02` and friends, 2026-11-16). `SectionHeader` is `phase`,
  `title`, `extraClassName`.
- **`extraClassName="about-list-header"`** (2026-12-01): it matched no rule and never had one,
  the same dead attribute `.hero-logo` was.
- **A photograph of him.** Raised 2026-11-16, asked and declined 2026-11-25. Don't raise it
  again unless he does.
- **Never say he is moving away from front-end.** `NOW` reads "Learning enough backend to ship
  on my own", which supports YaeType's `FULLSTACK, SOLO` credit rather than undercutting the
  pitch.

## The contact page

Reworked 2026-11-16 after Yae said it "looks too ai ish". He was right. What made it read
that way, so none of it comes back:

- **Everything below the CONTACT title is one typeface** (2026-12-01, his instruction). He
  asked for "only 1 font for the availability text". The statement already was one font, so
  I asked what he was seeing and offered the four options; he picked all of it in Space
  Grotesk. The title stays Newsreader, same as ABOUT and PROJECTS.
  - **The address is Space Grotesk 400** at `clamp(20px, 2.6vw, 40px)` / `-0.025em`, which
    is roughly where the sans was before Newsreader italic took it on 2026-11-17 — a serif
    italic needs the extra size and the looser tracking to stay legible and a sans at those
    same numbers reads a size too big. `-0.025em` is the statement's own tracking on
    purpose: same face, same tracking, different size is one voice at two volumes. Weight
    400 and not 500 because it is now in direct comparison with the statement, and matching
    the weight leaves size alone to do the hierarchy.
  - **The channel links are Space Grotesk 500**, not the 700 the mono had. A monospace's
    stems are thin for their weight, so 700 here would land visibly heavier than what it
    replaced. Tracking went `0.16em → 0.18em` because a proportional face loses some of the
    tracked-label quality a monospace has for free. **Unverified** — there is no browser
    here to compare them in, so if it reads wrong it is the weight first.
  - **The photo counter is the sans with `font-variant-numeric: tabular-nums`.** The mono
    was doing one real job there — equal digit widths, so `01 / 02` does not jump — and
    tabular figures ask the sans for the same thing by name. It stays at 700 because it sits
    on an arbitrary photograph.
  - **There is no italic anywhere on the site now.** The address was the only one, so
    `ital` came out of the Newsreader request in `index.html` with it — a whole font file
    every visitor was fetching before first paint for one line of text. **Any italic has to
    go back in that link first**; `font-synthesis: none` means it would silently render
    upright otherwise.
  - **`--contact-rows` was recomputed** and no longer depends on font metrics at all. The
    address term follows its font-size (`1.08 * clamp(20px, 2.6vw, 40px)`), and the link
    term is now `1.2 *` because `.contact-minor-link` declares `line-height: 1.2`. It used
    to read `1.481`, which was Space Mono's own hhea line box — a number that was silently
    wrong the moment the typeface changed. Both factors are declared line-heights now.
    Checked at 901-1920px: the four links come to about 285-380px against 840-1808px of
    available width, so they cannot wrap and the row cannot grow past what is reserved.
- **The intro shutter is a CSS animation, not a gsap timeline** (2026-12-01). The bars cover
  the photo from CSS so nothing flashes before the clear, which meant gsap had to be in the
  entry chunk or the photo would sit covered waiting for it — and that was the only thing on
  the whole site forcing gsap in front of the first paint. `cubic-bezier(0.65, 0, 0.35, 1)`
  is easeInOutCubic, which is exactly what `power3.inOut` is, so the curve is the same one
  and not an approximation. The per-bar delays are `140ms + 55n`. gsap is now needed only
  when someone clicks to swap, and `handleSwapPhoto` awaits it and re-checks
  `timelineRef.current?.isActive()` on the far side of the await.
  `will-change: transform` came off `.contact-shutter span` with it: seven bars held a
  composited layer each for the life of the page to pay for an animation that runs once.

- **No accent word in the headline.** It was `Available from <span class="contact-highlight">
  February</span> for front-end work.` — colouring the one "important" word in the hero line
  is the single most recognisable template move there is, and at 54px it isn't the "small
  accent spend" section 3 allows. `.contact-highlight` is deleted. The page's entire accent
  budget is now one hairline that draws under the email address on hover.
- **The email address is Newsreader italic 400** (2026-11-16), at `clamp(22px, 2.9vw, 46px)`
  / `line-height: 1.08` / `-0.005em`. It was Space Grotesk 500 at `clamp(20px, 2.6vw, 40px)`
  / `-0.025em`; a serif italic at those numbers reads smaller and runs its letters together,
  so it is set larger and looser. **Why the serif and not a third voice**: the statement at
  the top of the page is Newsreader, so the two things that actually matter here now bracket
  the sans lead between them. **`font-style: italic` only works because the italic cut is in
  the `index.html` link** — `font-synthesis: none` means a roman-only load would leave it
  silently upright, with no false slant to hint anything is wrong.
- **The page titles (ABOUT / PROJECTS / CONTACT) are Newsreader**, not the sans
  (`.projects-list-header h1`, changed 2026-11-17 — one rule, all three pages). `48px → 52px`
  and `margin-top: 28px → 24px`, because serif caps read smaller than sans caps and the
  header is a fixed 70px box with `.projects-list-rule` pinned to its floor: at 52px the
  block is 68.7px, so there are 1.3px to spare and no more. The 900px query holds it at 48px
  in a 69px box. `font-optical-sizing: none` for the usual reason.
- **Email is primary, the rest are a link row.** It used to be four equal cards
  (`repeat(4, 1fr)` with divider borders), each a mono label over a value — the "three equal
  feature cards" tell, and it contradicted the lead copy claiming email is fastest. Now the
  address is display type and LINKEDIN / GITHUB / CV sit under it as small mono links. Don't
  flatten them back into a grid.
  **The `EMAIL` label above the address is gone** (2026-11-17). It was the last instance of
  the pattern the bullet below describes: a mono label restating what its value obviously
  is. An email address does not need to be told apart from anything else on that row.
- **Values that restated their labels are gone.** `LINKEDIN → JORGE SIMOES` (his own name,
  already the biggest thing on about), `GITHUB → YAEKUZA`, and `CV → DOWNLOAD PDF` under a
  label that already read CV. The label is the link now.
- **The CV hover-swap is gone.** A `position: absolute; inset: 0` overlay swapped the CV cell
  for ENGLISH / DUTCH on hover — hidden behind hover, awkward on touch, and a card filling in
  on hover is its own tell. It's two plain links: `CV (EN)` and `CV (NL)`.
- **The body split is 1.42fr / 1fr with `align-items: start`** and the photo dropped by
  `clamp(16px, 5vh, 64px)`. It was `1fr / 1.05fr` with both halves vertically centred — a
  centred hero split whose only asymmetry (that 1.05) was too small to see. Don't re-centre it.
- **There is no lead paragraph any more** (deleted 2026-11-17 at Yae's request, along with
  the `.contact-intro` wrapper it shared with the statement; the entry animation moved onto
  `.contact-statement`). It had already been rewritten once because it restated the headline.
  See the availability rule above for what went missing with it.
- **The statement sits at the foot of the band, not the top** (2026-11-17): `.contact-body`
  is `align-content: safe end`, so it reads straight into the EMAIL block below it. **`safe`
  is load bearing** — `.contact-body` is a scroll container, and a plain `end` would push the
  top of an overflowing statement out of reach with no way to scroll back to it.
- **Fixed in passing**: `.contact-view` was `overflow: hidden` with a photo whose
  `max-height` floor was 320px, so on a ~500px-tall viewport it clipped with no scrollbar.
  It's `overflow-y: auto` now, same as about.
- **CONTACT is page-centred, not column-centred** (2026-11-16). `SectionHeader` spans
  `grid-column: 1 / -1`, so the title lands where it does on about and projects, and its
  hairline runs the full page width.
- **Contact has exactly one line: the rule under CONTACT.** Both hairlines came off on
  2026-11-16 and the top one went back the same day at Yae's request; `.contact-channels`'
  `border-top` is gone for good, as are the figure's own side borders. So the page opens on a
  rule like about and projects do and then has nothing else — don't "balance" it by putting a
  line above the channels again.
  **`--project-line` must stay declared on `.contact-view`.** `.projects-list-rule` uses
  `background: var(--project-line)` with no fallback and the var is declared per view, not at
  `:root`, so removing it from contact doesn't inherit anything — it paints the line
  transparent. I removed it while both rules were off and had to put it back.
  Two knock-ons from losing the bottom rule, both still in place: the channels' `padding-top`
  went `18→24 / 2.6→3.4vh / 30→42px` because a gap now does the separating a rule was doing,
  and `--contact-band`'s subtraction went `350px → 364px` to pay for it — the view is
  `overflow: hidden`, so the three rows have to stay inside `100vh` or the channels clip.
- **The photo sits between the header rule and where the channels rule used to be, not the
  viewport edges** (changed 2026-11-16 —
  the full-bleed version lasted one turn; Yae wanted it bounded). `.contact-view` is a
  2-col x 3-row grid: header (row 1, both cols), `.contact-body` + `.contact-figure`
  (row 2), `.contact-channels` (row 3, both cols). The header rule is the photo band's top
  edge and the channels' `border-top` is its bottom edge. The `.contact-main` wrapper is
  gone — don't reintroduce it, the grid places all four children directly.
- **A downward entry animation on the last child of a scroll container flashes a scrollbar.**
  That was the "scrollbar visible on load" bug Yae reported 2026-11-16: `about-block-in` goes
  `from { translate3d(0, 16px, 0) }`, and `.contact-channels` was the last child of an
  `overflow-y: auto` column, so those 16px extended the scroll range for the length of the
  animation. Two fixes: the channels moved out of the scroller onto their own row, and
  `.contact-intro` now uses `contact-block-in`, which comes **from -14px**. Overflow past the
  *top* of a scroll container is not scrollable, so an upward entry can never do this.
  Only `.contact-body` scrolls now. **About had the same latent bug and it is gone**: it was
  `.about-foot`, the bottom-most child of `.about-view` (`overflow-y: auto`), and deleting
  that block removed it. Nothing bottom-most on about uses a downward entry any more, because
  row 2 is `minmax(0, 1fr)` and the aside is `align-content: start`, so neither column reaches
  the bottom edge on a viewport tall enough not to scroll.
- **`front-end` is wrapped in `.contact-keep` (`white-space: nowrap`).** Browsers break after
  a hyphen, so the statement was splitting as `front-` / `end work.` Any hyphenated word put
  into display type needs the same treatment.
- **The photo is a full-bleed column with a gsap shutter** (2026-11-16). The page is two
  columns now, not three stacked bands: `.contact-main` (header, body, channels) scrolls on
  the left, `.contact-figure` runs the full viewport height on the right at
  `clamp(300px, 40vw, 680px)` and is the only element on the site that touches the top and
  bottom edges. Clicking it cycles to the next photo.
- **How the shutter works.** Seven bars (`SHUTTER_BARS`) sit over the figure, covering it in
  CSS at `scaleY(1)` so nothing flashes before gsap runs. Intro clears them downward
  (`transform-origin: bottom`, scaleY → 0, 0.055s stagger). A swap closes them downward
  (`origin: top`, scaleY → 1), swaps the photo inside `.add()` while it is hidden, then
  clears downward again. **The origin flips between the two halves on purpose** — same
  origin both ways gives a symmetric open/close, which looks like a curtain instead of a
  wipe. Re-entrancy is guarded by `timelineRef.current?.isActive()`.
- **gsap is a real dependency again** (re-added 2026-11-16 at his request; I had removed it
  on the 13th because nothing imported it). It costs **+72KB raw / +27.6KB gzipped** — the
  bundle went 259.6KB → 331.5KB. This shutter is doable in CSS keyframes for free; he asked
  for gsap specifically, so it stays. Now that it is paid for, prefer gsap for any further
  sequenced animation rather than adding a second approach.
- **The statement is Space Grotesk 400** (`--font-sans`), `max-width: 8.1em`,
  `clamp(32px, 3.8vw, 64px)` / `line-height: 1` / `-0.025em`. It has been through the whole
  set: Instrument Serif, then Space Grotesk, then Newsreader, and back to Space Grotesk on
  2026-11-17 when Yae asked for **less sharp** a second time and picked the sans himself.
  A sans has no serifs to taper and one uniform stroke weight, so there is nowhere further
  to go in that direction — **if he asks again it is not the typeface, look at the size or
  the colour.**
  **Measured in `em`, not `ch`.** `ch` is the width of the font's own zero, and Space
  Grotesk's is about 16% wider than Newsreader's, so carrying the old `14ch` across would
  have widened this column and taken the width straight out of the photo. The size dropped
  in the same pass for the same reason; a sans at 58px carries about the weight this serif
  did at 66px, so it is a swap, not a demotion. **Anything that changes this element's
  typeface has to re-check `--contact-wide` and the text column with it** — the two compete
  for the same horizontal space and nothing else does.
  Contact still uses the serif twice, so this is not the page dropping it: the CONTACT title
  above and the email address below are both Newsreader.
- **`.contact-figure-index` (`01 / 03`) is the click affordance**, not decoration. A clickable
  photo with no hint is a control nobody finds. It also reports how many there are, which is
  the test for whether an index mark earns its place.
- **The layout is sized by whichever photo is showing** (2026-11-16, replacing the fixed
  40vw column). `.contact-view` is three columns — **text, empty, figure** (changed the same
  day: the photo was in the middle column with the slack on the right, which read as a pair
  sitting together on the left). The type is hard left, the photo's right edge sits on
  `--about-gutter` in line with the channel links below it, and the slack pools *between*
  them. Because the photo is right-aligned, a landscape shot grows leftward into that empty
  middle instead of pushing the page wider. `--contact-band` is the height of the middle row.
  React sets `--contact-shape` inline from each photo's own aspect ratio.
  **The band's subtraction is derived, not a constant** (2026-11-18, when Yae asked whether
  the photo could grow more). It was a flat `338px` standing for the header row plus the
  channels row, and it was **over by 33 to 73px** depending on the viewport: both rows are
  built from `vh` clamps, so a constant over-reserves most on short screens, which is exactly
  where the photo is smallest. `.contact-view` is `overflow: hidden` and the figure is
  height-bound on most laptops, so every pixel over-reserved there came straight off the
  photo and the leftover sat as dead space under the channels. It is now `--contact-rows`,
  which adds up the real rows: `138px` (the header's 68px margin over its fixed 70px box),
  then the channels top to bottom, then `8px` of slack so rounding cannot clip the links.
  **The `1.481` in it is Space Mono's own hhea line box**, read out of the TTF, not guessed.
  **Keep `--contact-rows` in step with `.contact-channels`** - change that block's padding,
  gap or type size and this has to follow, or the links clip.
  The band ceiling also went **`700px` to `780px`**, because a 1080p screen has about 742px
  spare and the old ceiling threw the difference away.
  **The figure is sized from two ceilings and never cropped** (2026-11-17, when Yae asked for
  it bigger). `--contact-cap` is how tall it may be (`band - drop`), `--contact-wide` how
  wide, and the figure takes
  `--contact-frame: min(var(--contact-cap), calc(var(--contact-wide) / var(--contact-shape)))`
  as its height, with width derived from that. Whichever ceiling binds decides the size and
  the other dimension follows the ratio.
  **Never put a `max-width` on `.contact-figure`.** It had `min(46vw, 820px)`, which clamped
  the width while the height stayed at the frame, so `object-fit: cover` quietly cropped the
  photo: 21% of it gone at 1512px wide, 18% at 1920. That is the exact thing this frame
  exists to prevent, and it is invisible unless you compare against the source file. A width
  ceiling belongs in `--contact-wide`, where the height follows it.
  `--contact-wide` is `min(58vw, 1180px, calc(100vw - 400px))`. The middle term went
  `1060px` to `1180px` on 2026-11-18: once the band stopped over-reserving, height no longer
  binds at 1920 wide and this became the ceiling instead. The third term reserves the
  text column; it was `470px` while the lead existed, because the lead's `ch` measure stopped
  shrinking once its font hit the 15px floor and the photo would squeeze the text instead of
  yielding. With the lead gone the column is the statement alone, which scales with `vw`, so
  the reserve only has to cover the ≥1640px case where the statement's size caps out. The
  statement also went `clamp(36px, 5vw, 82px) → clamp(34px, 4.4vw, 74px)` to hand the photo
  room; the text column is what the photo competes with, nothing else.
  **The reserve stays a flat `400px` on purpose.** Deriving it properly (the statement's real
  column plus a gutter-wide gap) would guarantee the space between the type and the photo,
  but it costs about 3% of photo at 1512x982 and 1200x900. Modelled and rejected 2026-11-18:
  the point of that block is that the photo only ever gets bigger. **The trade is that the
  gap between the two columns closes to about 23px just above the 900px breakpoint**, down
  from 60px. If Yae ever says the photo crowds the text, that is the number to move, and
  giving the reserve its real value is the fix.
  **Measured, every time.** The sizing here has been wrong twice by eye (the `max-width`
  crop, then this subtraction), and neither was visible without comparing against the source.
  Model it across viewports before shipping a change to this block: the three things to check
  are which ceiling binds, that no viewport gets *smaller*, and that
  `header + band + channels` still fits inside `100vh` at every size, since the view clips.
  **Why it is built this way:** the two photos are opposite orientations (687x1031 portrait,
  1471x981 landscape). Cropping both into one frame throws away most of the landscape shot;
  letting the frame change height would reflow the whole page on every swap. Fixing the
  height and deriving the width means both fill the band uncropped and only the column width
  moves — and that move is a 360ms transition that runs while the shutter bars are covering,
  with the timeline holding `+=0.42` before it opens so the frame is never seen resizing.
  **Any new photo must carry its real pixel ratio in `contactPhotos`** or the frame will
  crop it.
- **There are two photos**, both landscape and both 3:2: `darkpool.avif` 1471x981 and
  `steps.avif` 1470x980, a figure silhouetted at the top of a flight of steps against a
  clouded sky. `moon.avif` (687x1031 portrait) was dropped on 2026-11-16 — Yae called it
  the small asset, which it was: portrait meant it rendered at `frame x 0.666` against the
  others' `x 1.5`, so it was visibly half the size of the other two.
  That note used to say the file was untracked and must not be deleted; it had in fact been
  committed in `1192ff8`, so it was recoverable all along and **it was deleted on 2026-11-30**
  in the unused-asset sweep. It is in git history if it is ever wanted.
  Because both remaining photos share a ratio the frame width no longer changes on a swap,
  so the 360ms width transition and the timeline's `+=0.42` hold are currently no-ops. Both
  stay: the sizing is driven by `contactPhotos` data, and a portrait shot would need them
  again the moment one is added.
- **The photo hangs below the top of its row by `--contact-drop`** (`clamp(14px, 2.2vh, 34px)`,
  added 2026-11-16, trimmed 2026-11-17 because it was eating up to 44px of photo height) so it doesn't start level with the type. The drop is **subtracted from the
  frame, not added to the row** — it is subtracted in `--contact-cap`, which feeds
  `--contact-frame`, which the height *and* the width calc both use. Adding it as a plain `margin-top` instead
  would push a band-tall figure past a fixed-height grid track and straight over the EMAIL
  block. Deriving width from the frame is also what keeps the aspect ratio honest; derive it
  from the band and every photo stretches by the drop.
- **The photos are Yae's own photography, not portraits of him.** `moon.avif` is a crescent
  moon over a treeline; `darkpool.avif` is a player over a pool table under a strip light.
  Both monochrome, both very dark, both genuinely on-brand. They have real `alt` text because
  they are content, not decoration. **The about bio used to end on "bouldering or taking
  photos" and that line was cut on 2026-11-16** — now that his photographs carry a page,
  it is worth putting photography back into the bio. Raised, not done.
- **Both arrived as `.png` but were AVIF**, twice (`test.png`, `darkpoolportasset.png`).
  Renamed to `moon.avif` and `darkpool.avif` rather than re-encoded — converting an already
  compressed file only adds artifacts, and Vite handles `.avif` natively. **Check
  `identify` on anything Yae hands over**; the extension has been wrong every time so far.
  The three old PNGs (`img1/img2/img7`, 425KB) are deleted but in git history.
- **The figure has no border** (2026-11-16). It had `border-left` / `border-right` hairlines
  only, so the photo read as a slot cut between the header rule and the channels rule; the
  mobile stack had a full `1px` box. Yae asked for both gone. **Known consequence, unverified:
  the photos are near-black on a near-black page and now have nothing defining their edges** —
  if the moon shot dissolves into the background, that is why. Don't re-add a border without
  asking; a `background` a shade off black would be the quieter fix.
- **The swap control is conditional on `contactPhotos.length > 1`.** With one photo the figure
  renders as a `div` with no handler and no `01 / 02` index — a click target that cannot
  change anything is worse than nothing. With two it is a `button` again, automatically.
  `cursor: pointer` lives on `button.contact-figure`.

## The screen

Built 2026-12-02 from a reference Yae sent — the showreel panel on
[propagande.studio](https://propagande.studio/): a monitor standing in the dark, scanlined
and grainy, with player chrome printed on the glass. `Screen` in `src/App.jsx`, `.crt-*` in
`src/App.css`.

**It is in two places and it is one component.** The project detail, where it spans the page,
and `compact` for the four in home's work index — *"where is the home screen tv adition?"*,
asked after the first pass put it only on the detail view. Two components here would drift
within a week; the differences are CSS plus one line of JSX.

**Their version is a shader, and that route was refused.** Their stylesheet list contains
`ThreeScene.<hash>.css`, and the whole of it is one rule: `canvas { width: 100vw; height: 100svh;
position: fixed }`. The entire page is a three.js surface, so the curvature, the bloom and the
chromatic aberration are fragment-shader maths. three is around 150kB gzipped against a bundle
that is 81kB in total. Nobody should propose adding it for this.

**What CSS gets, and the one thing it does not.** Everything except bending the bitmap. There
is no barrel distortion without an SVG displacement filter, and that filter would re-run on
every frame of the video this box exists for — the most expensive thing on the site, to round
off four corners. Standing in for the bulge: an elliptical `border-radius`
(`15px / calc(15px * 1.75)`, so the corner is the shape a tube makes rather than the shape a
card makes) and a vignette that is heaviest in the corners, where curved glass would be turning
away from you.

**Four layers over the picture, in paint order, each belonging to a different physical thing.**
Get this order wrong and it stops reading as a screen:

| layer | what it is | where |
| --- | --- | --- |
| phosphor | 1px/3px scanlines, plus an RGB grille at 5% | `.crt-media::after` |
| roll | the slow band a camera picks up off an unsynced tube | `.crt-roll`, `z-index: 0` |
| glass | two chrome scrims, the theme bloom, an off-axis glare, the vignette | `.crt-screen::before`, `z-index: 1` |
| chrome | `STILL` / title / stack / `--:--`, mono 10px | `.crt-chrome`, `z-index: 2` |
| grain | over everything, **including the chrome** | `.crt-screen::after`, `z-index: 3` |

The grain is last because grain belongs to the camera, not to the screen. The roll is first
because it is light coming off the phosphor, so the vignette and glare are in front of it —
which also stops it brightening the corners, where it reads as a bug rather than as a tube.

**The grain is a 160px `feTurbulence` data URI, not a canvas.** The browser rasterizes the tile
once and tiles it; a canvas would be a surface to allocate and repaint per page, which is
exactly [what made the about page lag](#the-bugs-that-were-actually-causing-the-lag). It moves
on `steps(1, end)` — six jumps a second, not sixty — because film grain is discontinuous and
grain that slides reads as a texture sliding. The layer is 172% of the box (`inset: -36%`) so
the largest jump cannot expose an edge, and it moves by `transform`, so the jumps are composites
and not repaints.

**`--theme-color` drives the bloom, the status dot and the outer glow.** That is the part that
makes this ours rather than a copy of a studio's homepage: the screen answers to the same swatch
the rest of the site does.

**It is built for a video it does not have.** Yae is providing a screen recording of each project
being used. The swap is inside `Screen` and nowhere else: `<img>` becomes
`<video muted loop playsInline>`, `STILL` becomes `REEL`, and the `--:--` starts telling the
truth. `.crt-media video` is already in the stylesheet beside `.crt-media img` so that swap does
not need a trip back to the CSS.

**Why it moved out of the right column.** It was `.project-detail-shot`: a bordered `img` at
1919/949 sitting above the spec grid, about 660px wide on a laptop. Right for a still of a
landing page, wrong for a recording of someone clicking through an app, which at 660px is a
video of text nobody can read. It now spans the body — roughly twice the width — which is also
the reference's composition: the screen is the page and the writing surrounds it. The prose
column took the slack (`1fr/1.15fr` → `1.3fr/1fr`) and the spec grid has the right column to
itself. `16/9`, not the 2.01 the four screenshots actually are; they lose about 6% a side to
`object-fit`, which on a browser screenshot is window chrome.

### `.crt-compact`, the four on home

Three differences from the full-size one, and all three fall out of the same two facts: it is
about half the width, and there are four of them on one page.

- **No title and no stack in the chrome** — just `STILL` and `--:--`. Both are set in type
  inches away. On the detail view the centred title is an ident read at a distance; here it
  would be the same word twice at nearly the same size.
- **Grey at rest, colour when you reach for it.** This page already did that — four
  screenshots in colour turn it into a swatch — and it reads better on a screen than it did on
  a photograph, because a grey screen is a set that is off. The hover keys off
  `.home-work-item`, not off the screen, so pointing at the *writing* warms the picture, which
  is what the rule it replaced did.
- **Nothing moves until hover, and this one is not taste.** Four grain layers stepping six
  times a second, each carrying a blend mode, is four composited layers of work for three
  screens nobody is looking at. At rest the grain holds a frame and the roll is parked where
  it stands. One screen runs at a time: the one under the cursor.
- **The hover rules are gated on `[data-motion='full']` going in**, not left for the `calm`
  block to switch off. A hover rule reaches 0-4-1 and would outrank
  `:root[data-motion='calm'] .crt-screen::after` at 0-3-1, so an override after the fact
  loses. If you add another hover rule to a screen, check which way that comparison goes.
- **`.crt-compact` must stay after `.crt` in the stylesheet.** Both land on the same element
  and both set `--crt-radius` at the same specificity, so source order is the only thing
  deciding it. It lives directly under the base block for that reason, two hundred lines from
  the home rules it works with — a variant parked next to the thing it varies gets edited with
  it.

**Two things in here repeat something already on the page**, and both were kept deliberately —
raise them before changing them. The centred title is the second copy of the `<h2>` 40px above
it; it is there as a device ident, the way a broadcast burns a channel name into the corner, and
it is hidden below 420px where crowding would actually cost something. `--:--` is not a
placeholder for a real timecode — it is what a player shows with nothing loaded, which is true
right now and stops being true when the video lands.

## Lessons from the about gallery, which no longer exists

Built 2026-11-30, rebuilt hours later, deleted 2026-12-01. The component and the long
account of how it worked are gone; these four rules outlived it and apply to anything that
replaces it.

- **Never put `will-change: transform` on an element that holds full-size photographs.** The
  gallery had one, and because it contained every shot it force-promoted a single permanent
  composited layer of roughly **28MB of GPU texture, about 4000px tall**, which survived
  leaving the page. With an unthrottled `pointermove` driving two gsap setters at the mouse's
  poll rate (up to 1000Hz), that is what made Yae report **the whole site feeling laggy**.
- **His read of a performance problem will often be "missing animations". Check the counts
  before believing it.** All 18 keyframes were present and the animation declarations had
  gone *up*. It was jank, not absence, and taking the report literally sent me looking in the
  wrong place first.
- **Per-image width variation reads as "much too messy".** Rejected on the home screenshots
  2026-11-16, then rebuilt into the gallery anyway and rejected again. **The rule is about
  him, not about the home page.** One width, one height, straight edges.
- **Keep every photograph over Vite's 4096B inline limit**, or Vite base64s it into the main
  bundle where `loading="lazy"` means nothing. `cloudmoon.avif` hit 3047B and did exactly
  that. Check the build output names a file per photograph.
- **Check `identify` for EXIF before publishing any new photograph.** The `src/assets2`
  originals had none, but phone photographs usually carry GPS and the site is public.

## The site footer

**Home only.** It went on all four pages on 2026-12-01 and came off the other three the same
day — *"please keep the footer only on the home page"*. Read the removal note below before
putting it back anywhere.

- **It is uncovered, not scrolled to.** Home is two stacked layers: `.page-skin` (opaque,
  `z-index: 1`, `min-height: 100vh`) over `.site-footer-layer` (`position: sticky; bottom: 0;
  z-index: 0; height: 50vh`). The footer is pinned at the bottom of the scrollport from the
  first frame and the skin hides it; the last half-viewport of scroll slides the skin off.
  **The first attempt at putting this on the other three made it an ordinary last block**, and
  Yae rejected that in one line: it broke about and projects, and even where it happened to
  work it was a footer that *arrives*. Those are different gestures and the site wants the one.
- **The reveal is scroll progress, not an IntersectionObserver.** `useFooterReveal` measures
  how much scroll is left against the footer's own height. An observer is structurally wrong
  here: the footer is inside the viewport the entire time, just behind something, so an
  observer fires immediately.
- **The garden is built on `armed`, not on mount, and this is the one to not undo.** Yae
  reported the about page as laggy hours after the footer landed everywhere. `createGarden`
  sizes the canvas to its element, so a full-width by half-height footer on a 1080p screen
  allocates a backing store of roughly **16MB** and draws several hundred bezier segments
  immediately — a 16MB texture sitting under the whole length of every visitor's scroll, and
  about is the longest page, so about is where it showed. **This is the gallery's 28MB bug a
  second time** (see "Lessons from the about gallery", which says in as many words not to hold
  a large texture for something nobody has scrolled to). `armed` comes a viewport and a half
  before the bloom, which is enough warning for 5.5KB and a layout pass.
- **Both thresholds are cached and recomputed only on resize and from a `ResizeObserver` on
  the skin.** The scroll path reads `scrollTop` and compares two numbers, and a mirror ref
  means an ordinary scroll frame does no React work at all. It used to read `offsetHeight`,
  `scrollHeight` and `clientHeight` inside a rAF every frame.
- **The classes are `site-footer-*`, not `home-footer-*`, and that is deliberate.** Renaming
  them back the same day would be churn, and the one thing known about where this footer
  belongs is that it has moved once already.
- **What the round trip left behind on the other three pages is worth keeping.** Projects used
  to be a fixed frame with its list scrolling inside, and contact used to clip; both grow and
  scroll now, which is what `useEasedScroll` needs in order to ease anything. Two nested
  scrollers came out along the way — `.project-list` and `.contact-body`'s
  `overscroll-behavior: contain` — because a contained scroller inside the page scroller eats
  every wheel event aimed at it.
- **`.page-skin` must not go on a page with no footer under it.** Its opaque background and its
  `::after` hairline become a stray line across the bottom of the page. That is why the three
  views took their own layout back rather than keeping the wrapper.

### The eased scroll, on all four pages (it stayed)

Lifted out of HomeView into `useEasedScroll` on 2026-12-01 — *"ensure that all the pages have
the same smooth scroll as on the home page"*. It was home's alone because home was the only
page long enough to need it; about scrolled natively, and projects and contact did not scroll
at all until the footer gave them a reason to.

- **It cancels the native scroll and writes `scrollTop` from a rAF loop**, easing toward a
  target the wheel moves, and keys route through the same `glide` so space and the arrows do
  not snap while the wheel eases. `SCROLL_SPEED` 0.85, `SCROLL_EASE` 0.085 — unchanged, and
  renamed off `HOME_` since they are not home's.
- **Skipped below the `full` tier**, and that is a trade rather than a downgrade: easing puts
  the scroll on the main thread where it contends with everything else, and on a device already
  behind, a smooth scroll is the thing you feel being late. Native scroll goes to the
  compositor and cannot stutter this way.
- **Space never becomes a page-down on a focused button or link.** It was a latent bug while
  only home had this — home's own back-to-top could be clicked *and* page the view down from
  one keypress. Projects is a page made of buttons, so it would have been obvious there. The
  arrows still scroll from a focused control, which is what you want.
- **A nested scroller gets the wheel first, marked with `data-nested-scroll`.** The hook
  `preventDefault`s every wheel event on the page, so anything scrolling inside it has to be
  declared or its events vanish. Contact's statement is the only one — it keeps an `overflow-y`
  against a viewport too short for it. The guard checks the element can actually *take* the
  scroll before yielding: below 900px that statement is `overflow: visible`, which still
  reports a `scrollHeight` past its `clientHeight`, and handing the wheel to something that
  cannot move would drop the event. **Marked with an attribute, not sniffed with
  `getComputedStyle`** — that is a layout read and wheel events arrive at the mouse's report
  rate; the computed style is only consulted after the cheap test passes, which is next to
  never.
- **Known hole, left alone: BACK TO TOP clicked mid-glide does nothing.** It uses
  `scrollTo({ behavior: 'smooth' })`, and an active rAF loop writing `scrollTop` cancels that.
  A second click works, and in practice you have stopped scrolling before you reach the
  button. Routing it through `glide` would fix it and would also change home's back-to-top
  feel, which nobody asked for.
- `reportFrame` is fed by this loop, so the device watchdog now samples all four pages rather
  than only home.

## The boot gate

Added 2026-12-01 — *"user comes in the page and only sees jorge simoes and nothing else no
navbar no nothing. when the page is loaded properly the favicon will stop in one of the
directions north south west or east ... and then the content will show up with a fade in"*.

- **The hero mark no longer turns forever.** It turned for the life of the home page; making it
  a real indicator means it has to stop, so the spin now belongs to the boot gate and ends
  there. `will-change: transform` came off with it — a composited layer held for the whole
  visit by two copies of the mark, to spare one frame a promotion hitch.
- **The landing angle is the animation's own.** `hero-logo-turn` was already a four-step tick
  with an overshoot, resting at 90 / 180 / 270 / 360 and holding each for 15% of the cycle. So
  nothing measures an angle or animates to one: `useBoot` reads the running animation's
  `currentTime`, waits until the **middle** of the next plateau, and writes `animation: none`
  plus that plateau's angle inline. The plateaus are 600ms wide, so a `setTimeout` firing late
  under first-paint load still lands on the right angle with 300ms to spare either side.
  **If `hero-logo-turn` is ever re-timed, `MARK_DWELLS` has to be re-derived with it.**
- **Both copies of the name take `markAngle`.** The boot screen's and the home hero's. They are
  the same component centred the same way — `.hero-name` is absolute at 50/50 and `.home-hero`
  is a 100vh box at the top of the viewport — so matching the angle is the last thing needed
  to make the crossfade look like nothing happening.
- **"Loaded" is fonts plus the mark, deliberately not the `load` event.** `load` waits on every
  subresource, and what is left after those two — screenshots below the fold, a theme logo
  nobody has switched to — is not what anyone is waiting for. The name is Space Mono 700 and
  reflows visibly without it; the mark *is* the indicator.
- **`BOOT_MAX_MS` is not optional.** `document.fonts.ready` can hang indefinitely if Google
  Fonts is blocked, and a loader that can trap someone on a black screen is worse than an
  unstyled page. `BOOT_MIN_MS` is the other end: long enough that a warm cache reads as an
  indicator rather than a flicker.
- **`.page-content` is `inert` while booting, not just transparent.** Opacity alone hides
  nothing from Tab, a click or a screen reader.
- **Entry animations on the page behind are paused until the gate lifts** —
  `.portfolio-page:not(.is-booted) .view-layer *`. Every page animates itself in on mount and
  the gate sits over that for upwards of a second, so the whole entrance played out behind an
  opaque panel. Contact was where it showed: its shutter runs from 140ms to 1090ms and the
  gate lifts somewhere inside that, so the photo arrived with its bars frozen half-cleared.
  The `both` fill means a paused animation holds its from-state and its delay pauses with it,
  so nothing freezes mid-way and everything starts from the top. The universal descendant is
  deliberate — enumerating which elements have entry animations would need updating every
  time one is added.
- It covers every entry URL, so a deep link to `/#about` gets the same arrival as the front
  door. **Known and accepted:** about's reveal observers are geometric and fire behind the
  boot screen, so on a deep link that page fades in already revealed rather than staggering.
  The fade is the entrance there.

## Focus

Reworked 2026-12-01 — *"when the user pressing tab is able to locate himself on all of the
hyperlinks etc"*. Verified by rendering all four pages and walking every `a` and `button` in
DOM order; do that again rather than eyeballing it.

- **The menu toggle was not reachable at all.** It was a `<div>` with the click handler on the
  `<nav>` around it, so the only navigation on the site could not be tabbed to — and the
  collapsed pill made that worse, since there is nothing to see but five dots until something
  focuses it. It is a `<button>` with `aria-expanded` now. Moving the handler off the nav also
  stopped a click on the open panel's own background toggling the menu shut.
- **One ring, `--focus-ring`, on `.portfolio-page`.** It was eight separate
  `1px solid #ffffff` declarations and nothing at all on the toggle, the page links or the
  theme swatches. The fallback is `:where(.portfolio-page) :where(a, button, [tabindex])
  :focus-visible` — **`:where()` contributes no specificity**, so it weighs 0-0-1-0 and every
  bespoke `.something:focus-visible` still wins the properties it declares while inheriting the
  outline. Nothing interactive can end up with an invisible focus state.
- **Focus expands the pill**, because a keyboard user cannot hover. `expanded` is
  `open || hovered || focused`.
- **The scroll-hide uses `opacity`, not `autoAlpha`.** `autoAlpha` adds `visibility: hidden`,
  which takes the bar out of the tab order — and since the eased scroll routes the arrow keys
  through its glide, a keyboard user scrolling down would hide the menu and have no way back
  to it. `MENU_HIDDEN_Y` puts it wholly above the viewport so a cursor cannot reach it either
  way; it just stays tabbable, and focusing it calls the scroll handler's own `setHidden(false)`
  through `setHiddenRef`.
- **Escape closes the menu and returns focus to the toggle**, rather than dropping it on the
  body and making the next Tab start from the top of the page.
- **Focus leaving the nav closes it** — the keyboard's version of the outside click.
  `onBlur` is `focusout`, so it checks `relatedTarget` is outside before acting.
- **Space never activates a page-down on a focused button or link** — see the eased scroll.

## The nav menu

Rebuilt 2026-12-01 — *"i want it to be at all times only the 3 ... size and when hovered or
open its extends to its basic position as of now and too when user scrolls down it dissapears
and when user scrolls up it shows up… utilize gsap"*.

- **`--menu-open` is the entire open/closed animation: one number, 0 to 1.** gsap tweens
  exactly that property and CSS derives the width *and* the opacity of `>|<` and `MENU` from
  it. One animated value means those three cannot drift out of step, and it leaves the open
  width in CSS — which is why it can go on being `min(368px, 100vw - 16px)` and `100vw` on a
  phone **without JS measuring anything**. Don't replace this with a width tween.
- **It is registered with `@property` as a `<number>`.** gsap writes CSS variables unitless
  (confirmed in `CSSPlugin.js` — it reads the computed value and only appends a unit if the
  start had one), so the `calc()` is safe. The registration is the failure mode: a bad value
  gets dropped and falls back to 0 rather than invalidating the `width` that depends on it and
  collapsing the only navigation on the site.
- **The CSS `:hover` fallback is scoped `:not(.has-engine)`, and that is not belt-and-braces.**
  gsap reads the current computed value to tween *from*. If `:hover` were still setting it to
  1, the first hover of a visit would already be at 1 before gsap looked — and the one hover
  people notice most would be the one that did not animate. `.has-engine` lands when gsap does.
- **`.menu-top` is flex-centred with the mark and the label out of flow.** It was a
  `64px / 1fr / 64px` grid, which cannot survive the box closing to 54px: the side tracks
  alone are wider than that, so the dots would be shoved off centre on the way down.
- **`gsap.set(menu, { xPercent: -50, x: 0 })` runs before any `y` tween, and it is required.**
  gsap reads transforms from the computed matrix, so `translateX(-50%)` on a 54px pill comes
  back as `x: -27px`. Tweening `y` without normalising first would bake that in and the bar
  would sit a half-width off once it expanded.
- **Hide/show is imperative, off a ref, not React state.** It runs from a scroll handler and a
  `setState` per qualifying event would re-render the menu while the page is moving. Nothing in
  the DOM depends on it but a transform.
- **One capturing `scroll` listener on `window`, and nothing else works.** Every page is its
  own scroll container, so there is no window scroll to watch and no single element to attach
  to. Scroll events don't bubble but they *are* dispatched down the capture path, so one
  listener hears all four without the menu knowing which page is mounted. A changed
  `event.target` is treated as a page change, not a gesture.
- **It will not hide under a cursor or over an open panel** (`pinnedRef`), and not within
  `MENU_HIDE_AFTER` (90px) of the top, where vanishing reads as a glitch rather than as making
  room. `MENU_SCROLL_DELTA` (7px) is there so the jitter at the end of a flick doesn't flip it.
- **Hover is mouse-only** (`event.pointerType === 'mouse'`). A tap fires `pointerenter` too,
  and letting it through would leave a touch user expanded with nothing open. On touch the
  width is driven by `open` alone.
- **The toggle is a `<button>`, and it had to become one.** It was a `<div>` with the click
  handler on the `<nav>` around it, so the only navigation on the site could not be tabbed to
  at all — and the collapsed pill made that worse, since there is nothing to see but five dots
  until something focuses it. Fixed with the rest of the focus work; see [Focus](#focus). This
  bullet used to say "still not keyboard-reachable" long after it was.
- **The pill is fainter closed than open**, on the same `--menu-open` as everything else:
  34% of `--menu-line`'s tint at rest, all of it once open, so the fade is in step with the
  widening because it is the same number. It is a `color-mix` against the variable and not a
  second hard-coded colour, because `--menu-line` is not one value — the `calm` tier swaps it
  for a near-opaque dark panel, and an rgba() here would stop following it and leave that tier
  a bar you cannot see.
- **`-webkit-backdrop-filter` goes FIRST and the standard property second**, in all five places
  it appears. Not a style preference: the build collapses the pair and keeps whichever comes
  last, so with the standard one first **only `-webkit-backdrop-filter` shipped — and Firefox,
  which supports the standard property and not the prefix, got no blur on any of the menu
  chrome.** That went unnoticed from whenever the blur was added until 2026-12-02. If either
  line moves, check the built CSS still contains both.
- **The `backdrop-filter: blur(7px)` on `.menu-top` re-snapshots every frame of the width
  tween.** The `calm` tier already strips it. Watch this if the menu ever feels heavy.

### Three rebuilds, all reverted on 2026-12-02 — read this before proposing a fourth

Yae asked *"what can i change on the navbar in order for users to have it clear that it is a
menu. as a few werent able to figure it out"*. The discoverability problem was real and four
things caused it: the `>|<` glyph reads as a mark, not a control; the `MENU` label only appears
on hover; **there is no hover on a touch screen at all**; and a centred pill at the top of the
page sits where a logo sits. Three replacements were built and all three were thrown out.

| | what it was | why it ended |
| --- | --- | --- |
| `3ad1075` | a 3×3 grid button in the corner, opening a drawer over the top of the page | *"it looks horrendeus. please dont reuse anything"* |
| `2118fd7` → `2838c08` | a corner button saying `MENU`, opening a panel over the whole page; then halved timings, index numbers dropped, a photograph per page, and three separate hover treatments | *"bring back the old menu, i dont like the new one"* |
| the hovers inside it | a misregistered ghost copy; a second flower renderer (`createBloom`) invented for the menu; the real `createGarden` grown on the letters | glitchy, then *"remove it, it was a bad idea"* |

**What this means for a fourth attempt.** The discoverability analysis above still stands — it
was never what Yae rejected. What he rejected, twice, was replacing this menu's *form*. So a
fix that keeps the centred pill and the five-dot mark and changes only what the closed state
says has not been tried yet; everything that started by throwing the pill away has been.
**Don't start by rebuilding it.** And don't resurrect the photograph panel, the index numbers
or any of the three hovers: all of them were built, shipped and removed inside one day.

Everything from those three commits is gone from `src/` — the menu here is byte-identical to
`324cca7`. The only things kept out of that stretch are the boot-gate entry-animation pause
(documented under [the boot gate](#the-boot-gate)) and the project screen, which are not menu
work.

## Performance and device tiers

Added 2026-12-01, after Yae said things felt laggy and asked to "compile the project a bit
to prevent lag, or add a responsive system that adapts to the active device if possible".
Both were done. **The lag was never bundle size** — it was two layout thrashes and an
uncapped canvas. Measure before optimising here; this file records what was actually slow.

### The tier system (`src/device.js`)

Three tiers, written to `<html data-motion>` so CSS can read them: `full`, `calm`, `still`.
`startMotionWatch()` is called from `main.jsx` **before React mounts**, on purpose — a tier
that arrives after the first frame shows up as the page changing its mind.

- **`still` is `prefers-reduced-motion: reduce` under a new name.** It is a stated
  preference, not a capability, so **the watchdog can never overturn it in either
  direction**. The `@media (prefers-reduced-motion: reduce)` block still owns the CSS side.
- **`calm` has two routes in.** Up front: `navigator.deviceMemory <= 4` (Chromium-only, and
  rounded down to a power of two, so 4 means "4 or more but under 8" — the band worth
  catching), `hardwareConcurrency <= 4`, or `connection.saveData`. Then at runtime, the
  watchdog.
- **The watchdog measures this site's own cost, not a benchmark.** `reportFrame(delta)` is
  fed from inside the rAF loops that already run — the garden tick, the home scroll lerp and
  the gallery drift — and demotes when **10 of the last 30 frames** exceed **24ms**. It is
  deliberately **not** a bare rAF interval taken on an idle page: that measures the display's
  refresh rate, not the device. Deltas over 400ms clear the window, so a backgrounded tab or
  a resumed loop cannot demote a fast machine.
- **It only ever demotes, and only once.** A tier that could go back up would flip under
  someone mid-scroll and the cure would look like the disease.
- **`data-motion` is written unconditionally in `startMotionWatch`**, not through `apply()`,
  because `apply()` is a change-detector and the starting tier is already `full` — so on a
  fast device the attribute would never appear at all. A tier you cannot read in the element
  inspector is a tier nobody can check.
- **`useMotionTier()` is how components subscribe.** Reading `motionTier()` inside an effect
  catches the tier at setup and never hears about the change; the hook re-renders so the
  effect can tear its machinery back down. `prefersReducedMotion()` now just returns
  `motionTier() === 'still'` — one source of truth.

### What each tier turns off

- **`calm` drops the wheel-hijacked smooth scroll on home** and lets the browser scroll the
  element. That is a different trade, not just a downgrade: the eased version cancels the
  native scroll and writes `scrollTop` from a rAF loop every frame, which puts the scroll on
  the main thread to contend with everything else there. On a device already behind, a smooth
  scroll is the thing you feel being late. Native scroll is handed to the compositor.
- **`calm` drops blur, and only blur**, because blur is the one effect here whose cost does
  not scale with how little of it you can see. Two things: `menu-is-open` puts
  `filter: blur(4px)` on **every** `.view-layer`, so opening the menu re-rasterizes the whole
  viewport — on home that includes the footer canvas and four screenshots — and the 260ms
  transition does it every frame each way. On top of that sit **four `backdrop-filter:
  blur(7px)`** on the menu chrome, each snapshotting and blurring what is behind it, so over
  an already-blurred page the same pixels get blurred twice.
  **`--menu-line` is `#f2f2f20f`, about 6% white** — the menu is only legible because the
  blur separates it from the page. So `calm` also swaps it for a near-opaque `#0b0b0bf2`
  panel. That is a visible difference and the right one: a frosted panel three frames late is
  worse than a solid panel that is not.
- **`calm` clears the permanent `will-change` promotions** on the four menu icon dots, the
  four link rows, the LED bar and the hero mark. A running animation promotes itself and lets
  go afterwards.
- **`calm` freezes the screens but keeps their texture.** The grain layer stays exactly where
  it is — a still frame of noise is still grain, and the picture under it looks washed without
  it — it just stops stepping. The roll leaves the DOM and the tube does not warm up (no
  `crt-power`). `still` does the same through the `prefers-reduced-motion` block. The four on
  home are already frozen at rest at every tier; what `calm` takes off them is the hover.
- **`calm` stops the about gallery drifting and leaning.** The photographs still reveal — the
  observer does not need gsap — they just do not move. The garden drops to `dpr: 1` and stops
  tracking the cursor.

### The bugs that were actually causing the lag

- **`garden.js` called `getBoundingClientRect()` on every `pointermove`.** That is up to a
  thousand forced layout reads a second, each one landing in between the home scroll loop
  writing `scrollTop` — a read-after-write layout thrash. It ran **whether or not the canvas
  was on screen**, because the listener was attached for the whole life of the home page for
  a lean nobody could see yet. The handler now stores client coordinates and `draw()`
  converts them with **one rect read per frame, at a fixed point in it, before anything
  writes**. The listeners are bound only while the garden is actually drawing. This is the
  same bug the about gallery had on 2026-11-30 — **if a pointer handler touches layout, it is
  wrong.**
- **`dpr` was uncapped.** The backing store is its square, so an uncapped 3 on a phone is
  nine times the fill of a 1x screen, cleared and repainted every frame with several hundred
  bezier segments, for sharpness nobody can resolve past 2. Capped at 2, or 1 on `calm`.
- **`letters.indexOf(l)` ran inside the per-frame paint loop**, twice per frame. `forEach`
  already has the index.

### Code splitting

Entry chunk went **331.74 kB / 111.22 gzip to 253.80 / 80.21** — 28% off the gzipped
critical path. Nothing was removed; two things moved off it.

- **`gsap` is dynamically imported** via `src/motion.js`, which caches one promise (gsap
  keeps global state in its ticker, so two instances would both drive rAF). Only the contact
  shutter and the about gallery use it and **neither is on the home page**, where almost
  everyone arrives — so almost everyone was paying 27kB gzipped for something that never ran.
  `prefetchGsap()` runs from `App` on `requestIdleCallback`, so the chunk is in cache before
  anyone navigates; that is the difference between a lazy import being free and being a stall
  on the first click. Moving the shutter intro to CSS is what made this possible at all.
- **`garden.js` is dynamically imported** in `GardenName`. It is the largest single module
  and it draws one element at the very bottom of the home page behind a full page of
  scrolling. **The import starts on mount, not on `active`** — waiting for the footer to be
  revealed would save the download for people who never scroll that far, but the name is the
  content there, not decoration, and arriving at an empty canvas on a slow connection is
  worse. `GardenName` needs the `ready` **state**, not just the ref: the effects drive the
  garden from props, and a ref being filled in is not a render, so without it the garden
  would load and never be told to start.
- **The Newsreader italic came out of the `index.html` font request**, one fewer woff2 before
  first paint. See the contact section.

### How this was verified

No browser here, so **none of it has been looked at**. What was actually checked: `eslint`
clean, `vite build` clean, and both rebuilt pages rendered to HTML with
`renderToStaticMarkup` through a throwaway Vite SSR entry — which proves the markup and the
heading hierarchy, and proves nothing at all about how any of it looks.

## Deploy and dependencies

Reviewed 2026-11-13. The site is static — no server, no database, no forms, no inputs,
no `fetch`, no `localStorage`, no `innerHTML`. There is no injection surface of any kind
(SQL, XSS or otherwise) and adding one would be a deliberate decision, not an accident.
So the only things that can actually hurt this project are the deploy pipeline and
what gets published.

- **`package-lock.json` came back and was deleted again** (2026-11-30). It was gitignored
  and untracked, so it never reached CI, but its existence means `npm` was run in this repo
  at some point since the 13th. If it reappears, something is still calling npm here.
- **bun is the package manager, not npm.** CI runs `bun install --frozen-lockfile`, so
  `bun.lock` is the only lockfile that counts. `package-lock.json` was deleted and is now
  gitignored — **never run `npm install` or `npm uninstall` here.** I removed `three` with
  npm on 2026-11-13 and it silently didn't ship, because npm only touched the lockfile CI
  ignores. Two lockfiles mean local and CI can resolve different trees.
- **`three` and `gsap` are both gone** (2026-11-13). Neither was imported anywhere; the
  bundle was 260.80 kB before and after, so they were never shipping — they were pure
  install-time surface. Deps are now just `react` + `react-dom`.
- **`deploy.yml` scopes permissions per job.** The build job runs third-party code and
  must never get `id-token: write`. Keep it that way. `oven-sh/setup-bun` is SHA-pinned
  because it's third party and a tag can be moved; `actions/*` are left on major tags
  because that's GitHub themselves. `bun-version` is pinned so CI matches local.
  Honest limit: scoping permissions does *not* make the build job safe — anything running
  there can poison `dist` before upload. The pin and the frozen lockfile are what help.
- **Verify a deploy change by actually running CI's commands**: `rm -rf node_modules &&
  bun install --frozen-lockfile && bun run build`. The workflow itself can't be tested
  locally; if it fails, the last deploy keeps serving, so a broken run is one line to fix.
- **The CV PDFs are published to the open web.** `src/links.js` imports both with `?url`,
  so they land in `dist/assets/` at crawlable URLs, and `robots.txt` is `Allow: /`.
  Google indexes PDFs. Whatever PII is in them (phone, address, DOB) is public and cached
  permanently. Flagged to Yae 2026-11-13 — **if he hasn't stripped them, raise it again.**
  Also, both PDFs link `js.jorgesimoes@gmail.com` and GitHub `Jorgefort`, while the site
  uses `jorgesimoes096@gmail.com` and `yaekuza`. Two identities, bad look for a recruiter.
- **Known and accepted, not bugs**: Google Fonts is hotlinked (CLAUDE.md mandates it; the
  cost is visitor IPs going to Google and a render-blocking cross-origin stylesheet), the
  email sits in plain markup for scrapers (he wants people to email him), and `npm audit`
  moderates are dev-only `minimatch` reaching through eslint — don't `--force` it, that
  downgrades eslint for nothing. No CSP, because GitHub Pages can't set headers; a
  `<meta http-equiv>` CSP was offered and not taken up.

## Repo notes

- Vite + React, no router — pages are `view` state in `src/App.jsx` with `pushState` +
  `popstate`. A bare `<a href="#page">` will **not** navigate; call `onNavigate(page)`.
- `src/App.jsx` and `src/App.css` hold basically everything. Home, about, projects and
  contact are all views in that one file. **Editing it by slicing between two markers is how
  I deleted `ProjectsView` by accident on 2026-11-11** — match exact text, or check what sits
  between your two anchors first.
- `.home-view` is its own scroll container with hijacked wheel + smooth easing
  (`HOME_SCROLL_SPEED` 0.85, `HOME_SCROLL_EASE`). Adding page length makes the scroll feel
  slower — account for it. **The hijack only runs at the `full` motion tier** as of
  2026-12-01; below it the browser scrolls the element natively. See Performance and device
  tiers. **Every scroll input goes through the `glide(delta)` helper**, never
  `scrollTop` directly — it re-reads the element first so a native jump (tab to a link) can't
  desync the easing. Keyboard (arrows / space / PageUp-Down / Home / End) was wired through it
  on 2026-11-13; before that only `wheel` was handled, so keys snapped while the wheel eased.
  Touch is deliberately left native — the OS momentum scroll is better than our easing.
- **The spinning square beside the home story is gone** (removed 2026-11-11, he found it
  messy). All of it: markup, `.home-logo-pin*` CSS, the refs, `activeStoryIndex`, and the
  measured hero→pin handoff transforms. Don't rebuild any version of it. The story column
  is narrow on purpose and the right side of the page is meant to be empty.
- `@media (prefers-reduced-motion: reduce)` near the bottom of `App.css` kills the infinite
  animations. Any new `animation: … infinite` has to be added there. **Anything that starts
  at `opacity: 0` and is revealed by a class needs its transition killed there instead** —
  skipping the reveal rather than completing it leaves the element invisible. The
  `:root[data-motion='calm']` block sits directly above it and is a different thing: a
  capability, not a preference.
- **There are only two JS files besides the three big ones**: `src/device.js` (motion tiers)
  and `src/motion.js` (the cached gsap loader). Neither is large and both are documented in
  Performance and device tiers.
- Check it with `npx vite --port 5174` and `npx eslint src`.
