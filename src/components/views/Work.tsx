import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FILTERS, PROJECTS, type Filter } from '../../data/content'
import { childVariants, staggerVariants } from '../../lib/motion'
import ProjectCard from '../ProjectCard'

/** Work. Filters narrow the grid; cards reflow with a layout animation. */
export default function Work({ reduced }: { reduced: boolean }) {
  const [filter, setFilter] = useState<Filter>('All')

  const visible = useMemo(
    () =>
      filter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter)),
    [filter],
  )

  return (
    <motion.div
      variants={staggerVariants(reduced)}
      className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24"
    >
      <motion.p variants={childVariants(reduced)} className="label text-muted">
        Work
      </motion.p>

      {/* h1, not h2: one view is mounted at a time, so each view is its own page. */}
      <motion.h1
        variants={childVariants(reduced)}
        className="display mt-4 max-w-3xl text-[clamp(1.75rem,5vw,3rem)] font-semibold text-ink"
      >
        Ventures, research, and things shipped to real users.
      </motion.h1>

      {/* Filters. The count is live so the control reports its own effect. */}
      <motion.div
        variants={childVariants(reduced)}
        className="mt-10 flex flex-wrap items-center gap-2 border-b border-line pb-5"
      >
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isActive = f === filter
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={isActive}
                className={`label transition-ui flex min-h-11 items-center border px-3 ${
                  isActive
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-line text-muted hover:border-muted hover:text-ink'
                }`}
              >
                {f}
              </button>
            )
          })}
        </div>
        <p aria-live="polite" className="label ml-auto text-muted">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>
      </motion.div>

      <motion.ul
        variants={staggerVariants(reduced)}
        className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} reduced={reduced} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </motion.div>
  )
}
