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

Content reviewed 2026-11-16, **layout rebuilt 2026-11-25** when Yae asked for "a cooler
design", **the lists rebuilt 2026-12-01**. Its failure mode is **saying the same four facts
three times in three different formats**, because the right column looks empty otherwise.
Watch for that specifically.

### The dossier (2026-12-01)

Yae sent `https://takuya-oshima.com/en/profile/` and asked to "start over, use what you find
useful", with "the catgs the same as of this project with the clean smooth and low cortisol
lists". The reference is uppercase section labels over flat one-item-per-line lists:
`FIELD`, `SKILL` (sub-grouped Development / Design / Other), `AWARDS`, `CONTACT`.

What replaced what: the three-row spec sheet pushed down column 2 and the separate `Now`
block below the bio are **both gone**, into four categorised entries spanning the full page
width below the bio. `.about-facts`, `.about-fact`, `.about-fact-label`, `.about-fact-value`,
`.about-now`, `.about-now-label`, `.about-now-list` and `.about-now-item` are all deleted —
don't look for them.

- **The categories are `FIELD`, `SKILL`, `SPEAKS`, `NOW`.** `FIELD` and `SKILL` come over
  from the reference verbatim because he asked for the same categories. **`SKILL` singular
  is the reference's convention, not English usage** — he was told, and it is a one-line
  change to `STACK` if he wants it. `AWARDS` is left out because he has none and an empty
  category is worse than no category; `CONTACT` is its own page here. `SPEAKS` and `NOW`
  carry the content the deleted blocks held.
- **Every item is evidenced by something already in `App.jsx`** — the four projects' own
  `STACK` / `ROLE` rows, or this repo. The mapping is in a comment over `aboutDossier`.
  **Nothing in those lists is a skill nobody has shipped with, and it has to stay that way.**
- **`SKILL`'s sub-groups are `Development` and `Design`** — the reference's own labels. The
  first pass invented `Languages` / `Frameworks` / `Tools`, which split one skill three ways
  and left nowhere for design to go. `Other` is the reference's third and is left out for the
  same reason `AWARDS` is: his is Planning, Direction, Sales, Web Marketing, SEO, Search Ads,
  and Yae has none of those.
- **The Design group rests on a different kind of evidence, and that matters.** Asked on
  2026-12-01, he said: Figma now, and the Adobe tools from school, where **"just a quick
  refresh and I will recognize it"**. So Figma is a current tool and Illustrator, Photoshop
  and Lightroom are schooling. That is a normal thing to list and it is not nothing, but it
  is a weaker claim than anything in `Development`, which is backed by shipped projects. **If
  this list ever has to be defended or tightened, those three are the line to cut — not
  Figma.**
- **Adobe XD is deliberately not listed** although the reference has it. Adobe stopped
  selling it in 2023, so listing it in 2026 dates the whole list and reads as copied off a
  school syllabus.
- **`FIELD` does not claim backend.** The `NOW` list already says he is learning enough to
  ship on his own; listing it as a field would repeat that and overstate it at the same time.
- **What makes the lists calm is nothing you add.** No bullets, no dashes, no rules between
  rows, no boxes. The only separator anywhere in the dossier is space. Hierarchy is carried
  by case, tracking and brightness — never by weight or lines. The two levers doing the work
  are `line-height: 1.88` on `.about-list-item` (it was 1.35 as a spec sheet, where the rows
  read as a paragraph that happened to be short) and one label column shared by all four
  entries. 1.88 was checked against the screenshots and is right — it is the only number the
  first pass got right.
