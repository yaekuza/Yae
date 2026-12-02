import { memo, useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import GardenName from './GardenName'
import yaetypeShot from './assets/yaetypeSS.webp'
import melographShot from './assets/Melograph.webp'
import melostudioShot from './assets/melostudio.webp'
import ariaShot from './assets/Aria.webp'
import { cvHref, cvHrefNL, links } from './links'
import { motionTier, onMotionTier, reportFrame } from './device.js'
import { loadGsap } from './motion.js'
import blueLogo from './assets/bluelogo.png'
import orangeLogo from './assets/orangelogo.png'
import pinkLogo from './assets/pinklogo.png'
import darkpoolShot from './assets/darkpool.avif'
import stepsShot from './assets/steps.avif'

const themes = [
  { name: 'pink', color: '#df32aa', logo: pinkLogo },
  { name: 'ember', color: '#ff4b18', logo: orangeLogo },
  { name: 'violet', color: '#5517ff', logo: blueLogo },
]
const themeLogoSources = themes.map((theme) => theme.logo)

const pages = ['home', 'about', 'projects', 'contact']
const NAV_OUT_DURATION = 420
const NAV_SETTLE_DURATION = 900
const SCROLL_SPEED = 0.85
const SCROLL_EASE = 0.085
const homeStatement = ['INTERFACES', 'THAT MOVE', 'WITH INTENT']
const homeEthos =
  'Mostly the unglamorous parts: how a layout holds at every width, what moves and what stays put, and why one page feels calculated while the next feels thrown together. Four projects above: one built on my own, three with a team.'

const aboutProfile = {
  name: 'JORGE SIMOES',
  role: 'Front-end developer',
  place: 'Rotterdam, NL',
  /* Three paragraphs rather than one block, which is the reference's rhythm:
     a one-line fact, then the why, then the standard. Same words as the
     single paragraph they came from -- it is still my draft in his voice and
     still wants his edit. */
  paragraphs: [
    'I am 18, born in Portugal.',
    'I started building for the web because I wanted the things I had in my head to exist, and most of what I know since has come from shipping them badly first.',
    'I would rather put out one page that survives being used than five that only look finished.',
  ],
}

/* The page's ending. A list of facts is not one, and with the footer going
   back to home only on 2026-12-01 there was nothing after NOW at all --
   "keep some space at the end so that the last content is readable properly.
   and or add a short contact me thing or redirection to the contact page".
   Space alone would have been a page that stops; this gives it a last line
   that is also the way out.

   It names the channels rather than linking them. Four more outbound links
   here would be the third copy of the same four, which is exactly why the
   icon row came off this page in November. */
const aboutContact = {
  label: 'CONTACT',
  text: 'Email, LinkedIn, GitHub and a CV',
}

const aboutDossier = [
  {
    label: 'FIELD',
    items: [
      'Front-end development',
      'Interface design',
      'Motion and interaction',
      'Mobile apps',
      'Build and deploy',
    ],
  },
  {
    /* Development and Design, which are the reference's own sub-group labels.
       The first pass invented Languages / Frameworks / Tools, which split one
       skill three ways and left nowhere for design to go. `Other` is the
       reference's third and is left out for the same reason AWARDS is: his is
       Planning, Direction, Sales, Web Marketing, SEO, Search Ads, and Yae has
       none of those. */
    label: 'SKILL',
    groups: [
      {
        label: 'Development',
        items: [
          'HTML',
          'CSS',
          'SCSS',
          'JavaScript',
          'TypeScript',
          'React',
          'Next.js',
          'React Native',
          'Expo',
          'Solid.js',
          'Supabase',
          'Web Audio API',
          'GSAP',
          'Vite',
          'Git',
        ],
      },
      {
        /* Figma is what he uses now (he said so on 2026-12-01). The three
           Adobe tools rest on his schooling rather than on anything in this
           repo -- his words were that he knows them from school and would
           need "just a quick refresh". That is a normal thing to list and it
           is not nothing, but it is a weaker claim than the Development
           column, so if this list ever has to be tightened these are the
           line to cut, not Figma.
           Adobe XD is deliberately not here although the reference has it:
           Adobe stopped selling it in 2023, so listing it in 2026 dates the
           whole list and reads as copied off a syllabus. */
        label: 'Design',
        items: ['Figma', 'Illustrator', 'Photoshop', 'Lightroom'],
      },
    ],
  },
  {
    label: 'SPEAKS',
    items: ['Portuguese', 'English', 'Dutch'],
  },
  {
    label: 'NOW',
    items: [
      'Third year at Grafisch Lyceum Rotterdam',
      'Interning until February',
      'Learning enough backend to ship on my own',
      'Bouldering twice a week',
    ],
  },
]
const projects = [
  {
    title: 'YAETYPE',
    summary:
      'A typing trainer built around fast restarts, real word tests, and modes that keep practice from feeling like a drill.',
    language: 'NEXT.JS',
    credit: 'FULLSTACK, SOLO',
    href: 'https://yaetype.jorgesimoes.com',
    image: yaetypeShot,
    overview:
      'A typing test that stays out of your way. One line of text, instant restart on enter, and four ways to run a session: classic for a straight test, survival for pressure, multiplayer for racing someone, and custom for setting your own rules. Accounts keep your history so progress is measurable instead of a number you forget.',
    reason:
      'Every trainer I tried buried the test under settings or made mistakes feel punishing. I wanted one calm enough to sit in front of for an hour, so the interface holds a single focus point and everything else steps back until you ask for it.',
    meta: [
      ['ROLE', 'FULLSTACK DEVELOPER'],
      ['STACK', 'NEXT.JS / REACT / JAVASCRIPT'],
      ['BACKEND', 'DATABASE / LOGIN SYSTEM'],
      ['STATUS', 'LIVE / V1.2.0'],
    ],
  },
  {
    title: 'MELOGRAPH',
    summary:
      'A music archive where artists, charts and news sit in one browsable catalogue, built around smooth scroll and a cursor that reacts to the page.',
    language: 'NEXT.JS',
    credit: 'FRONT-END, TEAM OF 3',
    href: 'https://melograph.vercel.app',
    image: melographShot,
    overview:
      'A music platform that treats a catalogue like something worth looking at. Artists have their own pages with their songs and videos pulled in from iTunes and YouTube, a top 20 ranks what is charting, and a news section keeps the rest. Accounts sit on top of it so you can like what you find and keep it on your profile.',
    reason:
      'A school project with a small team where I took the front-end. Most music sites hand you a grid and stop there, so I spent the time on how it moves instead: smooth scrolling, a custom cursor, a spinning record on the landing page, and page transitions that make browsing feel continuous rather than like loading documents.',
    meta: [
      ['ROLE', 'FRONT-END DEVELOPER'],
      ['STACK', 'NEXT.JS / TYPESCRIPT / SCSS'],
      ['TEAM', 'GROUP PROJECT / 3 DEVS'],
      ['STATUS', 'LIVE / SCHOOL PROJECT'],
    ],
  },
  {
    title: 'MELOSTUDIO',
    summary:
      'A browser DAW where you build a beat in the timeline, publish it, and get feedback back from other producers.',
    language: 'SOLID.JS',
    credit: 'FRONT-END, TEAM OF 3',
    href: 'https://github.com/Gaspaco/MeloStudio',
    image: melostudioShot,
    overview:
      'Music production that runs in a tab. A studio with a timeline, piano roll, drum machine and synths on top of the Web Audio API, plus mic recording when you want to put something real on the track. Finished beats get published to a feed where other producers can listen, like and comment, so the work gets a reaction instead of sitting in a folder.',
    reason:
      'A team project where I worked on the front-end alongside another developer. Making a beat usually means installing a DAW first, and getting feedback on it means exporting and posting somewhere else entirely. Putting both in the browser removes the whole setup step, which is the part that stops people from starting.',
    meta: [
      ['ROLE', 'FRONT-END DEVELOPER'],
      ['STACK', 'SOLIDJS / TYPESCRIPT / WEB AUDIO'],
      ['TEAM', 'GROUP PROJECT / 3 DEVS'],
      ['STATUS', 'NOT DEPLOYED / SOURCE ON GITHUB'],
    ],
  },
  {
    title: 'ARIA',
    summary:
      'A health app that pairs people with a coach, where the coach writes the training and nutrition plans and the client follows them day to day.',
    language: 'REACT NATIVE',
    credit: 'FRONT-END, COACH SIDE',
    href: 'https://health-app-xi-five.vercel.app',
    image: ariaShot,
    overview:
      'Two apps sharing one account system. On the client side it tracks steps, sleep, runs on a map, mood and meals, with a recipe browser and a barcode scanner for logging food. On the coach side it turns into a caseload: clients request a coach, the coach accepts, then builds their workout and nutrition plans, keeps notes, watches progress and talks to them in chat.',
    reason:
      'A team project where I built the coach side. That half needed its own navigation, its own screens for assigning clients and editing their training courses, and permissions wide enough to let a coach change another account\u2019s plan without letting a client do the same, so part of the work sat in the backend rules rather than the interface.',
    meta: [
      ['ROLE', 'FRONT-END DEVELOPER / COACH APP'],
      ['STACK', 'REACT NATIVE / EXPO / TYPESCRIPT'],
      ['BACKEND', 'SUPABASE / AUTH / PERMISSIONS'],
      ['STATUS', 'LIVE / SCHOOL PROJECT'],
    ],
  },
]
const homeWork = projects.map((project) => ({
  title: project.title,
  summary: project.summary,
  credit: project.credit,
  stack: project.language,
  status: (project.meta.find(([key]) => key === 'STATUS')?.[1] ?? '').split(' / ')[0],
  href: project.href,
  image: project.image,
}))

const contactPhotos = [
  {
    src: darkpoolShot,
    ratio: 1471 / 981,
    alt: 'A player leaning over a pool table under a strip light in a dark hall.',
  },
  {
    src: stepsShot,
    ratio: 1470 / 980,
    alt: 'A figure silhouetted at the top of a long flight of steps, against a clouded sky with a tower block behind.',
  },
]
let lastContactPhotoIndex = -1

function pickContactPhotoIndex() {
  const index = Math.floor(Math.random() * contactPhotos.length)
  return index === lastContactPhotoIndex ? (index + 1) % contactPhotos.length : index
}
// Vertical bars that wipe the figure. They cover on the way in, the photo is
// swapped behind them, then they clear — so the swap itself is never seen.
const SHUTTER_BARS = [0, 1, 2, 3, 4, 5, 6]
const prefersReducedMotion = () => motionTier() === 'still'
const contactPrimary = {
  value: links.email,
  href: `mailto:${links.email}`,
}
// The old LINKEDIN/GITHUB values were his own name and handle, and CV's value
// was 'DOWNLOAD PDF' under a label already reading CV. The label is the link now.
const contactChannels = [
  { label: 'LINKEDIN', href: links.linkedin, external: true },
  { label: 'GITHUB', href: links.github, external: true },
  { label: 'CV (EN)', href: cvHref, filename: 'Jorge Simoes CV.pdf' },
  { label: 'CV (NL)', href: cvHrefNL, filename: 'Jorge Simoes CV (NL).pdf' },
]
const projectFilters = ['ALL', ...Array.from(new Set(projects.map((project) => project.language)))]

/* Re-renders the component that asks when the device gets demoted, so the
   effects that build the expensive machinery can tear it back down. Reading
   motionTier() inside an effect would catch the tier at setup and then never
   hear about the change. */
function useMotionTier() {
  const [tier, setTier] = useState(motionTier)

  useEffect(() => onMotionTier(setTier), [])

  return tier
}

/* Rebuilt from nothing on 2026-12-02, after the corner grid button and its
   top drawer -- "it looks horrendeus. please dont reuse anything". Nothing
   below is carried over from either that or the centred pill before it.

   What it is: a button in the top-right corner with the word MENU on it, and
   a panel that covers the whole page when it opens. No icon to decode, no
   partial coverage, no second layout for the page underneath.

   What is kept from the old one is behaviour rather than design -- the
   button still hides on the way down the page and comes back on the way up,
   Escape still closes, and the keyboard path is unchanged. Those were asked
   for separately and were not what was wrong. */

/* How far the button travels to clear the top of the screen: its own height
   and its offset, and a little over. */
/* One image per page, shown on the right of the open panel.

   Two photographs for four pages at the moment -- these are the contact
   page's, on loan until Yae provides the real set ("for now please utilize
   the 2 from the contact page"). **Swapping them is this object and nothing
   else**; nothing below counts them or cares that two pages share one.

   alt is empty on purpose wherever these are rendered: the link's own text
   is the content, and the photograph is there so the panel is not three
   quarters empty. Describing it would make a screen reader read every page
   name twice over. */
const menuPreviews = {
  home: darkpoolShot,
  about: stepsShot,
  projects: stepsShot,
  contact: darkpoolShot,
}

const MENU_HIDDEN_Y = -72
/* Travel before a scroll direction is believed, so the jitter at the end of
   a flick does not flip it. */
const MENU_SCROLL_DELTA = 7
/* And how far down hiding is allowed to begin. Near the top it reads as a
   glitch rather than as making room. */
const MENU_HIDE_AFTER = 90

/* Where the flower should sit for a given page: the vertical middle of that
   row, measured against the list. offsetTop and not getBoundingClientRect,
   because the rows carry a gsap transform while the panel is opening and a
   rect would report them mid-flight -- offsetTop is layout, which the
   transform does not touch. */
function rowCentre(list, page) {
  const row = list?.querySelector(`[data-page="${page}"]`)

  return row ? row.offsetTop + row.offsetHeight / 2 : 0
}

function PortfolioMenu({ activeThemeName, currentView, onNavigate, onOpenChange, onThemeSelect }) {
  const [open, setOpen] = useState(false)
  const [hoveredPage, setHoveredPage] = useState(null)
  const [bloomReady, setBloomReady] = useState(false)
  const [engine, setEngine] = useState(null)
  const buttonRef = useRef(null)
  const overlayRef = useRef(null)
  const listRef = useRef(null)
  const bloomCanvasRef = useRef(null)
  const bloomRef = useRef(null)
  const motion = useMotionTier()

  const openRef = useRef(false)
  const hiddenRef = useRef(false)
  /* The scroll handler's own show/hide, published so focus can reach it.
     Tabbing has to be able to bring the button back on its own: the eased
     scroll routes the arrow keys through its glide, so a keyboard user
     scrolling down hides it, and the way back cannot be "scroll up again". */
  const setHiddenRef = useRef(null)

  const toggleMenu = useCallback(() => {
    setHoveredPage(null)
    setOpen((current) => !current)
  }, [])

  /* Falls back to the page you are on, so the panel is never showing nothing
     -- which was the whole reason for the images. Cleared on close so the
     next opening starts from where you actually are rather than from
     whatever you last happened to pass over. */
  const previewPage = hoveredPage ?? currentView
  const themeColor = (themes.find((theme) => theme.name === activeThemeName) ?? themes[1]).color

  const handleNavigate = useCallback(
    (event, page) => {
      event.preventDefault()
      onNavigate(page)
      setHoveredPage(null)
      setOpen(false)
    },
    [onNavigate],
  )

  useEffect(() => {
    onOpenChange(open)
  }, [onOpenChange, open])

  useEffect(() => {
    openRef.current = open

    if (open) {
      setHiddenRef.current?.(false)
    }
  }, [open])

  /* gsap is a deferred chunk, so it is state and not a ref: the effects below
     drive the panel from props and have to run again once it exists, and a
     ref being filled in is not a render. */
  useEffect(() => {
    let live = true

    loadGsap().then((gsap) => {
      if (live) {
        setEngine(gsap)
      }
    })

    return () => {
      live = false
    }
  }, [])

  /* The panel sits at translate3d(0, -100%, 0) in CSS so it is already off
     the screen before anything has run. gsap reads transforms off the
     computed matrix, where that percentage has been resolved to pixels, so
     it would come back as y: -900px with yPercent: 0 -- and a tween to
     yPercent: 0 would leave it exactly where it was. Restating it as the
     percentage it actually is costs nothing and is what makes the tween
     below mean what it says. */
  useEffect(() => {
    if (engine && overlayRef.current) {
      engine.set(overlayRef.current, { yPercent: -100, y: 0 })
    }
  }, [engine])

  /* Two movements and no more, which is the whole sequence: the panel comes
     down, the rows arrive behind it. It reads as a surface drawn over the
     site and then filling, rather than a list flying in from off-screen.

     Halved on 2026-12-02 -- "make it somewhat quicker and there are too many
     animations". It was 0.72s on the panel with the rows starting at 0.3 and
     taking 0.6 over a 0.055 stagger, so the last row landed near 1.15s. It
     lands at 0.6 now, and the rows travel 18px instead of 34, because less
     distance reads as faster at the same duration. A menu is a thing you are
     passing through.

     yPercent and opacity only: one composited layer translating and some
     text fading, and nothing in here lays out while it moves. */
  useEffect(() => {
    const overlay = overlayRef.current

    if (!engine || !overlay) {
      return undefined
    }

    const rows = overlay.querySelectorAll('[data-menu-row]')
    const instant = motion === 'still'
    const timeline = engine.timeline()

    if (open) {
      timeline
        .to(overlay, {
          yPercent: 0,
          duration: instant ? 0 : 0.44,
          ease: 'power3.inOut',
          overwrite: 'auto',
        })
        .fromTo(
          rows,
          { y: instant ? 0 : 18, opacity: instant ? 1 : 0 },
          {
            y: 0,
            opacity: 1,
            duration: instant ? 0 : 0.34,
            stagger: instant ? 0 : 0.035,
            ease: 'power2.out',
            overwrite: 'auto',
          },
          instant ? 0 : 0.14,
        )
    } else {
      timeline
        .to(rows, {
          y: instant ? 0 : 8,
          opacity: 0,
          duration: instant ? 0 : 0.14,
          stagger: instant ? 0 : 0.02,
          ease: 'power2.in',
          overwrite: 'auto',
        })
        .to(
          overlay,
          {
            yPercent: -100,
            duration: instant ? 0 : 0.36,
            ease: 'power3.inOut',
            overwrite: 'auto',
          },
          instant ? 0 : 0.06,
        )
    }

    return () => {
      timeline.kill()
    }
  }, [engine, motion, open])

  /* The hover, and the only mark of where you are: one flower in the gutter
     the index numbers used to occupy, growing beside the page you are on and
     travelling to whichever you point at.

     It is the same rose the footer garden grows on its letters -- see
     createBloom. The hover before this was a misregistered copy of the word,
     which was a device invented for the menu and used nowhere else; this is
     the site's own artwork doing the job. One flower rather than four means
     moving between rows is a thing travelling, not four things blinking.

     Loaded with the garden chunk, on open rather than on mount, so a visitor
     who never opens the menu never fetches it. */
  useEffect(() => {
    const canvas = bloomCanvasRef.current

    if (!open || !canvas) {
      return undefined
    }

    let live = true

    import('./garden').then(({ createBloom }) => {
      if (!live) {
        return
      }

      bloomRef.current = createBloom(canvas, { instant: motion === 'still' })
      setBloomReady(true)
    })

    return () => {
      live = false
      bloomRef.current?.destroy()
      bloomRef.current = null
      setBloomReady(false)
    }
  }, [motion, open])

  /* Separate from creating it, and that is the whole design: moving the
     flower must not rebuild it, or hovering down the list would be four
     flowers each starting from a closed bud instead of one travelling. */
  useEffect(() => {
    if (!bloomReady) {
      return
    }

    bloomRef.current?.setColor(themeColor)
    bloomRef.current?.moveTo(rowCentre(listRef.current, previewPage))
  }, [bloomReady, previewPage, themeColor])

  /* Hide on the way down, show on the way up, driven imperatively rather than
     through state: this runs off a scroll handler and a setState per
     qualifying event would re-render the menu while the page is moving.

     One capturing listener on window, and that is the only thing that works
     here -- every page is its own scroll container, so there is no window
     scroll to watch and no single element to attach to. Scroll events do not
     bubble but they are dispatched down the capture path. */
  useEffect(() => {
    const button = buttonRef.current

    if (!engine || !button) {
      return undefined
    }

    let lastTop = 0
    let lastTarget = null

    const setHidden = (hide) => {
      if (hide === hiddenRef.current) {
        return
      }

      hiddenRef.current = hide

      /* opacity and not autoAlpha, which would add visibility: hidden and
         take the button out of the tab order. Since the same scroll that
         hides it can come from the arrow keys, that would leave a keyboard
         user with no way back to the only navigation on the site. At
         MENU_HIDDEN_Y it is wholly above the viewport, so a cursor cannot
         reach it either way; it just stays tabbable. */
      engine.to(button, {
        y: hide ? MENU_HIDDEN_Y : 0,
        opacity: hide ? 0 : 1,
        duration: motion === 'still' ? 0 : hide ? 0.28 : 0.4,
        ease: hide ? 'power2.in' : 'power3.out',
        overwrite: 'auto',
      })
    }

    setHiddenRef.current = setHidden

    const handleScroll = (event) => {
      const target = event.target === document ? document.scrollingElement : event.target
      const top = target?.scrollTop

      if (typeof top !== 'number') {
        return
      }

      // A different scroller is a page change, not a gesture.
      if (target !== lastTarget) {
        lastTarget = target
        lastTop = top
        setHidden(false)
        return
      }

      const delta = top - lastTop

      if (Math.abs(delta) < MENU_SCROLL_DELTA) {
        return
      }

      lastTop = top

      if (openRef.current) {
        setHidden(false)
        return
      }

      setHidden(top > MENU_HIDE_AFTER && delta > 0)
    }

    window.addEventListener('scroll', handleScroll, { capture: true, passive: true })

    return () => {
      setHiddenRef.current = null
      window.removeEventListener('scroll', handleScroll, { capture: true })
    }
  }, [engine, motion])

  useEffect(() => {
    if (!open) {
      return undefined
    }

    /* Escape closes it and puts focus back on the button, rather than
       dropping it on the body and making the next Tab start from the top of
       the page again. */
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setHoveredPage(null)
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <>
      {/* Above the panel, so it is still there to close with, and before it
          in the DOM so Tab reaches it first. A button and not a div with a
          handler on something else: it is the only navigation on the site
          and it has to be reachable from the keyboard. */}
      <button
        type="button"
        className={`menu-button ${open ? 'is-open' : ''}`}
        ref={buttonRef}
        aria-expanded={open}
        aria-controls="menu-overlay"
        onClick={toggleMenu}
      >
        {open ? 'CLOSE' : 'MENU'}
      </button>

      {/* inert, not aria-hidden: clicking a link closes the panel while that
          link still holds focus, and aria-hidden over a focused element is
          invalid. inert drops focus along with the accessibility exposure. */}
      <div
        className={[
          'menu-overlay',
          open ? 'is-open' : '',
          // Until gsap lands, a plain transform transition opens the panel,
          // so the only navigation on the site is never dead. From here on
          // gsap writes the transform inline and that rule is outranked --
          // without this class the two would ease the same property at once.
          engine ? 'has-engine' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        id="menu-overlay"
        ref={overlayRef}
        inert={!open}
      >
        <nav className="menu-panel" aria-label="Primary navigation">
          {/* A wrapper, because the canvas cannot be a child of the <ul> --
              a list may only contain list items, and the flower has to share
              a positioned box with the rows for offsetTop to mean the same
              thing to both. */}
          <div
            className="menu-pages"
            ref={listRef}
            onPointerLeave={() => setHoveredPage(null)}
          >
            {/* In the gutter the index numbers used to fill. aria-hidden
                because it says nothing a screen reader has not already been
                told by aria-current. */}
            <canvas className="menu-bloom" ref={bloomCanvasRef} aria-hidden="true" />

            <ul className="menu-pages-list">
              {pages.map((page) => (
                <li className="menu-page" key={page} data-menu-row="" data-page={page}>
                  <a
                    className="menu-page-link"
                    href={page === 'home' ? '#' : `#${page}`}
                    aria-current={page === currentView ? 'page' : undefined}
                    onClick={(event) => handleNavigate(event, page)}
                    onFocus={() => setHoveredPage(page)}
                    onPointerEnter={() => setHoveredPage(page)}
                  >
                    <span className="menu-page-name">{page}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Every image rendered and stacked, with opacity picking one,
              rather than swapping a src. A src swap decodes on the way in,
              so the first hover of each page would land on an empty frame;
              stacked, they are all decoded before the panel has finished
              opening and the change is a crossfade with nothing to wait for.

              aria-hidden because the four links beside it already say
              everything this is saying. */}
          <div className="menu-preview" aria-hidden="true" data-menu-row="">
            {pages.map((page) => (
              <img
                className={`menu-preview-shot ${page === previewPage ? 'is-shown' : ''}`}
                src={menuPreviews[page]}
                alt=""
                decoding="async"
                fetchPriority="low"
                key={page}
              />
            ))}
          </div>

          <div className="menu-foot" data-menu-row="">
            <span className="menu-foot-label">THEME</span>

            {/* Three names, not three swatches. They were coloured
                rectangles, which is the least clean thing that could sit in
                the foot of a panel like this and also asks you to guess what
                they do -- the only way to know was to click one. A word
                carries its own label, and setting each in its own colour
                keeps everything the swatches were saying. */}
            <div className="menu-themes">
              {themes.map((theme) => (
                <button
                  type="button"
                  className={`menu-theme ${activeThemeName === theme.name ? 'is-active' : ''}`}
                  style={{ '--swatch-color': theme.color }}
                  aria-pressed={activeThemeName === theme.name}
                  key={theme.name}
                  onClick={() => onThemeSelect(theme.name)}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}

/* The boot gate, 2026-12-01. "user comes in the page and only sees jorge
   simoes and nothing else no navbar no nothing. when the page is loaded
   properly the favicon will stop in one of the directions north south west
   or east ... and then the content will show up with a fade in."

   The mark used to turn forever on the home hero. Making it a real indicator
   means it has to stop, so the infinite spin is gone from the page and lives
   only here, for as long as there is something to wait for. */

/* Long enough that the mark is read as an indicator rather than seen as a
   flicker, on a repeat visit where the fonts are already cached and `ready`
   settles in about fifty milliseconds. */
const BOOT_MIN_MS = 450
/* And the escape hatch. If Google Fonts is blocked or slow, document.fonts
   .ready can hang for a long time or never settle at all, and a loader that
   can trap someone on a black screen is worse than an unstyled page. */
const BOOT_MAX_MS = 4000
/* A beat between the mark landing and the page arriving, so they read as two
   events and not one. */
const BOOT_SETTLE_MS = 160

const MARK_CYCLE_MS = 4000
/* Where hero-logo-turn comes to rest. It is already a four-step tick with a
   small overshoot on each quarter, not a constant spin: it reaches each
   angle at `at` and holds it until `at + 0.15` of the cycle. So the four
   cardinal stops Yae asked for are the animation's own, and landing on one
   is a matter of stopping the clock on a plateau rather than of choosing an
   angle and animating to it. */
const MARK_DWELLS = [
  { at: 0.1, angle: 90 },
  { at: 0.35, angle: 180 },
  { at: 0.6, angle: 270 },
  { at: 0.85, angle: 360 },
]
/* Aim at the middle of a plateau, not its leading edge. Each one is 600ms
   wide, so a setTimeout that fires late -- and under a first paint's worth of
   work it will -- still lands on the right angle with 300ms to spare either
   side. This is the whole reason no angle has to be measured. */
const MARK_DWELL_CENTRE = 0.075

function nextMarkStop(mark) {
  const animation =
    mark && typeof mark.getAnimations === 'function' ? mark.getAnimations()[0] : null
  const currentTime = animation ? Number(animation.currentTime) : Number.NaN

  /* No animation to read: reduced motion kills it outright, and so does an
     engine without the Web Animations API. Nothing is turning, so there is
     nothing to land -- take the rest position now. */
  if (!Number.isFinite(currentTime)) {
    return { wait: 0, angle: 0 }
  }

  const phase = ((currentTime % MARK_CYCLE_MS) + MARK_CYCLE_MS) % MARK_CYCLE_MS

  for (let i = 0; i < MARK_DWELLS.length; i += 1) {
    const centre = (MARK_DWELLS[i].at + MARK_DWELL_CENTRE) * MARK_CYCLE_MS

    if (centre > phase) {
      return { wait: centre - phase, angle: MARK_DWELLS[i].angle }
    }
  }

  // Past the last plateau: the first one of the next turn.
  const first = MARK_DWELLS[0]

  return {
    wait: MARK_CYCLE_MS - phase + (first.at + MARK_DWELL_CENTRE) * MARK_CYCLE_MS,
    angle: first.angle,
  }
}

/* Returns the angle the mark has stopped at -- null while it is still
   turning -- and whether the page behind may come in yet. */
function useBoot(markRef) {
  const [markAngle, setMarkAngle] = useState(null)
  const [booted, setBooted] = useState(false)

  useEffect(() => {
    let live = true
    let fired = false
    const timers = []
    const startedAt = performance.now()

    const land = () => {
      if (fired || !live) {
        return
      }

      fired = true

      const { wait, angle } = nextMarkStop(markRef.current)

      timers.push(
        window.setTimeout(() => {
          if (!live) {
            return
          }

          setMarkAngle(angle)
          timers.push(
            window.setTimeout(() => {
              if (live) {
                setBooted(true)
              }
            }, BOOT_SETTLE_MS),
          )
        }, wait),
      )
    }

    /* What "loaded properly" is taken to mean, and deliberately not the load
       event. That waits on every subresource, and the things left after
       these two -- project screenshots below the fold, a theme logo nobody
       has switched to -- are not what anyone is waiting for. These two are:
       the fonts, because the name is set in Space Mono 700 and reflows
       visibly without it, and the mark, because it is the indicator. */
    const fonts = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve()

    const mark = new Promise((resolve) => {
      const node = markRef.current

      if (!node || node.complete) {
        resolve()
        return
      }

      node.addEventListener('load', resolve, { once: true })
      node.addEventListener('error', resolve, { once: true })
    })

    Promise.all([fonts, mark]).then(() => {
      if (!live) {
        return
      }

      timers.push(
        window.setTimeout(land, Math.max(0, BOOT_MIN_MS - (performance.now() - startedAt))),
      )
    })

    timers.push(window.setTimeout(land, BOOT_MAX_MS))

    return () => {
      live = false
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [markRef])

  return { booted, markAngle }
}

/* `markAngle` is null while the mark is still turning and a cardinal once the
   boot gate has landed it. Both copies of the name take it -- the one on the
   boot screen and the one on the home hero -- so that when the boot screen
   fades out over the hero behind it, the two marks are at the same angle and
   the crossfade is invisible. They are otherwise identical by construction,
   being the same component centred the same way. */
function HeroName({ logo, markAngle, markRef }) {
  return (
    <h1 className="hero-name" aria-label="Jorge Simões">
      <span className="hero-first" aria-hidden="true">
        JORGE
      </span>
      <span className="hero-last" aria-hidden="true">
        SIM
        {/* No className: there is no .hero-logo rule and there was never one.
            The mark is styled by `.hero-name img`, which at 0-0-1-1 also beats
            a 0-0-1-0 class selector -- so the attribute was both dead and a
            trap for whoever tried to use it. */}
        <img
          ref={markRef}
          src={logo}
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          style={
            markAngle == null
              ? undefined
              : { animation: 'none', transform: `rotate(${markAngle}deg)` }
          }
        />
        ES
      </span>
    </h1>
  )
}

const ScrollIndicator = memo(function ScrollIndicator({ hidden }) {
  return (
    <div className={`scroll-indicator ${hidden ? 'is-hidden' : ''}`} aria-hidden="true">
      <span className="scroll-indicator-mark">
        <span />
        <span />
        <span />
        <span />
        <span />
      </span>
    </div>
  )
})

const HomeStatement = memo(function HomeStatement({ lines }) {
  return (
    <h2 className="home-statement">
      {lines.map((line) => (
        <span className="home-statement-line" data-reveal="" key={line}>
          <span>{line}</span>
        </span>
      ))}
    </h2>
  )
})

const HomeWorkIndex = memo(function HomeWorkIndex({ onNavigate }) {
  return (
    <div className="home-work-list">
      {homeWork.map((entry) => (
        <article className="home-work-item" data-reveal="" key={entry.title}>
          <div className="home-work-text">
            <h3 className="home-work-title">
              {/* Stretched link: the whole block opens the write-up, while the
                  live link below stays clickable on its own. */}
              <a
                className="home-work-open"
                href="#projects"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate('projects')
                }}
              >
                {entry.title}
              </a>
            </h3>

            <p className="home-work-summary">{entry.summary}</p>

            <div className="home-work-meta">
              <span className="home-work-credit">{entry.credit}</span>
              <span className="home-work-stack">{entry.stack}</span>
              <a
                className="home-work-live"
                href={entry.href}
                target="_blank"
                rel="noreferrer"
              >
                {entry.status === 'LIVE' ? 'VISIT' : 'SOURCE'}
              </a>
            </div>
          </div>

          <div className="home-work-shot">
            <img src={entry.image} alt="" loading="lazy" decoding="async" />
          </div>
        </article>
      ))}
    </div>
  )
})

/* The eased scroll, on all four pages from 2026-12-01. It was home's alone,
   written when home was the only page long enough to scroll; about scrolled
   natively and projects and contact did not scroll at all until the footer
   gave them a reason to.

   It cancels the native scroll and writes scrollTop from a rAF loop, easing
   toward a target the wheel moves. Keys route through the same glide, so
   space and the arrows do not snap while the wheel eases.

   Below the `full` tier the whole thing is skipped and the browser scrolls
   the element itself. That is not a downgrade so much as a different trade:
   easing puts the scroll on the main thread, where it contends with
   everything else there, and on a device that is already behind a smooth
   scroll is the thing you feel being late. Native scroll is handed to the
   compositor and cannot stutter this way. */
function useEasedScroll(scrollerRef) {
  const motion = useMotionTier()

  useEffect(() => {
    const scrollEl = scrollerRef.current

    if (!scrollEl || motion !== 'full') {
      return undefined
    }

    let frame = null
    let lastFrame = null
    let target = scrollEl.scrollTop
    let current = target

    const tick = (timestamp) => {
      if (lastFrame != null) {
        reportFrame(timestamp - lastFrame)
      }

      lastFrame = timestamp

      const distance = target - current

      if (Math.abs(distance) < 0.5) {
        current = target
        scrollEl.scrollTop = current
        frame = null
        lastFrame = null
        return
      }

      current += distance * SCROLL_EASE
      scrollEl.scrollTop = current
      frame = window.requestAnimationFrame(tick)
    }

    // Picks the easing up from wherever the element actually is, so a native
    // scroll (a tab-to-link jump, or the footer's back-to-top) does not leave
    // target behind.
    const glide = (delta) => {
      if (frame === null) {
        current = scrollEl.scrollTop
        target = current
      }

      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight
      target = Math.min(maxScroll, Math.max(0, target + delta))

      if (frame === null) {
        lastFrame = null
        frame = window.requestAnimationFrame(tick)
      }
    }

    /* A scroller inside the scroller gets the wheel first, for as long as it
       has somewhere to go. Without this the hijack below would swallow every
       wheel event over one, because it preventDefaults the lot -- and contact
       has one: the statement keeps an overflow-y against the rare viewport
       too short for it. Marked with an attribute rather than sniffed with
       getComputedStyle, which is a layout read, and wheel events arrive at
       the rate the mouse reports. */
    const nestedCanTake = (node, delta) => {
      const nested =
        node instanceof Element ? node.closest('[data-nested-scroll]') : null

      if (!nested || nested === scrollEl || !scrollEl.contains(nested)) {
        return false
      }

      const room = nested.scrollHeight - nested.clientHeight

      if (room <= 0) {
        return false
      }

      /* Overflowing is not the same as scrolling. Below 900px contact's
         statement is overflow: visible, which still reports a scrollHeight
         past its clientHeight -- and handing the wheel to something that
         cannot take it would drop the event entirely. The computed style is
         only read once the cheap test above has passed, which for a one
         sentence statement is next to never. */
      if (!['auto', 'scroll', 'overlay'].includes(getComputedStyle(nested).overflowY)) {
        return false
      }

      return delta > 0 ? nested.scrollTop < room - 1 : nested.scrollTop > 1
    }

    const handleWheel = (event) => {
      // The menu's own wheel lock runs first in the capture phase.
      if (event.defaultPrevented) {
        return
      }

      let delta = event.deltaY

      if (event.deltaMode === 1) {
        delta *= 16
      } else if (event.deltaMode === 2) {
        delta *= scrollEl.clientHeight
      }

      if (nestedCanTake(event.target, delta)) {
        return
      }

      event.preventDefault()
      glide(delta * SCROLL_SPEED)
    }

    const handleKey = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      const node = event.target

      if (
        node instanceof HTMLElement &&
        (node.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(node.tagName))
      ) {
        return
      }

      /* Space is how you activate a focused button or link, so it never
         becomes a page-down on one. This matters more now than it did when
         only home had this: projects is a page made of buttons, and so is
         the footer's back-to-top on every page. The arrows still scroll
         from a focused control, which is what you want. */
      if (
        node instanceof HTMLElement &&
        ['BUTTON', 'A'].includes(node.tagName) &&
        (event.key === ' ' || event.key === 'Enter')
      ) {
        return
      }

      const page = scrollEl.clientHeight * 0.88
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight
      let delta

      switch (event.key) {
        case 'ArrowDown':
          delta = 72
          break
        case 'ArrowUp':
          delta = -72
          break
        case 'PageDown':
          delta = page
          break
        case 'PageUp':
          delta = -page
          break
        case ' ':
          delta = event.shiftKey ? -page : page
          break
        case 'Home':
          delta = -maxScroll
          break
        case 'End':
          delta = maxScroll
          break
        default:
          return
      }

      event.preventDefault()
      glide(delta)
    }

    scrollEl.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKey)

    return () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame)
      }

      scrollEl.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKey)
    }
  }, [motion, scrollerRef])
}

/* How far the skin has to have lifted before the footer blooms. Not 0: the
   first sliver of it showing is not the same as arriving at it, and starting
   the garden there would have it most of the way through its entrance before
   anyone could see what was entering. */
const FOOTER_BLOOM_AT = 0.3

/* The footer is not scrolled to -- it is uncovered. It sits sticky at the
   bottom of the scrollport from the first frame with the page's opaque skin
   over the top of it, and the last half-viewport of scroll slides that skin
   off. So there is nothing for an IntersectionObserver to see: the footer is
   inside the viewport the whole time, just hidden behind something. What has
   to be measured instead is how much scroll is left.

   Only home has a footer as of 2026-12-01, so only home runs this. Two
   thresholds come out of it, and the earlier one is the one that matters for
   performance:

   `armed` is a viewport and a half before the bloom, and it is what builds
   the garden. The canvas is the full width of the page by half its height,
   and at DPR 2 that is a backing store of roughly 16MB -- so building it on
   mount, as this did until 2026-12-01, meant every page carried a 16MB
   texture under its scroller for the whole visit, to draw something nobody
   had scrolled to. **That is the gallery's 28MB bug again** (see "Lessons
   from the about gallery"), and it showed up in the same way: Yae reported
   the about page as laggy, which is the longest page and therefore the one
   where a texture under a long scroller costs most. A viewport and a half is
   enough warning to build and fetch the chunk before any of it is visible.

   `revealed` is the bloom itself, and gates the draw loop.

   Both thresholds are cached and recomputed only on resize, so the scroll
   path reads scrollTop and compares two numbers. It used to read offsetHeight,
   scrollHeight and clientHeight inside a rAF on every frame, which is three
   forced layout reads a frame on the most deeply nested grid on the site for
   a pair of booleans that change twice a page. */
function useFooterReveal(scrollerRef, layerRef) {
  const [state, setState] = useState({ armed: false, revealed: false })
  const stateRef = useRef(state)

  useEffect(() => {
    const scrollEl = scrollerRef.current

    if (!scrollEl) {
      return undefined
    }

    let bloomAt = Infinity
    let armAt = Infinity

    /* Mirrored in a ref and compared before setState, so an ordinary scroll
       frame does no React work at all. Passing the same value to setState
       would be nearly free, but "nearly" is per frame. */
    const check = () => {
      const top = scrollEl.scrollTop
      const armed = stateRef.current.armed || top >= armAt
      const revealed = top > bloomAt

      if (armed === stateRef.current.armed && revealed === stateRef.current.revealed) {
        return
      }

      stateRef.current = { armed, revealed }
      setState(stateRef.current)
    }

    const remeasure = () => {
      const range = layerRef.current?.offsetHeight || scrollEl.clientHeight
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight

      if (range > 0) {
        bloomAt = maxScroll - range + range * FOOTER_BLOOM_AT
        armAt = bloomAt - scrollEl.clientHeight * 1.5
      } else {
        bloomAt = Infinity
        armAt = Infinity
      }

      check()
    }

    remeasure()

    scrollEl.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', remeasure)

    /* The page's own height is what these thresholds are made of, and it
       moves without a resize event: a webfont swapping in reflows every page
       here. Watching the skin catches that, and anything else that changes
       the page's length, without the scroll path having to re-measure. */
    const skin = scrollEl.firstElementChild
    const observer =
      typeof ResizeObserver === 'undefined' || !skin ? null : new ResizeObserver(remeasure)

    observer?.observe(skin)

    return () => {
      scrollEl.removeEventListener('scroll', check)
      window.removeEventListener('resize', remeasure)
      observer?.disconnect()
    }
  }, [layerRef, scrollerRef])

  return state
}

/* Home's footer, and home's only.

   It went on all four pages on 2026-12-01 and came back off the other three
   the same day -- "please keep the footer only on the home page". What stayed
   is the structure that went in with it, because it is better than what was
   there: .page-skin over .site-footer-layer, the skin opaque and the footer
   sticky underneath, so the last half-viewport of scroll uncovers it rather
   than scrolling to it. Two layers, and the only thing this needs from the
   page is which element does the scrolling.

   The classes are still site-footer-* rather than back to home-*. Renaming
   them twice in one day would be churn, and the one thing we know about where
   this footer belongs is that it has moved once already.

   About ends in .about-contact instead -- a last row on its own spine that is
   also the way to the contact page. */
function SiteFooter({ activeTheme, scrollerRef }) {
  const layerRef = useRef(null)
  const motion = useMotionTier()
  const { armed, revealed } = useFooterReveal(scrollerRef, layerRef)

  const handleBackToTop = useCallback(() => {
    scrollerRef.current?.scrollTo({
      top: 0,
      behavior: motion === 'still' ? 'auto' : 'smooth',
    })
  }, [motion, scrollerRef])

  return (
    <div
      className={`site-footer-layer ${revealed ? 'is-revealed' : ''}`}
      ref={layerRef}
    >
      <footer className="site-footer">
        <div className="site-footer-name">
          {/* Two separate gates, and neither is decoration. `armed` builds
              the canvas, so until the footer is a viewport and a half away
              there is no backing store to carry; `active` runs the draw
              loop, so it only animates while it is actually uncovered. */}
          <GardenName
            active={revealed}
            armed={armed}
            color={activeTheme.color}
            text="JORGE SIMOES"
          />
        </div>

        <div className="site-footer-base">
          <div className="site-footer-links">
            <a className="site-footer-link" href={`mailto:${links.email}`}>
              {links.email}
            </a>
            <a
              className="site-footer-link"
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN
            </a>
            <a
              className="site-footer-link"
              href={links.github}
              target="_blank"
              rel="noreferrer"
            >
              GITHUB
            </a>
            <a className="site-footer-link" href={cvHref} download="Jorge Simoes CV.pdf">
              CV
            </a>
          </div>

          <button className="site-footer-top" onClick={handleBackToTop} type="button">
            <span className="site-footer-top-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </span>
            BACK TO TOP
          </button>
        </div>
      </footer>
    </div>
  )
}

function HomeView({ activeTheme, markAngle, onNavigate, transitioning }) {
  const motion = useMotionTier()
  const scrollRef = useRef()
  const [scrolled, setScrolled] = useState(false)

  useEasedScroll(scrollRef)

  /* All this used to do the footer's measuring as well. That moved into
     useFooterReveal when the other three pages got the same footer, and what
     is left is the one thing that really is home's: dismissing the scroll
     hint. It is a one-way flag, so the listener takes itself off the moment
     it fires rather than running for the rest of the visit. */
  useEffect(() => {
    const scrollEl = scrollRef.current

    if (!scrollEl) {
      return undefined
    }

    const handleScroll = () => {
      if (scrollEl.scrollTop > 24) {
        setScrolled(true)
        scrollEl.removeEventListener('scroll', handleScroll)
      }
    }

    handleScroll()

    scrollEl.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      scrollEl.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // One-shot reveal for the ruled lines, index rows and display type.
  useEffect(() => {
    const scrollEl = scrollRef.current

    if (!scrollEl) {
      return undefined
    }

    const nodes = Array.from(scrollEl.querySelectorAll('[data-reveal]'))

    /* The tier, not the media query this read directly until 2026-12-01.
       Same answer today -- `still` is only ever set from that query -- but
       about's copy of this effect already went through the tier, and two
       reveal observers disagreeing about where the answer comes from is how
       one of them gets missed next time the tiers change. */
    if (motion === 'still') {
      nodes.forEach((node) => node.classList.add('is-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { root: scrollEl, rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    )

    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [motion])

  return (
    <section
      className={`view-layer home-view ${transitioning ? 'is-transitioning' : ''}`}
      ref={scrollRef}
    >
      <div className="page-skin">
        <div className="home-hero">
          <HeroName logo={activeTheme.logo} markAngle={markAngle} />

          <div className="home-hero-meta" aria-hidden="true">
            <span className="home-hero-meta-item is-bottom-left">FRONT-END DEVELOPER</span>
            <span className="home-hero-meta-item is-bottom-right">ROTTERDAM / NL</span>
          </div>

          <ScrollIndicator hidden={scrolled} />
        </div>

        <section className="home-chapter home-work">
          <p className="home-work-label" data-reveal="">
            Selected work
          </p>
          <HomeWorkIndex onNavigate={onNavigate} />
        </section>

        <section className="home-chapter home-position">
          <HomeStatement lines={homeStatement} />

          <div className="home-ethos" data-reveal="">
            <span className="home-ethos-label">HOW</span>
            <p className="home-ethos-text">{homeEthos}</p>
          </div>
        </section>
      </div>

      <SiteFooter activeTheme={activeTheme} scrollerRef={scrollRef} />
    </section>
  )
}

function SectionHeader({ phase, title, extraClassName = '' }) {
  return (
    <header
      className={['projects-list-header', extraClassName, phase === 'out' ? 'is-exiting' : 'is-entering']
        .filter(Boolean)
        .join(' ')}
    >
      <h1>{title}</h1>
      <span className="projects-list-rule" aria-hidden="true" />
    </header>
  )
}

function ContactView({ phase }) {
  const [photoIndex, setPhotoIndex] = useState(pickContactPhotoIndex)
  const shutterRef = useRef(null)
  const timelineRef = useRef(null)
  const viewRef = useRef(null)

  useEasedScroll(viewRef)

  useEffect(() => {
    lastContactPhotoIndex = photoIndex
  }, [photoIndex])

  /* The intro shutter is a CSS animation now -- see .contact-shutter span.
     It used to be a gsap timeline in an effect, and that was the only reason
     gsap had to be in the bundle before the first paint: the bars cover the
     photo from CSS so nothing flashes, which meant a late gsap would have
     left the photo covered. In CSS it cannot be late, and gsap is needed
     only when someone actually clicks to swap.

     Close down over the photo, swap it underneath, clear down again -- one
     continuous downward motion rather than a symmetric open/close. */
  const handleSwapPhoto = useCallback(async () => {
    const bars = shutterRef.current?.children
    const nextIndex = () => setPhotoIndex((index) => (index + 1) % contactPhotos.length)

    if (!bars || bars.length === 0 || prefersReducedMotion()) {
      nextIndex()
      return
    }

    if (timelineRef.current?.isActive()) {
      return
    }

    const gsap = await loadGsap()

    // Checked again on the far side of the await: the chunk is prefetched on
    // idle so this is normally already resolved, but on a cold first click it
    // is a real gap, and a second click inside it would start a second
    // timeline over the first.
    if (!shutterRef.current || timelineRef.current?.isActive()) {
      return
    }

    timelineRef.current = gsap
      .timeline()
      .set(bars, { transformOrigin: 'top center' })
      .to(bars, { scaleY: 1, duration: 0.42, ease: 'power3.inOut', stagger: 0.045 })
      .add(nextIndex)
      .set(bars, { transformOrigin: 'bottom center' })
      // Held long enough for the figure's 360ms width transition to land, so
      // the frame is never still resizing as the photo is uncovered.
      .to(
        bars,
        { scaleY: 0, duration: 0.54, ease: 'power3.inOut', stagger: 0.045 },
        '+=0.42',
      )
  }, [])

  useEffect(() => () => timelineRef.current?.kill(), [])

  const photo = contactPhotos[photoIndex]
  const canSwapPhotos = contactPhotos.length > 1
  const Figure = canSwapPhotos ? 'button' : 'div'

  return (
    <section
      className={`view-layer contact-view page-phase-${phase}`}
      id="contact"
      ref={viewRef}
    >
      <SectionHeader phase={phase} title="CONTACT" extraClassName="contact-list-header" />

      {/* data-nested-scroll: this keeps an overflow-y for the rare viewport
          too short for the statement, and useEasedScroll preventDefaults
          every wheel event on the page, so it has to be told there is a
          scroller here to hand them to first. */}
      <div className="contact-body" data-nested-scroll>
        <h2 className="contact-statement">
          Available from February for <span className="contact-keep">front-end</span> work.
        </h2>
      </div>

      <Figure
        className="contact-figure"
        style={{ '--contact-shape': photo.ratio }}
        {...(canSwapPhotos
          ? {
              type: 'button',
              onClick: handleSwapPhoto,
              'aria-label': 'Show a different photo',
            }
          : {})}
      >
        <img
          className="contact-photo"
          src={photo.src}
          alt={photo.alt}
          decoding="async"
        />
        <span className="contact-shutter" ref={shutterRef} aria-hidden="true">
          {SHUTTER_BARS.map((bar) => (
            <span key={bar} />
          ))}
        </span>

        {/* Only while there is something to swap to: otherwise the photo is a
            click target with no affordance, and the count reads 01 / 01. */}
        {canSwapPhotos ? (
          <span className="contact-figure-index" aria-hidden="true">
            {String(photoIndex + 1).padStart(2, '0')} /{' '}
            {String(contactPhotos.length).padStart(2, '0')}
          </span>
        ) : null}
      </Figure>

      <div className="contact-channels">
        <a className="contact-primary" href={contactPrimary.href}>
          <span className="contact-primary-value">{contactPrimary.value}</span>
        </a>

        <div className="contact-minor">
          {contactChannels.map((channel) => (
            <a
              className="contact-minor-link"
              href={channel.href}
              key={channel.label}
              {...(channel.external
                ? { target: '_blank', rel: 'noreferrer' }
                : { download: channel.filename })}
            >
              {channel.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Category left at display size, items right and small. The label column is
   declared once on .about-body and used by both this and the bio above, so
   the bio's left edge and every list's left edge are the same line.

   No bullets, no dashes, no rules between rows. The separation is space and
   nothing else, which is the whole of what Yae asked for: the dash that used
   to sit in front of each Now item went on 2026-11-25 for being a bullet in
   all but name, and a list that needs a rule under every row to be read is a
   table wearing a costume. */
function AboutDossier({ entries }) {
  return (
    <div className="about-dossier">
      {entries.map((entry) => (
        <section className="about-entry" key={entry.label} data-reveal>
          <h3 className="about-entry-label">{entry.label}</h3>

          {entry.groups ? (
            <div className="about-entry-groups">
              {entry.groups.map((group) => (
                <div className="about-group" key={group.label}>
                  <h4 className="about-group-label">{group.label}</h4>

                  <ul className="about-list">
                    {group.items.map((item, index) => (
                      <li
                        className="about-list-item"
                        key={item}
                        style={{ '--stagger': index }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ul className="about-list">
              {entry.items.map((item, index) => (
                <li className="about-list-item" key={item} style={{ '--stagger': index }}>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  )
}

/* Rebuilt from nothing 2026-12-01, at Yae's second asking. The first attempt
   kept the stacked display name, the two-column bio composition and the
   photographs and only replaced the middle, which is not what "start over"
   meant.

   What the page is now, top to bottom: the ABOUT rule, the name and its two
   caption lines centred, a long drop, the bio, another long drop, then the
   four categories. One label column down the left that the bio and every
   list share, and nothing else. No photographs. */
function AboutView({ onNavigate, phase }) {
  const motion = useMotionTier()
  const viewRef = useRef(null)

  useEasedScroll(viewRef)

  /* One observer for everything below the name. The page is long enough that
     a load-time animation on the lists would play out a screen below the fold
     and finish before anyone saw it.

     `still` gets the end state immediately rather than no animation, because
     the start state is opacity: 0 -- skipping the animation without this
     would leave most of the page invisible. */
  useEffect(() => {
    const scroller = viewRef.current

    if (!scroller) {
      return undefined
    }

    const nodes = Array.from(scroller.querySelectorAll('[data-reveal]'))

    if (motion === 'still') {
      nodes.forEach((node) => node.classList.add('is-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { root: scroller, rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )

    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [motion])

  return (
    <section
      className={`view-layer about-view page-phase-${phase}`}
      id="about"
      ref={viewRef}
    >
      {/* No extraClassName: .about-list-header matched no rule and never had
          one, the same dead attribute .hero-logo was. SectionHeader defaults
          it to '' and filters it out. */}
      <SectionHeader phase={phase} title="ABOUT" />

      <div className="about-body">
        <header className="about-head">
          <h2 className="about-name">{aboutProfile.name}</h2>
          <p className="about-role">{aboutProfile.role}</p>
          <p className="about-place">{aboutProfile.place}</p>
        </header>

        <div className="about-lead" data-reveal>
          {aboutProfile.paragraphs.map((paragraph) => (
            <p className="about-lead-para" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <AboutDossier entries={aboutDossier} />

        {/* On the same spine as the four categories above it, because it is
            the page's last row and not a thing stuck underneath one. An
            anchor and not a button: #contact is a real address here --
            getViewFromHash reads it on load -- so this survives a
            middle-click into a new tab, and the handler is only there
            because nothing in this app navigates on a hash change. */}
        <section className="about-entry about-contact" data-reveal>
          <h3 className="about-entry-label">{aboutContact.label}</h3>

          <p className="about-contact-body">
            <a
              className="about-contact-link"
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('contact')
              }}
            >
              {aboutContact.text}
              <span className="about-contact-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </span>
            </a>
          </p>
        </section>
      </div>
    </section>
  )
}

function ProjectDetail({ project, onBack }) {
  return (
    <article className="project-detail">
      <button type="button" className="project-back" onClick={onBack}>
        <span className="project-back-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
        BACK
      </button>

      <header className="project-detail-head">
        <h2>{project.title}</h2>
        <a
          className="project-detail-link"
          href={project.href}
          target="_blank"
          rel="noreferrer"
        >
          {project.href.replace('https://', '')}
        </a>
      </header>

      <div className="project-detail-body">
        <div className="project-detail-text">
          <section className="project-detail-block">
            <span className="project-detail-label">OVERVIEW</span>
            <p>{project.overview}</p>
          </section>

          <section className="project-detail-block">
            <span className="project-detail-label">WHY IT WAS MADE</span>
            <p>{project.reason}</p>
          </section>
        </div>

        <div className="project-detail-side">
          {project.image ? (
            <figure className="project-detail-shot">
              <img src={project.image} alt={`${project.title} interface`} />
            </figure>
          ) : null}

          <div className="project-detail-meta">
            {project.meta.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectsView({ phase }) {
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [filterPhase, setFilterPhase] = useState('idle')
  const [activeProject, setActiveProject] = useState(null)
  const [swapPhase, setSwapPhase] = useState('idle')
  const filterTimeoutRef = useRef()
  const filterResetTimeoutRef = useRef()
  const swapTimeoutRef = useRef()
  const swapResetTimeoutRef = useRef()
  const viewRef = useRef(null)

  useEasedScroll(viewRef)

  const filteredProjects =
    activeFilter === 'ALL'
      ? projects
      : projects.filter((project) => project.language === activeFilter)
  const listPhase = swapPhase === 'out' ? 'out' : filterPhase

  const handleFilterSelect = useCallback(
    (filter) => {
      if (filter === activeFilter || filterPhase !== 'idle') {
        return
      }

      window.clearTimeout(filterTimeoutRef.current)
      window.clearTimeout(filterResetTimeoutRef.current)
      setFilterPhase('out')

      filterTimeoutRef.current = window.setTimeout(() => {
        setActiveFilter(filter)
        setFilterPhase('in')
      }, 360)

      filterResetTimeoutRef.current = window.setTimeout(() => {
        setFilterPhase('idle')
      }, 780)
    },
    [activeFilter, filterPhase],
  )

  const handleSwap = useCallback(
    (project) => {
      if (swapPhase !== 'idle') {
        return
      }

      window.clearTimeout(swapTimeoutRef.current)
      window.clearTimeout(swapResetTimeoutRef.current)
      setSwapPhase('out')

      swapTimeoutRef.current = window.setTimeout(() => {
        setActiveProject(project)
        setSwapPhase('in')
      }, 340)

      swapResetTimeoutRef.current = window.setTimeout(() => {
        setSwapPhase('idle')
      }, 900)
    },
    [swapPhase],
  )

  useEffect(
    () => () => {
      window.clearTimeout(filterTimeoutRef.current)
      window.clearTimeout(filterResetTimeoutRef.current)
      window.clearTimeout(swapTimeoutRef.current)
      window.clearTimeout(swapResetTimeoutRef.current)
    },
    [],
  )

  return (
    <section
      className={`view-layer projects-view page-phase-${phase}`}
      id="projects"
      ref={viewRef}
    >
      <SectionHeader phase={phase} title="PROJECTS" />

      <div className={`projects-list-view is-${swapPhase}`}>
        {activeProject ? (
          <ProjectDetail project={activeProject} onBack={() => handleSwap(null)} />
        ) : (
          <>
            <div className="project-filters" aria-label="Project language filters">
              {projectFilters.map((filter) => (
                <button
                  type="button"
                  className={activeFilter === filter ? 'is-active' : ''}
                  onClick={() => handleFilterSelect(filter)}
                  key={filter}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className={`project-list is-${listPhase}`}>
              {filteredProjects.map((project, index) => (
                <button
                  type="button"
                  className="project-row"
                  key={project.title}
                  onClick={() => handleSwap(project)}
                  style={{
                    '--project-row-index': index,
                    '--project-row-out-index': filteredProjects.length - index - 1,
                  }}
                >
                  <span className="project-row-title">{project.title}</span>
                  <span className="project-row-summary">{project.summary}</span>
                  <span className="project-row-language">{project.language}</span>
                  <span className="project-row-mark" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function getViewFromHash() {
  const hash = window.location.hash.replace('#', '')
  return pages.includes(hash) ? hash : 'home'
}

function App() {
  const [activeThemeName, setActiveThemeName] = useState(themes[1].name)
  const [view, setView] = useState(getViewFromHash)
  const [transitionPhase, setTransitionPhase] = useState('idle')
  const [menuOpen, setMenuOpen] = useState(false)
  const markRef = useRef(null)
  const { booted, markAngle } = useBoot(markRef)
  const activeTheme = themes.find((theme) => theme.name === activeThemeName) ?? themes[1]

  const handleThemeSelect = useCallback((themeName) => {
    setActiveThemeName(themeName)
  }, [])

  useEffect(() => {
    themeLogoSources.forEach((logoSource) => {
      const image = new Image()
      image.decoding = 'sync'
      image.src = logoSource
    })
  }, [])

  const handleNavigate = useCallback(
    (page, { pushHistory = true } = {}) => {
      if (!pages.includes(page)) {
        return
      }

      if (page === view) {
        return
      }

      if (pushHistory) {
        const url = page === 'home' ? window.location.pathname + window.location.search : `#${page}`
        window.history.pushState(null, '', url)
      }

      setTransitionPhase('out')

      window.setTimeout(() => {
        setView(page)
        setTransitionPhase(page === 'home' ? 'idle' : 'in')
      }, NAV_OUT_DURATION)

      window.setTimeout(() => {
        setTransitionPhase('idle')
      }, NAV_SETTLE_DURATION)
    },
    [view],
  )

  useEffect(() => {
    const handlePopState = () => {
      handleNavigate(getViewFromHash(), { pushHistory: false })
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [handleNavigate])

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    const preventPageScroll = (event) => {
      event.preventDefault()
    }

    window.addEventListener('wheel', preventPageScroll, { passive: false, capture: true })
    window.addEventListener('touchmove', preventPageScroll, { passive: false, capture: true })

    return () => {
      window.removeEventListener('wheel', preventPageScroll, { capture: true })
      window.removeEventListener('touchmove', preventPageScroll, { capture: true })
    }
  }, [menuOpen])

  return (
    <main
      className={[
        'portfolio-page',
        `theme-${activeThemeName}`,
        menuOpen ? 'menu-is-open' : '',
        booted ? 'is-booted' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Jorge Simoes portfolio"
    >
      {/* The same name, the same component, the same centring as the home
          hero behind it -- which is what lets it fade out over the hero
          without anything appearing to move. It covers every entry URL, so
          a deep link to /#about gets the same arrival as the front door. */}
      <div className={`boot-screen ${booted ? 'is-done' : ''}`} aria-hidden={booted}>
        <HeroName logo={activeTheme.logo} markAngle={markAngle} markRef={markRef} />
      </div>

      {/* inert, not just transparent: until the mark lands there is nothing
          here to tab into, click or read out, and an opacity of 0 alone would
          hide none of that. */}
      <div className="page-content" inert={!booted}>
        <PortfolioMenu
          activeThemeName={activeThemeName}
          currentView={view}
          onNavigate={handleNavigate}
          onOpenChange={setMenuOpen}
          onThemeSelect={handleThemeSelect}
        />
        {view === 'about' ? (
          <AboutView onNavigate={handleNavigate} phase={transitionPhase} />
        ) : view === 'contact' ? (
          <ContactView phase={transitionPhase} />
        ) : view === 'projects' ? (
          <ProjectsView phase={transitionPhase} />
        ) : (
          <HomeView
            activeTheme={activeTheme}
            markAngle={markAngle}
            onNavigate={handleNavigate}
            transitioning={transitionPhase === 'out'}
          />
        )}
      </div>
    </main>
  )
}

export default App
