import { motion } from 'framer-motion'
import { VIEWS, type ViewId } from '../data/content'
import { layoutSpring } from '../lib/motion'
import ThemeToggle from './ThemeToggle'
import type { Theme } from '../lib/useTheme'

/**
 * Fixed top nav. The active item is marked by a single accent rule that
 * physically travels between items via a shared layoutId — one moving object
 * rather than four independent underlines fading in and out.
 */
export default function Nav({
  active,
  onChange,
  theme,
  onToggleTheme,
  reduced,
}: {
  active: ViewId
  onChange: (id: ViewId) => void
  theme: Theme
  onToggleTheme: () => void
  reduced: boolean
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="border-b border-line/70 bg-bg/70 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8"
        >
          {/* The mark doubles as a home link — a monogram, not a logo lockup. */}
          <button
            type="button"
            onClick={() => onChange('home')}
            className="group flex min-h-11 shrink-0 items-center gap-2.5 pr-0 sm:pr-2"
            aria-label="Akash Cherala — go to home"
          >
            <span
              aria-hidden="true"
              className="transition-ui grid h-7 w-7 place-items-center border border-line font-serif text-sm text-ink group-hover:border-accent group-hover:text-accent"
            >
              AC
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-ink sm:inline">
              Akash Cherala
            </span>
          </button>

          <div className="flex items-center gap-1 sm:gap-2">
            <ul className="flex items-center">
              {VIEWS.map((view) => {
                const isActive = view.id === active
                return (
                  <li key={view.id}>
                    <button
                      type="button"
                      onClick={() => onChange(view.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`transition-ui relative flex min-h-11 items-center px-1.5 text-[13px] font-medium sm:px-3.5 sm:text-sm ${
                        isActive
                          ? 'text-ink'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {view.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          aria-hidden="true"
                          className="absolute inset-x-1.5 -bottom-px h-px bg-accent"
                          transition={reduced ? { duration: 0 } : layoutSpring}
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </nav>
      </div>
    </header>
  )
}
