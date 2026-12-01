import { memo, useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import GardenName from './GardenName'
import yaetypeShot from './assets/yaetypeSS.webp'
import melographShot from './assets/Melograph.webp'
import melostudioShot from './assets/melostudio.webp'
import ariaShot from './assets/Aria.webp'
import { cvHref, cvHrefNL, links } from './links'
import { motionTier, onMotionTier, reportFrame } from './device.js'
import { loadGsap, prefetchGsap } from './motion.js'
import blueLogo from './assets/bluelogo.png'
import orangeLogo from './assets/orangelogo.png'
import pinkLogo from './assets/pinklogo.png'
import bowlShot from './assets/bowl.avif'
import towerShot from './assets/tower.avif'
import blockShot from './assets/block.avif'
import cloudmoonShot from './assets/cloudmoon.avif'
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
const HOME_SCROLL_SPEED = 0.85
const HOME_SCROLL_EASE = 0.085
const HOME_FOOTER_BLOOM_AT = 0.3
const homeStatement = ['INTERFACES', 'THAT MOVE', 'WITH INTENT']
const homeEthos =
  'Mostly the unglamorous parts: how a layout holds at every width, what moves and what stays put, and why one page feels calculated while the next feels thrown together. Four projects above: one built on my own, three with a team.'

const aboutProfile = {
  name: 'JORGE SIMOES',
  role: 'Front-end developer',
  // Replaces the BASED row the spec sheet used to carry, so the city is still
  // stated plainly once rather than only being implied by a school's name.
  place: 'Rotterdam, NL',
  text:
    'I am 18, born in Portugal. I started building for the web because I wanted the things I had in my head to exist, and most of what I know since has come from shipping them badly first. I would rather put out one page that survives being used than five that only look finished.',
  // Earns the photographs being on the page at all. It replaces the old line
  // about the contact page, which was true when contact was the only place
  // they appeared.
  photoNote:
    'The photographs are mine. Nearly all of them are taken at night, which is when buildings and weather are worth stopping for.',
}

// Yae's own photographs, converted from the originals in src/assets2 at 1400px.
// Night, structure and sky. Four, not five, and all 3:4 portrait: they sit in a
// single row at one width, so one odd ratio would leave a ragged edge.
const aboutPhotos = [
  {
    src: bowlShot,
    alt: 'A sunken concrete basin lit from above, two figures standing at its rim.',
  },
  {
    src: towerShot,
    alt: 'A dark glass tower at night above a lit street.',
  },
  {
    src: blockShot,
    alt: 'An apartment block under heavy night cloud, lit by a single street lamp.',
  },
  {
    src: cloudmoonShot,
    alt: 'The moon breaking through thick cloud.',
  },
]
/* Categorised lists, one item per line, replacing the three-row spec sheet
   and the separate Now block (2026-12-01). Yae asked for the categories off
   takuya-oshima.com/en/profile, which is FIELD, SKILL, AWARDS and CONTACT.
   FIELD and SKILL come over as they are. AWARDS is left out because he has
   none and an empty category is worse than no category, and CONTACT is its
   own page here. SPEAKS and NOW carry the content the old blocks held and had
   nowhere else to go.

   Every item is evidenced by something already in this file -- the four
   projects' own stack and role rows, or this repo. Nothing here is a skill
   nobody has shipped with:

     TypeScript   Melograph, MeloStudio, Aria        React Native  Aria
     JavaScript   YaeType                           Expo          Aria
     SCSS         Melograph                         Supabase      Aria
     React        YaeType                           Web Audio     MeloStudio
     Next.js      YaeType, Melograph                GSAP, Vite    this site
     Solid.js     MeloStudio                        Git           this repo

   There is deliberately no Design group, which the reference has. Naming
   Figma or Illustrator here would be inventing one -- ask Yae before adding
   it. For the same reason FIELD does not claim backend: the NOW list already
   says he is learning enough to ship on his own, and listing it as a field
   would both repeat that and overstate it. */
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

const MenuIcon = memo(function MenuIcon({ open }) {
  return (
    <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  )
})

const PageList = memo(function PageList({ onNavigate }) {
  return (
    <div className="page-list">
      {pages.map((page, index) => (
        <a
          className="page-link"
          href={`#${page}`}
          key={page}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onNavigate(page)
          }}
        >
          <span className="page-index">{String(index + 1).padStart(2, '0')}</span>
          <span>{page}</span>
        </a>
      ))}
    </div>
  )
})

