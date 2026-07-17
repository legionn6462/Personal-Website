import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Theme } from '../lib/useTheme'

/** Light/dark switch. The icon cross-fades and rotates through the swap. */
export default function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme
  onToggle: () => void
}) {
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="transition-ui grid h-11 w-11 shrink-0 place-items-center border border-transparent text-muted hover:border-line hover:text-ink sm:ml-1"
    >
      <span className="relative grid h-4 w-4 place-items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute inset-0 grid place-items-center"
          >
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  )
}