- **The category labels are display type, not labels** — and the first pass got this exactly
  backwards. **Built 2026-12-01 from a text description of the reference, corrected the same
  day once Yae sent screenshots.** They were 11px mono, tracked `0.16em`, at 0.42 white. On
  the reference `FIELD` is set about as large as a headline and the *list* is the quiet half.
  With it the other way round the page read as a form with small grey captions. They are now
  Newsreader at `clamp(34px, 4.8vw, 68px)`, 0.82 white, `nowrap`.
  **Newsreader and not Instrument Serif**, which is actually closer to the reference's
  sharper face: `ABOUT` at the top of this page is Newsreader, so the categories echo the
  page's own title rather than importing the home page's voice. `var(--font-roman)` is a
  one-line change if he wants it sharper.
  0.82 and not the name's `#f4f4f4` because on a tall viewport `SIMOES` and `FIELD` are on
  screen together; 184px against 68px already settles which is which, so they do not also
  need to be the same brightness.
- **The label column is `minmax(clamp(120px, 25vw, 360px), max-content)`** on `.about-entry`,
  with the clamp declared once on `.about-dossier`. The clamp is a **floor**: it keeps all
  four labels on one spine and stops the column being sized by whichever word is longest,
  but a label that genuinely does not fit grows the track instead of colliding with the
  list. That guard matters now these are display sizes — `SPEAKS` at the cap is roughly
  250px of Newsreader and **there is no way to measure it here**.
- **`.about-entry` is `align-items: start`, not `baseline`.** Baseline alignment was right
  when the label was 11px and is wrong now: it puts the label's baseline on the first item's,
  which with a 68px label against an 18px item throws its cap most of a line above the top of
  the list — and on the reference the label's cap sits slightly *below* the first item.
  **This is the detail most likely to need a nudge**, and it is unverified.
- **The gap between categories is `clamp(64px, 18vh, 230px)`.** The reference runs about
  280px on a 940px viewport, and that air is most of why it reads calm. At the 104px the
  first pass used, the four blocks read as one block.
- **`.about-entry-groups` has three tracks for two groups and the third is empty on
  purpose.** It holds `Development` and `Design` at the same two x positions the reference
  puts them at, leaves the right of the page open the way `FIELD`'s single list does, and
  lets a third group be added later without re-laying anything out. `minmax(0, 1fr)` plus
  `min-width: 0` on `.about-group` and `.about-list`, because a grid item defaults to
  `min-width: auto` and "Web Audio API" would otherwise widen its own track.
- **Group labels are LARGER and BRIGHTER than their items** (`clamp(15px, 1.15vw, 21px)` at
  0.88 white against items at `clamp(14px, 1vw, 18px)` / 0.68). The first pass had them
  smaller and dimmer, so the three groups read as captions on three lists rather than as
  headings over them. They stay sans and sentence case, so the page's three levels separate
  by face and case as well as size: **serif caps, sans sentence case, sans body.**
- **Everything below the bio reveals on scroll, not on load.** The page is now about twice as
  tall, and the old load-time keyframes with delays would have played out a screen and a half
  below the fold and finished before anyone saw them. One `IntersectionObserver` in
  `AboutView`, rooted on the view's own scroller, picks up everything marked `data-reveal`.
  The stagger sits on `.about-list-item` and not on the entry, because an entry scrolled into
  view on its own would otherwise wait out its own stagger before showing anything.
  **The index is `--stagger`, set per item by React, not `nth-child`.** It was five
  `nth-child` rules, which was fine while five was the longest list and **broke silently the
  moment `Development` went to fifteen** — items 6 and up had no delay at all and would have
  arrived *before* the five meant to lead them. An index that comes from the data cannot go
  out of step with it. Don't put it back in CSS.
  **At the `still` tier the observer adds `.is-in` to everything immediately** — these
  elements start at `opacity: 0`, so skipping the reveal rather than completing it would
  leave the lower half of the page invisible. The reduced-motion block kills their
  transitions for the same reason.
- **`.about-role` is no longer the grid item — `.about-meta` wraps it.** Grid baseline
  alignment uses a box's *first* baseline, which is still the role's, so the role lands on
  the name's first line exactly as before and nothing has to compute it.
- **`.about-place` (`Rotterdam, NL`) replaces the `BASED` spec row**, at 0.32 white behind
  the role's 0.5. Net count of the city on the page is unchanged — don't also put it in the
  bio.
