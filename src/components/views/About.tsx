import { motion } from 'framer-motion'
import { PROFILE, SKILLS } from '../../data/content'
import { childVariants, staggerVariants } from '../../lib/motion'

/**
 * About. Prose on the left, a data column on the right — the layout itself
 * separates the narrative from the facts.
 */
export default function About({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      variants={staggerVariants(reduced)}
      className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24"
    >
      <motion.p variants={childVariants(reduced)} className="label text-muted">
        About
      </motion.p>

      <div className="mt-4 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          {/* h1, not h2: one view is mounted at a time, so each view is its own page. */}
          <motion.h1
            variants={childVariants(reduced)}
            className="display max-w-2xl text-[clamp(1.75rem,5vw,3rem)] font-semibold text-ink"
          >
            Building at the intersection of software, machine learning, and markets.
          </motion.h1>

          <div className="mt-8 space-y-5">
            {PROFILE.about.map((para) => (
              <motion.p
                key={para.slice(0, 24)}
                variants={childVariants(reduced)}
                className="max-w-2xl text-base leading-relaxed text-muted"
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <motion.dl variants={childVariants(reduced)} className="space-y-4">
            {[
              ['Based in', PROFILE.location],
              ['School', `${PROFILE.school}, ${PROFILE.gradYear}`],
              ['Focus', PROFILE.focus.replace(/\.$/, '')],
            ].map(([term, value]) => (
              <div
                key={term}
                className="border-t border-line pt-4 first:border-t-0 first:pt-0"
              >
                <dt className="label text-muted">{term}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink">{value}</dd>
              </div>
            ))}
          </motion.dl>

          <div>
            <motion.h2
              variants={childVariants(reduced)}
              className="label text-muted"
            >
              Skills
            </motion.h2>
            <motion.ul
              variants={staggerVariants(reduced)}
              className="mt-4 flex flex-wrap gap-2"
            >
              {SKILLS.map((skill) => (
                <motion.li
                  key={skill}
                  variants={childVariants(reduced)}
                  className="label transition-ui border border-line px-2.5 py-1.5 text-muted hover:border-accent/60 hover:text-accent"
                >
                  {skill}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
