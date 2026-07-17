import { motion } from 'framer-motion'
import type { Project } from '../data/content'
import { childVariants } from '../lib/motion'

/**
 * A project. Sharp corners, hairline border, no shadow — the hover state is a
 * border that lights to accent and a rule that draws across the top, so the
 * card gains an edge rather than lifting off the page.
 */
export default function ProjectCard({
  project,
  reduced,
}: {
  project: Project
  reduced: boolean
}) {
  return (
    <motion.li
      variants={childVariants(reduced)}
      exit={
        reduced
          ? { opacity: 0, transition: { duration: 0.1 } }
          : { opacity: 0, scale: 0.96, transition: { duration: 0.2 } }
      }
      layout={!reduced}
      className="transition-ui group relative flex flex-col border border-line bg-surface/80 p-6 backdrop-blur-sm hover:border-accent/60 focus-within:border-accent/60 sm:p-8"
    >
      {/* Top rule draws in from the left on hover. */}
      <span
        aria-hidden="true"
        className="transition-ui-slow absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="text-lg font-semibold tracking-tight text-ink">
          {project.title}
        </h2>
        {project.award && (
          <span className="label border border-accent/40 bg-accent-soft px-1.5 py-0.5 text-accent">
            {project.award}
          </span>
        )}
      </div>

      {project.role && (
        <p className="label mt-2 text-muted">{project.role}</p>
      )}

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="label transition-ui border border-line px-2.5 py-1.5 text-muted group-hover:text-ink"
          >
            {tag}
          </li>
        ))}
      </ul>
    </motion.li>
  )
}
