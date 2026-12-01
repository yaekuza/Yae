/* gsap, loaded on demand.

   It was a static import in App.jsx, which put all of it -- about 28kB
   gzipped, a quarter of the whole bundle -- in front of the first paint of
   every page. Only two things on the site use it: the contact photo's shutter
   and the about gallery's drift. Neither is on the home page, which is where
   almost everyone arrives, so almost everyone was paying for it and leaving
   without it ever running.

   One cached promise, so the parallel callers that ask for it during a single
   page transition all get the same chunk and the same instance -- gsap keeps
   global state in its ticker and two copies of it would both be driving
   rAF. */
let pending = null

export function loadGsap() {
  if (!pending) {
    // Named first: gsap's ESM build exports both, and the named one is the
    // same object the default re-exports.
    pending = import('gsap').then((module) => module.gsap || module.default)
  }

  return pending
}

/* Called once from App on idle. Nothing waits on it -- it exists so the chunk
   is already in cache by the time someone navigates to contact or about,
   which is the difference between a lazy import being free and it being a
   stall on the first click. */
export function prefetchGsap() {
  if (typeof window === 'undefined' || pending) {
    return
  }

  const start = () => {
    loadGsap().catch(() => {
      // A failed prefetch is not an error worth surfacing: the real callers
      // retry through loadGsap and will report their own failure.
      pending = null
    })
  }

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(start, { timeout: 2500 })
  } else {
    window.setTimeout(start, 1200)
  }
}