const LedBar = memo(function LedBar() {
  return (
    <div className="led-bar" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
})

const ThemeSelector = memo(function ThemeSelector({ activeThemeName, onThemeSelect }) {
  return (
    <div className="theme-selector" aria-label="Colour theme selector">
      {themes.map((theme) => (
        <button
          type="button"
          className={activeThemeName === theme.name ? 'is-active' : ''}
          style={{ '--swatch-color': theme.color }}
          aria-label={`${theme.name} colour theme`}
          key={theme.name}
          onClick={(event) => {
            event.stopPropagation()
            onThemeSelect(theme.name)
          }}
        />
      ))}
    </div>
  )
})

function PortfolioMenu({ activeThemeName, onNavigate, onThemeSelect, onOpenChange }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef()

  const toggleMenu = useCallback(() => {
    setOpen((current) => !current)
  }, [])

  const handleNavigate = useCallback(
    (page) => {
      onNavigate(page)
      setOpen(false)
    },
    [onNavigate],
  )

  useEffect(() => {
    onOpenChange(open)
  }, [onOpenChange, open])

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const handleOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
    }
  }, [open])

  return (
    <nav
      ref={menuRef}
      className={`portfolio-menu theme-${activeThemeName} ${open ? 'is-open' : ''}`}
      aria-label="Primary navigation"
      onClick={toggleMenu}
    >
      <div className="menu-top">
        <span className="menu-mark" aria-hidden="true">
          &gt;|&lt;
        </span>
        <MenuIcon open={open} />
        <span className="menu-label">MENU</span>
      </div>

      {/* inert, not aria-hidden: clicking a link closes the menu while that
          link still holds focus, and aria-hidden over a focused element is
          invalid. inert drops focus along with the accessibility exposure. */}
      <div className="menu-content" inert={!open}>
        <PageList onNavigate={handleNavigate} />
        <LedBar />
        <ThemeSelector activeThemeName={activeThemeName} onThemeSelect={onThemeSelect} />
      </div>
    </nav>
  )
}

