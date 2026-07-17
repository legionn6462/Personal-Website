import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PROFILE, type ViewId } from '../../data/content'
import { childVariants, staggerVariants } from '../../lib/motion'

/**
 * Home. The thesis line is the hero — set large, with the payoff phrase
 * carrying the only accent color on the screen.
 */
export default function Hero({
  onNavigate,
  reduced,
}: {
  onNavigate: (id: ViewId) => void
  reduced: boolean
}) {
  // The line is split so the payoff phrase can carry the accent. Keeping the
  // pieces adjacent in one <h1> means it still reads as one sentence to AT.
  // Falls back to an unhighlighted line if the phrase isn't found, rather than
  // emitting text that isn't in heroLine.
  const at = PROFILE.heroLine.indexOf(PROFILE.heroAccent)
  const lead = at === -1 ? PROFILE.heroLine : PROFILE.heroLine.slice(0, at)
  const accent = at === -1 ? '' : PROFILE.heroAccent
  const tail = at === -1 ? '' : PROFILE.heroLine.slice(at + PROFILE.heroAccent.length)

  return (
    <motion.div
      variants={staggerVariants(reduced)}
      className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pt-24 pb-16 sm:px-8"
    >
      <motion.p
        variants={childVariants(reduced)}
        className="mb-6 font-serif text-lg text-muted"
      >
        {PROFILE.name}
        <span aria-hidden="true" className="mx-2 text-line">
          /
        </span>
        {PROFILE.location}
      </motion.p>

      <motion.h1
        variants={childVariants(reduced)}
        className="display max-w-4xl text-[clamp(2rem,7.5vw,4.25rem)] font-semibold text-ink"
      >
        {lead}
        <span className="text-accent">{accent}</span>
        {tail}
      </motion.h1>

      <motion.p
        variants={childVariants(reduced)}
        className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
      >
        {PROFILE.focus} Currently at {PROFILE.school}, {PROFILE.gradYear}.
      </motion.p>

      <motion.div
        variants={childVariants(reduced)}
        className="mt-10 flex flex-wrap items-center gap-3"
      >
        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="transition-ui hover-darken group flex min-h-11 items-center gap-2 bg-accent-surface px-5 text-sm font-medium text-white"
        >
          See the work
          <ArrowRight
            size={15}
            strokeWidth={2}
            aria-hidden="true"
            className="transition-ui group-hover:translate-x-0.5"
          />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="transition-ui flex min-h-11 items-center border border-line px-5 text-sm font-medium text-ink hover:border-accent hover:text-accent"
        >
          Get in touch
        </button>
      </motion.div>
    </motion.div>
  )
}
