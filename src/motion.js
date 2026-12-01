/* gsap, loaded on demand.

   It was a static import in App.jsx, which put all of it -- about 28kB
   gzipped, a quarter of the whole bundle -- in front of the first paint of
   every page, at a time when the only two things using it were the contact
   photo's shutter and the about gallery's drift -- neither on the home page,
   where almost everyone arrives. So almost everyone paid for it and left
   without it ever running. The gallery is gone and the menu has taken its
   place as a caller, which changes who asks and when but not why this is a
   chunk rather than an import.

   One cached promise, so the parallel callers that ask for it during a single
   page transition all get the same chunk and the same instance -- gsap keeps
   global state in its ticker and two copies of it would both be driving
   rAF.

   There was a prefetchGsap() beside this until 2026-12-01, called once from
   App on idle so the chunk was warm before anyone navigated to contact. The
   menu made it dead code: the menu is on every page and asks for gsap on
   mount, so by the time any idle callback fired the request was already in
   flight. The eager request is the trade it looks like -- about 28kB gzipped
   fetched after first paint on every visit, for the one piece of UI that is
   on every page and is the only navigation there is. Nothing blocks on it;
   CSS opens the menu on :hover until it lands. */
let pending = null

export function loadGsap() {
  if (!pending) {
    // Named first: gsap's ESM build exports both, and the named one is the
    // same object the default re-exports.
    pending = import('gsap').then((module) => module.gsap || module.default)
  }

  return pending
}
