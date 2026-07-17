import { useCallback, useLayoutEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

/**
 * Theme lives in React state and drives a `dark` class on <html>.
 * Deliberately not persisted — every visit opens in dark.
 *
 * The class is applied in a layout effect, not a passive one, because
 * CanvasBackground reads its colors from CSS custom properties in a passive
 * effect keyed on `theme`. React flushes every layout effect before any passive
 * effect, so this ordering guarantees the canvas samples the new palette rather
 * than the outgoing one.
 */
export function useTheme(initial: Theme = 'dark') {
  const [theme, setTheme] = useState<Theme>(initial)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle }
}
