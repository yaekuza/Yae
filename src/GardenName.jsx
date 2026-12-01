import { useEffect, useRef, useState } from 'react'

/* The garden is loaded on demand rather than imported at the top.

   It is the largest single module in the project and it draws one element at
   the very bottom of the home page, behind a full page of scrolling. Importing
   it statically put all of it in the entry chunk, so every visitor paid for it
   before the first paint of a hero they had not scrolled past yet. As a dynamic
   import it becomes its own chunk, fetched after the page is already up.

   The import is still started on mount, not on `active`. Waiting for the
   footer to be revealed would save the download for people who never scroll
   that far, but it would also mean arriving at an empty canvas on a slow
   connection -- and the name is the content there, not decoration. */
export default function GardenName({ text, color, active }) {
  const canvasRef = useRef()
  const gardenRef = useRef(null)

  /* State, not just the ref, and the reason is the two effects below. They
     drive the garden from props, so they have to run again once it exists --
     and a ref being filled in is not a render. Without this the garden would
     load, sit there, and never be told to start, because `active` was already
     true before the chunk arrived and nothing re-ran to pass it on. */
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return undefined
    }

    // The effect can be torn down, and in StrictMode will be, before the
    // chunk resolves. Without this flag the late garden would attach to a
    // canvas React has already discarded and never be destroyed.
    let live = true

    import('./garden').then(({ createGarden }) => {
      if (!live) {
        return
      }

      const garden = createGarden(canvas, { text })
      gardenRef.current = garden
      setReady(true)

      // The serif is measured on the canvas, so a late webfont swap needs a
      // relayout.
      document.fonts.ready.then(() => {
        if (gardenRef.current === garden) {
          garden.remeasure()
        }
      })
    })

    return () => {
      live = false
      gardenRef.current?.destroy()
      gardenRef.current = null
      setReady(false)
    }
  }, [text])

  useEffect(() => {
    if (!ready) {
      return
    }

    gardenRef.current?.setColor(color)
  }, [color, ready])

  useEffect(() => {
    const garden = ready ? gardenRef.current : null

    if (!garden) {
      return undefined
    }

    garden.setRunning(active)

    if (active) {
      garden.bloom()
    }

    return () => garden.setRunning(false)
  }, [active, ready])

  return (
    <canvas className="site-footer-canvas" ref={canvasRef} role="img" aria-label={text} />
  )
}