- **The 900px block puts the label above its list.** The desktop column is 25vw, about 90px
  on a phone, and `SPEAKS` is wider than that at any readable size — the spine stops being a
  spine and starts being a wrap. **The label stays display-sized there**
  (`clamp(30px, 9vw, 50px)`, scaling on vw so it is a headline relative to the phone):
  shrinking it back to a caption is the exact mistake the desktop version just came out of.
  `SKILL`'s groups stack, and `.about-list-item` drops to `line-height: 1.72`.
- **Nothing bottom-most enters downward.** The gallery is last and its photographs reveal on
  opacity alone. The dossier entries rise 8px, which is only safe because they are never the
  bottom-most thing and this page always scrolls now.

- **The name is the layout, not a headline** (2026-11-25). What it replaced: a big name, a
  role caption under it, then a 7fr/5fr split with the bio left and a spec sheet right,
  both columns starting on the same y and both getting a hairline at the same height. Every
  block in reading order, on a grid line. That is the textbook about page and the exact
  shape section 3 warns about; good copy does not fix it.
  Now `JORGE` and `SIMOES` are two stacked lines at `clamp(48px, 11.4vw, 184px)` /
  `line-height: 0.82`, and the other four blocks hang off them. **The chosen direction was
  "name becomes the layout"**, picked over a staggered spread and a full-page datasheet.
  He also said **no photograph of him**, asked directly, so stop raising it.
  - **The role sits on the first line's baseline**, out in the slack `JORGE` leaves, not in
    a caption slot under the name. It is a sibling grid item in column 2 with
    `align-self: baseline` on both it and `.about-name`, so **the browser finds that
    baseline and nothing has to compute it**. DOM order is still name then role, so the
    heading reads correctly. If a browser ever synthesises that baseline from the border box
    instead, the label lands near the top of the name block, which still reads deliberately.
  - **`.about-facts` is pushed `clamp(52px, 13vh, 168px)` down its column.** That margin is
    the single thing keeping the two halves off a shared top edge. Don't "tidy" it to zero.
  - **Column 1 is `minmax(0, auto)` and sized by the name.** `SIMOES` is **3.468em** in
    Space Grotesk 700 at `-0.02em`, so 638px at the 184px cap; column 2 never drops below
    382px down to the 901px breakpoint. Re-measure if the size or tracking changes, because
    `.about-view` is `overflow-x: hidden` and the words are `nowrap`, so an overflow is
    silently clipped rather than scrollable.
  - **`.about-now` enters from above** (`contact-block-in`). It is the bottom-most child of
    a scroll container and a downward entry there extends the scroll range and flashes a
    scrollbar. Same rule as contact.
  - **The spec sheet has no hairlines any more.** Three bordered rows in a narrow column is
    a card. Labels are right-aligned, values left, and the gap between them is the spine.
  - **The Now list has no dash in front of each item.** It was an `8x1px` `::before`, a
    bullet in all but name, and it went with the site's other separator glyphs.
- **The name is the brightest thing on the page.** `#f4f4f4` at weight 700. It was `#a8a8a8`
  while `.about-lead` sat at 0.92 white, so the body paragraph was literally brighter than
  the headline it sat under — size was doing all the hierarchy work on its own. The lead is
  0.86 now so it doesn't compete. The accent line that sweeps the name ends at `opacity: 0`
  (checked) — it's a sweep, not a permanent strikethrough. Leave it that way. It is drawn on
  **`SIMOES` alone** now, at exactly that word's width, which is why `.about-name` is a grid
  with `justify-items: start`.
- **The role label is `Front-end developer`.** It said `Software Developer`, which contradicted
  the bio, three of the four project credits, and the job he's looking for. Don't soften it
  back to something broader; vague is worse than narrow here.
- **No fact appears twice.** School is named once (the Now list), bouldering once (the Now
  list — it came out of the bio), Rotterdam once as a place (the `BASED` spec row). Before
  this, Rotterdam appeared three times, school twice and bouldering twice. If you add a row
  to this page, check it against the bio first.
