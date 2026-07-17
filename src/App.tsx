import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ViewId } from './data/content'
import { viewVariants } from './lib/motion'
import { useTheme } from './lib/useTheme'
import CanvasBackground from './components/CanvasBackground'
import Nav from './components/Nav'
import Hero from './components/views/Hero'
import Work from './components/views/Work'
import About from './components/views/About'
import Contact from './components/views/Contact'

/**
 * Client-side view switching, no router. Each view is a full-screen "world";
 * AnimatePresence mode="wait" guarantees exactly one is mounted at a time, so
 * the outgoing view finishes leaving before the next one arrives.
 *
 * A router would buy shareable URLs but costs a dependency and the guaranteed
 * single-view invariant the transition depends on. Worth revisiting only if
 * deep links to /work become a requirement.
 */
export default function App() {
  const [view, setView] = useState<ViewId>('home')
  const { theme, toggle } = useTheme('dark')
  const reduced = useReducedMotion() ?? false

  const navigate = useCallback((id: ViewId) => {
    setView(id)
    // Views swap in place, so scroll position has to be reset by hand.
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:flex focus:min-h-11 focus:items-center focus:border focus:border-accent focus:bg-bg focus:px-4 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <CanvasBackground theme={theme} reduced={reduced} />
      {/*
        Scrim between the canvas and the content. Type is left-aligned, so the
        wash is heaviest on the left and clears to nothing on the right — the
        chart keeps its detail where there is no text over it, and contrast is
        guaranteed where there is.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-r from-bg via-bg/70 to-transparent"
      />

      <Nav
        active={view}
        onChange={navigate}
        theme={theme}
        onToggleTheme={toggle}
        reduced={reduced}
      />

      <main id="main" className="relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={view}
            variants={viewVariants(reduced)}
            initial="initial"
            animate="animate"
            exit="exit"
            aria-label={view}
          >
            {view === 'home' && <Hero onNavigate={navigate} reduced={reduced} />}
            {view === 'work' && <Work reduced={reduced} />}
            {view === 'about' && <About reduced={reduced} />}
            {view === 'contact' && <Contact reduced={reduced} />}
          </motion.section>
        </AnimatePresence>
      </main>
    </>
  )
}