function HeroName({ logo }) {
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
          src={logo}
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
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

function HomeFooter({ activeTheme, layerRef, onBackToTop, revealed }) {
  return (
    <div className={`home-underlayer ${revealed ? 'is-revealed' : ''}`} ref={layerRef}>
      <footer className="home-footer">
        <div className="home-footer-name">
          <GardenName text="JORGE SIMOES" color={activeTheme.color} active={revealed} />
        </div>

        <div className="home-footer-base">
          <div className="home-footer-links">
            <a className="home-footer-link" href={`mailto:${links.email}`}>
              {links.email}
            </a>
            <a
              className="home-footer-link"
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN
            </a>
            <a
              className="home-footer-link"
              href={links.github}
              target="_blank"
              rel="noreferrer"
            >
              GITHUB
            </a>
            <a className="home-footer-link" href={cvHref} download="Jorge Simoes CV.pdf">
              CV
            </a>
          </div>

          <button className="home-footer-top" onClick={onBackToTop} type="button">
            <span className="home-footer-top-mark" aria-hidden="true">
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

function HomeView({ activeTheme, onNavigate, transitioning }) {
  const motion = useMotionTier()
  const scrollRef = useRef()
  const underlayerRef = useRef()
  const [scrolled, setScrolled] = useState(false)
  const [footerRevealed, setFooterRevealed] = useState(false)

  // Tracks how far the scrolling skin has lifted off the footer underneath.
  useEffect(() => {
    const scrollEl = scrollRef.current

    if (!scrollEl) {
      return undefined
    }

    let frame

    const applyScrollProgress = () => {
      const scrollTop = scrollEl.scrollTop
      const revealRange = underlayerRef.current?.offsetHeight || scrollEl.clientHeight
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight
      const reveal =
        revealRange > 0
          ? Math.min(1, Math.max(0, (scrollTop - (maxScroll - revealRange)) / revealRange))
          : 0

      if (scrollTop > 24) {
        setScrolled(true)
      }

      setFooterRevealed(reveal > HOME_FOOTER_BLOOM_AT)
    }

    const handleScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(applyScrollProgress)
    }

    applyScrollProgress()

    scrollEl.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', applyScrollProgress)

    return () => {
      window.cancelAnimationFrame(frame)
      scrollEl.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', applyScrollProgress)
    }
  }, [])

  useEffect(() => {
    const scrollEl = scrollRef.current

    /* Below `full` this whole effect is skipped and the browser scrolls the
       element itself. That is not a downgrade so much as a different trade:
       the eased version below cancels the native scroll and writes scrollTop
       from a rAF loop every frame, which puts the scroll on the main thread
       and makes it contend with everything else there. On a device that is
       already behind, a smooth scroll is the thing you feel being late.
       Native scroll is handed to the compositor and cannot stutter this way. */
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

      current += distance * HOME_SCROLL_EASE
      scrollEl.scrollTop = current
      frame = window.requestAnimationFrame(tick)
    }

    // Picks the easing up from wherever the element actually is, so a native
    // scroll (a tab-to-link jump) does not leave target behind.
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

    const handleWheel = (event) => {
      // The menu's own wheel lock runs first in the capture phase.
      if (event.defaultPrevented) {
        return
      }

      event.preventDefault()

      let delta = event.deltaY

      if (event.deltaMode === 1) {
        delta *= 16
      } else if (event.deltaMode === 2) {
        delta *= scrollEl.clientHeight
      }

      glide(delta * HOME_SCROLL_SPEED)
    }

    // Keys route through the same glide, so space / PageDown / arrows do not
    // snap while the wheel eases.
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
  }, [motion])

  // One-shot reveal for the ruled lines, index rows and display type.
  useEffect(() => {
    const scrollEl = scrollRef.current

    if (!scrollEl) {
      return undefined
    }

    const nodes = Array.from(scrollEl.querySelectorAll('[data-reveal]'))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  }, [])

  const handleBackToTop = useCallback(() => {
    const scrollEl = scrollRef.current

    if (!scrollEl) {
      return
    }

    scrollEl.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }, [])

  return (
    <section
      className={`view-layer home-view ${transitioning ? 'is-transitioning' : ''}`}
      ref={scrollRef}
    >
      <div className="home-skin">
        <div className="home-hero">
          <HeroName logo={activeTheme.logo} />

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

      <HomeFooter
        activeTheme={activeTheme}
        layerRef={underlayerRef}
        onBackToTop={handleBackToTop}
        revealed={footerRevealed}
      />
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
    <section className={`view-layer contact-view page-phase-${phase}`} id="contact">
      <SectionHeader phase={phase} title="CONTACT" extraClassName="contact-list-header" />

      <div className="contact-body">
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

/* The photographs sit in one row at one width, so the only thing that varies
   is how far down each one starts (--drop) and how far it travels on scroll
   (--drift). That is the home work section's rule: Yae called per-image width
   variation "much too messy" on 2026-11-16 and it is no truer here.

   Both scroll and pointer go through ONE rAF tick. The first version called
   two gsap quickTo setters straight out of pointermove, which fires at the
   mouse's poll rate -- up to 1000Hz -- and that plus a force-promoted layer
   holding every full-size photograph is what made the whole site feel laggy.

   Parallax is a function of scroll PROGRESS, not scrollTop or any measured
   position: progress is 0..1 whatever the page height, so travel is bounded
   by --drift, nothing is re-measured on resize, and nothing is read back from
   an element gsap is mid-transform on. */
function AboutGallery({ photos, note }) {
  const motion = useMotionTier()
  const wrapRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current

    if (!wrap) {
      return undefined
    }

    const scroller = wrap.closest('.about-view')

    if (!scroller) {
      return undefined
    }

    const figures = Array.from(wrap.querySelectorAll('.about-photo'))

    // Reveal is opacity only. gsap owns these elements' transforms below, so a
    // CSS entry animation that also moved them would fight it every frame.
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            reveal.unobserve(entry.target)
          }
        })
      },
      { root: scroller, rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    figures.forEach((figure) => reveal.observe(figure))

    /* Below `full` the photographs still reveal, they just stop moving. The
       drift and the lean are the two per-frame costs on this page and they
       are both decoration -- a photograph that arrives without sliding is
       not a worse photograph. */
    if (motion !== 'full') {
      return () => reveal.disconnect()
    }

    // The composition lives in the stylesheet, including how far each figure
    // travels, so this reads it rather than keeping a second copy.
    const drift = figures.map(
      (figure) => parseFloat(getComputedStyle(figure).getPropertyValue('--drift')) || 0,
    )

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    /* gsap arrives asynchronously, so everything below it is wired up inside
       the then() and `teardown` is what the effect's cleanup actually calls.
       Until the chunk lands the photographs still reveal -- that is the
       observer above, which does not need gsap -- they just do not drift. */
    let teardown = () => reveal.disconnect()
    let live = true

    loadGsap().then((gsap) => {
      if (!live) {
        return
      }

      const moveY = figures.map((figure) =>
        gsap.quickTo(figure, 'y', { duration: 0.5, ease: 'power2.out' }),
      )

      const leanX = fine
        ? gsap.quickTo(wrap, 'x', { duration: 1.1, ease: 'power3.out' })
        : null
      const leanY = fine
        ? gsap.quickTo(wrap, 'y', { duration: 1.1, ease: 'power3.out' })
        : null

      let frame = null
      let pointerX = 0
      let pointerY = 0
      let pointerDirty = false

      let lastFrame = null

      const tick = (timestamp) => {
        frame = null

        /* Reported like the home scroll and the garden are. This loop is
           driven by scroll events rather than running continuously, so the
           gaps between bursts are long -- the watchdog discards anything over
           400ms and clears its window, so only a sustained run of real frames
           during a real scroll can count. */
        if (lastFrame != null) {
          reportFrame(timestamp - lastFrame)
        }

        lastFrame = timestamp

        const range = scroller.scrollHeight - scroller.clientHeight
        const progress = range > 0 ? scroller.scrollTop / range : 0
        figures.forEach((figure, i) => moveY[i]((progress - 0.5) * drift[i]))

        if (pointerDirty && leanX) {
          pointerDirty = false
          leanX(pointerX * -14)
          leanY(pointerY * -8)
        }
      }

      const request = () => {
        if (frame === null) {
          frame = window.requestAnimationFrame(tick)
        }
      }

      // Pointer lean, mouse only: pointermove fires for touch as well, and a
      // gallery that jumps under a finger is worse than one that sits still.
      const onMove = (event) => {
        pointerX = (event.clientX / (window.innerWidth || 1)) * 2 - 1
        pointerY = (event.clientY / (window.innerHeight || 1)) * 2 - 1
        pointerDirty = true
        request()
      }

      tick()
      scroller.addEventListener('scroll', request, { passive: true })

      if (fine) {
        window.addEventListener('pointermove', onMove, { passive: true })
      }

      teardown = () => {
        reveal.disconnect()

        if (frame !== null) {
          window.cancelAnimationFrame(frame)
        }

        scroller.removeEventListener('scroll', request)

        if (fine) {
          window.removeEventListener('pointermove', onMove)
        }

        /* killTweensOf stops the tweens but leaves the last transform they
           wrote on the element. On unmount that does not matter, but this
           effect also tears down when the device is demoted mid-scroll, and
           there the figures would freeze wherever the drift had them. */
        figures.forEach((figure) => {
          gsap.killTweensOf(figure)
          gsap.set(figure, { clearProps: 'transform' })
        })

        gsap.killTweensOf(wrap)
        gsap.set(wrap, { clearProps: 'transform' })
      }
    })

    return () => {
      live = false
      teardown()
    }
  }, [motion])

  return (
    <section className="about-gallery-band">
      {/* Reveals with the dossier rather than on load: AboutView's observer
          picks up everything marked data-reveal inside the view. */}
      <p className="about-note" data-reveal>
        {note}
      </p>

      <div className="about-gallery" ref={wrapRef}>
        {photos.map((photo) => (
          <figure className="about-photo" key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  )
}

/* Label in a narrow left column, items in the right one, and the label column
   is a fixed width declared once on the container so all four labels line up
   into a single spine down the left edge -- the same edge SIMOES and the bio
   sit on. `align-items: baseline` does the vertical alignment, so the label
   sits on the first item's baseline without anyone computing where that is.

   No bullets, no dashes, no rules between rows. The separation is space and
   nothing else, which is the whole of what Yae asked for: the dash that used
   to sit in front of each Now item went on 2026-11-25 for being a bullet in
   all but name, and a list that needs a rule under every row to be read is a
   table wearing a costume.

   SKILL's three groups sit side by side rather than as one 15-deep list,
   which is how the reference does it too. Fifteen items in a single column
   runs the page about 400px taller for no gain. */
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

function AboutView({ phase }) {
  const motion = useMotionTier()
  const viewRef = useRef(null)

  // Two elements, not one string: the name is set as two stacked lines and the
  // accent sweep is drawn on the second one alone, so it has to be its own box.
  const [firstName, lastName] = aboutProfile.name.split(' ')

  /* The lists used to be two blocks on the first screen, so a load-time
     keyframe with a delay was enough to stagger them in. Four categories make
     the page about twice as tall, and that animation would now play out a
     screen and a half below the fold, finished before anyone saw it. One
     observer, on the view's own scroller, handles everything marked
     data-reveal.

     `still` gets the end state immediately rather than no animation, because
     the start state is opacity: 0 -- skipping the animation without this
     leaves the whole lower half of the page invisible. */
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
      <SectionHeader phase={phase} title="ABOUT" extraClassName="about-list-header" />

      <div className="about-body">
        <h2 className="about-name">
          <span className="about-name-word">{firstName}</span>
          <span className="about-name-word is-last">{lastName}</span>
        </h2>

        {/* A sibling of the name rather than a caption under it: grid baseline
            alignment drops the wrapper's first baseline -- the role's -- onto
            the name's first line, out in the slack the short word leaves. DOM
            order stays name then role. */}
        <div className="about-meta">
          <p className="about-role">{aboutProfile.role}</p>
          <p className="about-place">{aboutProfile.place}</p>
        </div>

        <p className="about-lead">{aboutProfile.text}</p>

        <AboutDossier entries={aboutDossier} />

        <AboutGallery photos={aboutPhotos} note={aboutProfile.photoNote} />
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
    <section className={`view-layer projects-view page-phase-${phase}`} id="projects">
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

  /* Warms the gsap chunk once the browser has nothing better to do. Contact
     and about both need it and neither is the landing page, so by the time
     anyone navigates there it is already in cache -- which is the difference
     between loading it lazily and making the first click wait. */
  useEffect(() => {
    prefetchGsap()
  }, [])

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
      className={`portfolio-page theme-${activeThemeName} ${menuOpen ? 'menu-is-open' : ''}`}
      aria-label="Jorge Simoes portfolio"
    >
      <PortfolioMenu
        activeThemeName={activeThemeName}
        onNavigate={handleNavigate}
        onOpenChange={setMenuOpen}
        onThemeSelect={handleThemeSelect}
      />
      {view === 'about' ? (
        <AboutView phase={transitionPhase} />
      ) : view === 'contact' ? (
        <ContactView phase={transitionPhase} />
      ) : view === 'projects' ? (
        <ProjectsView phase={transitionPhase} />
      ) : (
        <HomeView
          activeTheme={activeTheme}
          onNavigate={handleNavigate}
          transitioning={transitionPhase === 'out'}
        />
      )}
    </main>
  )
}

export default App