- **Spec sheet is `STACK / LANGUAGES / BASED`.** `SCHOOL` came out because the Now list names
  it; `BASED` came in because `Rotterdam, NL` was an orphan note in the footer. `React Native`
  was added to the stack — Aria ships on it and the row omitted it.
- **The Now list sits behind the spec sheet** (0.6 white vs 0.86). Two blocks of the same size
  and brightness in one narrow column read as a single grey mass, which is what they were.
- **Never say he's moving away from front-end.** The Now list used to read `Moving from
  front-end into some backend`, on a page selling him for front-end work. It's now `Learning
  enough backend to ship on my own`, which supports YaeType's `FULLSTACK · SOLO` credit
  instead of undercutting the pitch.
- **The bio was rewritten 2026-11-16** and is now three sentences: age and origin, the
  shipping standard, photography. **It stops at exactly what nothing else on the site says.**
  What came out and why — check any replacement against this list:
  - `living in Rotterdam for school and work` — Rotterdam is the `BASED` row and school is
    the Now list. The old bio put the page's Rotterdam count at **three** and school at two,
    which is the exact failure this section warns about; the earlier pass claimed it was
    fixed and had not touched the bio.
  - `the part I keep coming back to is structure: how a layout holds up at every width` —
    `homeEthos` already says `how a layout holds at every width`. Same thought, nearly the
    same words, on the two pages that are meant to carry different messages. **Home keeps
    it.**
  - `Front-end is the whole of what I am aiming at` — `.about-role` directly above it reads
    `Front-end developer`.
  The photography line went **in** (`the ones on the contact page are mine`), which was the
  open recommendation from earlier that day: his photographs carry a page now, so the visitor
  needs to be told they are his. It deliberately does **not** count them — same rule as the
  project copy, a sentence that counts something breaks when the data changes.
- **Closed:** whether to put a photo of *him* on the page. Raised 2026-11-16, **asked and
  declined 2026-11-25**. Don't raise it again unless he brings it up.
- **The GitHub / LinkedIn / CV icon row is gone** (deleted 2026-11-16 with `src/AboutLinks.jsx`,
  `.about-foot` and `.about-link*`). Three reasons, any one of them enough: the contact page
  carries all of those links plus both CVs and the email, and the home footer carries two of
  them again, so this was the third copy; the design rules ban generic icon sets and it was a
  GitHub octocat, a LinkedIn mark and a document glyph; and it linked `CV (EN)` only while
  contact offers EN and NL. It was also the scrollbar-flash source above, and its
  `justify-content: space-between` had been doing nothing since it was left with one child.
  **About now has no outbound links at all** — that is the trade, and CONTACT is in the nav.
- **The sector marks are gone** (removed 2026-11-16, across all three pages). About said
  `sec-02`, projects `SECTOR 03`, contact `SECTOR 04` — two different formats for the same
  device, numbering that started at 02 because home never had one, and nothing anywhere that
  counted sections or navigated to them. Textbook borrowed chrome. `SectionHeader` no longer
  takes `sectorLabel` / `sectorClassName` / `sectorFirst`; it's `phase`, `title`,
  `extraClassName`. Don't reintroduce them without a nav that actually uses the numbers.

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

## The about gallery

Added 2026-11-30, when Yae asked for a major improvement and said to request whatever I
needed. The honest diagnosis was that the page had no material, not that it had the wrong
layout: three sentences, three spec rows and four Now items will not carry a page however
it is arranged. **The material was already in the repo** and nothing imported it.

- **One row, one width, four photographs, below the text.** Rebuilt 2026-11-30, hours after
  the first version, which Yae called "an absurd layout that looks horrendous". He was
  right twice over. It ran five photographs down the right-hand column at five widths and
  five horizontal offsets, which is **the exact device he rejected on the home screenshots
  on 2026-11-16** ("much too messy", matched to the widest) and which this file already
  says not to re-stagger. The rule is not about the home page, it is about him. And a
  column of five portraits runs ~4000px against a text column of ~1100px, so most of the
  page was an empty left half. Only `--drop` varies now, which is the home work section's
  surviving rule. **The text went back to the two-column composition from `71bd90a`**, the
  one he approved; do not squeeze it into a single spine to make room for images again.
- **All four are 3:4 portrait, and that is deliberate.** One width then gives one height
  and a straight row. The landscape `shore` shot was dropped for this: one odd ratio in a
  row of equal widths leaves exactly the ragged edge the one-width rule exists to prevent.
  Side by side the figures cannot collide, so these `--drift` values need none of the
  neighbour arithmetic the column version did.
- **Never put `will-change: transform` on the gallery.** It had one, and because the element
  holds every full-size photograph it force-promoted a single permanent composited layer of
  roughly **28MB of GPU texture, about 4000px tall**, which survived leaving the page. With
  an unthrottled `pointermove` driving two gsap setters at the mouse's poll rate (up to
  1000Hz) that is what made Yae report **the whole site feeling laggy** - and his read was
  "missing animations", which sent me looking in the wrong place first. **Check the counts
  before believing that**: all 18 keyframes were present and the animation declarations had
  gone up, so it was jank, not absence. Scroll and pointer now share one rAF tick.
- **Keep every photograph over Vite's 4096B inline limit.** `cloudmoon.avif` compressed to
  3047B, so Vite base64'd it into the main bundle, where it was eager-loaded with the JS
  instead of lazily fetched and the `loading="lazy"` on it meant nothing. Re-encoded higher.
  Check the build output names a file per photograph; one going missing from that list is
  the symptom.
- **Five of Yae's own photographs carry the right-hand column.** They came from
  `src/assets2`, ten phone shots that had been sitting unreferenced since October.
  Converted to AVIF at **900px** with `-strip`: `bowl` 18KB, `tower` 36KB, `block` 21KB,
  `cloudmoon` 6KB. **81KB for all four**, every one `loading="lazy"`. 1400px was the first
  pass and was more than twice the memory for no visible gain at the size they render.
  They are chosen as one body of work: all night, all structure and sky. **The other six
  are still in `src/assets2` and tracked** (the mall interior and the daylight shots were
  wrong for the set, not bad photographs) so a swap costs one `convert` and one import.
  **Check `identify` for EXIF before publishing any new one.** These had none, so no
  location data went out, but phone photographs usually carry GPS and the site is public.
- **Parallax is driven by scroll *progress*, not `scrollTop` and not measured positions.**
  Progress is 0..1 whatever the page height, so travel is bounded by `--drift` by
  construction, nothing needs re-measuring on resize, and nothing is read back from an
  element gsap is mid-transform on. Measuring would have meant `getBoundingClientRect` on
  elements that already carry a gsap transform, which feeds back into itself.
- **gsap core only. ScrollTrigger was considered and rejected**: it is installed and would
  have done the scroll half, but it is a 113KB plugin for nine lines of arithmetic. The
  whole component added **2.5KB**. CLAUDE.md's "prefer gsap for further sequenced
  animation" is about timelines; a continuous scroll mapping is not a sequence.
- **The pointer lean is gated on `(hover: hover) and (pointer: fine)`.** `pointermove`
  fires for touch, and a gallery that jumps under a finger is worse than one that sits
  still. Hovering one photograph dims the others, which is the home work rows' device.
- **Reveal is opacity only**, because gsap owns these elements' transforms and a CSS entry
  animation that also moved them would fight it every frame.
- **The bio is my draft in his voice and needs his edit.** Asked whether he or I should
  write it, he answered "find a balance between design and text", which answers length and
  not authorship. It is now two blocks: the bio proper, and `.about-note`, which earns the
  photographs being on the page. The old line pointing at the contact page went, because
  that was true when contact was the only place they appeared.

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
