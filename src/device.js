/* What the page is allowed to do on the machine it actually landed on.

   Three tiers, written to <html data-motion> so CSS can read them too:

     full   everything runs
     calm   the decorative layer is dropped -- no cursor-reactive leans, no
            wheel-driven smooth scroll, canvases at a lower resolution
     still  the visitor asked for no motion

   Two things decide the tier, in order.

   First a guess from what the browser will say about the hardware. It is free
   and immediate, which is the point: it has to be settled before the first
   frame, because a tier that arrives late shows up as the page changing its
   mind. It is also coarse, and two of the three signals are Chromium-only, so
   it is a floor and not the answer.

   Then a measurement. Tiers cannot be guessed properly from a spec sheet, so
   the rAF loops already running on the page report their frame intervals here
   and a sustained run of slow ones demotes to `calm`. This is deliberately NOT
   a synthetic benchmark and NOT a bare rAF interval taken on an idle page: an
   idle interval measures the display's refresh rate, not the device, and a
   benchmark would add exactly the work it claims to be protecting against.
   What gets measured is this site's own cost, while it is being paid.

   The measurement only ever demotes, and only once. A tier that could go back
   up would flip under someone mid-scroll, and the cure would look like the
   disease.

   `still` is out of the measurement's reach in both directions. It is a stated
   preference, not a capability, so no amount of fast frames may overturn it. */

const FULL = 'full'
const CALM = 'calm'
const STILL = 'still'

const reduceQuery =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null

let tier = FULL
let demoted = false
const listeners = new Set()

/* `deviceMemory` is rounded down to a power of two and capped for
   fingerprinting reasons, so 4 really means "4 or more but under 8" -- which
   happens to be the band worth catching. `saveData` is in here because Data
   Saver is a stated preference for less work, the same kind of signal as
   reduced motion, rather than a hardware fact. */
function looksWeak() {
  if (typeof navigator === 'undefined') {
    return false
  }

  const memory = navigator.deviceMemory
  const cores = navigator.hardwareConcurrency

  if (typeof memory === 'number' && memory > 0 && memory <= 4) {
    return true
  }

  if (typeof cores === 'number' && cores > 0 && cores <= 4) {
    return true
  }

  return Boolean(navigator.connection && navigator.connection.saveData)
}

function classify() {
  if (reduceQuery && reduceQuery.matches) {
    return STILL
  }

  return looksWeak() || demoted ? CALM : FULL
}

function apply(next) {
  if (next === tier) {
    return
  }

  tier = next

  if (typeof document !== 'undefined') {
    document.documentElement.dataset.motion = tier
  }

  listeners.forEach((listener) => listener(tier))
}

export function motionTier() {
  return tier
}

/* Subscribers are told on change only, not on subscribe: every caller reads
   motionTier() synchronously when it sets up, so an immediate call would make
   each of them handle the same value twice. */
export function onMotionTier(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/* The window the watchdog looks at, and how much of it has to be slow.

   24ms is the threshold rather than 16.7 because a 60Hz frame that misses its
   deadline by a little is normal and invisible; 24ms is where motion starts to
   read as stepping. 10 of 30 is roughly a third of frames dropped over half a
   second of continuous animation, which is past arguing about. A shorter
   window would trip on a single garbage collection. */
const WINDOW = 30
const SLOW_FRAME_MS = 24
const SLOW_SHARE = 10

const recent = []

/* Fed from inside the page's existing rAF loops. Cheap on purpose -- a push,
   a shift and a counter -- because it runs on every frame of every loop that
   reports, including the frames it is trying to diagnose. */
export function reportFrame(delta) {
  if (demoted || tier !== FULL) {
    return
  }

  // A delta this large is a tab coming back from the background or a loop
  // being resumed, not a dropped frame. Counting it would demote a fast
  // machine for having been switched away from.
  if (!(delta > 0) || delta > 400) {
    recent.length = 0
    return
  }

  recent.push(delta)

  if (recent.length < WINDOW) {
    return
  }

  if (recent.length > WINDOW) {
    recent.shift()
  }

  let slow = 0

  for (let i = 0; i < recent.length; i += 1) {
    if (recent[i] > SLOW_FRAME_MS) {
      slow += 1
    }
  }

  if (slow >= SLOW_SHARE) {
    demoted = true
    recent.length = 0
    apply(classify())
  }
}

/* Called once, before React mounts, so the attribute is on <html> for the
   first paint and no element animates at a tier it is about to leave. */
export function startMotionWatch() {
  /* Written unconditionally, not through apply(), because apply() is a
     change-detector and the starting tier is already `full` -- so on a fast
     device the attribute would never appear at all. CSS does not care, since
     no data-motion means full behaviour, but a tier you cannot read in the
     element inspector is a tier nobody can check. */
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.motion = classify()
  }

  apply(classify())

  if (reduceQuery) {
    reduceQuery.addEventListener('change', () => apply(classify()))
  }
}
