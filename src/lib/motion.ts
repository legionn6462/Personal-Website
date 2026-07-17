import type { Transition, Variants } from 'framer-motion'

/**
 * Motion vocabulary for the whole site. Views are "worlds" that swap out
 * entirely, so the transition needs to read as a cut, not a slide: things
 * arrive from slightly below and slightly small, and leave upward.
 *
 * Every variant here takes a `reduced` flag rather than checking the media
 * query internally, so a single `useReducedMotion()` call at the top of a view
 * governs all of its children.
 */

const EASE_OUT: Transition['ease'] = [0.16, 1, 0.3, 1]
const EASE_IN: Transition['ease'] = [0.7, 0, 0.84, 0]

/** The full-screen view swap, driven by AnimatePresence mode="wait". */
export const viewVariants = (reduced: boolean): Variants => ({
  initial: reduced
    ? { opacity: 0 }
    : { opacity: 0, y: 24, scale: 0.985, filter: 'blur(4px)' },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: reduced
      ? { duration: 0.15 }
      : { duration: 0.5, ease: EASE_OUT, when: 'beforeChildren' },
  },
  exit: reduced
    ? { opacity: 0, transition: { duration: 0.12 } }
    : {
        opacity: 0,
        y: -16,
        scale: 0.99,
        filter: 'blur(4px)',
        transition: { duration: 0.28, ease: EASE_IN },
      },
})

/** Parent of a staggered list. Children use `childVariants`. */
export const staggerVariants = (reduced: boolean): Variants => ({
  animate: {
    transition: reduced
      ? {}
      : { staggerChildren: 0.06, delayChildren: 0.12 },
  },
})

/** Individual item in a staggered reveal. */
export const childVariants = (reduced: boolean): Variants => ({
  initial: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: reduced ? { duration: 0.15 } : { duration: 0.55, ease: EASE_OUT },
  },
})

/** Shared spring for the nav indicator and other layout animations. */
export const layoutSpring: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 38,
  mass: 0.8,
}
