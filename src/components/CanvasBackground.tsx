import { useEffect, useRef } from 'react'
import type { Theme } from '../lib/useTheme'

/**
 * The site's signature element: a live market tape rendered behind everything.
 *
 * Three layers, back to front:
 *   1. a faint horizontal price grid,
 *   2. a slowly drifting lattice of connected nodes,
 *   3. two random walks — a lead series and a fainter "benchmark" behind it —
 *      scrolling right to left, with an autoscaling y-axis and a leading-edge
 *      readout.
 *
 * The series is a real geometric random walk (log-normal steps from Box-Muller
 * Gaussian shocks) rather than a decorative sine wave, and the y-axis rescales
 * toward the visible range the way a live chart does. Points advance on a fixed
 * timestep so the drift speed is identical at 60Hz and 144Hz.
 *
 * Decorative only: aria-hidden, non-interactive, paused when the tab is hidden,
 * and reduced to a single static frame under prefers-reduced-motion.
 */

const PX_PER_POINT = 6
const STEP_MS = 55
const MU = 0.00004 // per-step log drift
const SIGMA = 0.0075 // per-step log volatility
const NODE_LINK_DIST = 140
const MAX_NODES = 42

type Node = { x: number; y: number; vx: number; vy: number }

type Palette = {
  line: string
  node: string
  grid: string
  lineAlpha: number
  nodeAlpha: number
  gridAlpha: number
}

function readPalette(el: HTMLElement): Palette {
  const s = getComputedStyle(el)
  const v = (name: string) => s.getPropertyValue(name).trim()
  return {
    line: v('--canvas-line') || '31, 111, 237',
    node: v('--canvas-node') || '139, 148, 158',
    grid: v('--canvas-grid') || '139, 148, 158',
    lineAlpha: Number(v('--canvas-line-alpha')) || 0.7,
    nodeAlpha: Number(v('--canvas-node-alpha')) || 0.5,
    gridAlpha: Number(v('--canvas-grid-alpha')) || 0.1,
  }
}

/** Standard normal via Box-Muller. */
function gaussian(): number {
  let u = 0
  let v = 0
  while (u === 0) u = Math.random()
  while (v === 0) v = Math.random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

type Series = {
  values: number[]
  step: () => void
}

function makeSeries(count: number, start: number, vol: number): Series {
  const values: number[] = []
  let last = start
  for (let i = 0; i < count; i++) {
    last = last * Math.exp(MU + vol * gaussian())
    values.push(last)
  }
  return {
    values,
    step() {
      const next =
        values[values.length - 1] * Math.exp(MU + vol * gaussian())
      values.push(next)
      // Keep the buffer bounded — anything off the left edge is dropped.
      if (values.length > count + 4) values.shift()
    },
  }
}

export default function CanvasBackground({
  theme,
  reduced,
}: {
  theme: Theme
  reduced: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const palette = readPalette(document.documentElement)
    let width = 0
    let height = 0
    let dpr = 1

    let lead: Series | null = null
    let bench: Series | null = null
    let nodes: Node[] = []

    // Smoothed y-axis bounds so the autoscale eases instead of jumping.
    let lo = 0
    let hi = 0
    let boundsReady = false

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(rect.width, 1)
      height = Math.max(rect.height, 1)
      canvas!.width = Math.round(width * dpr)
      canvas!.height = Math.round(height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.ceil(width / PX_PER_POINT) + 2
      lead = makeSeries(count, 100, SIGMA)
      bench = makeSeries(count, 100, SIGMA * 0.45)
      boundsReady = false

      const target = Math.min(MAX_NODES, Math.round((width * height) / 42000))
      nodes = Array.from({ length: Math.max(target, 8) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
      }))
    }

    /** Ease the visible price range toward the data's actual range. */
    function updateBounds() {
      const all = [...lead!.values, ...bench!.values]
      const min = Math.min(...all)
      const max = Math.max(...all)
      const pad = (max - min) * 0.55 + 0.4
      const targetLo = min - pad
      const targetHi = max + pad
      if (!boundsReady) {
        lo = targetLo
        hi = targetHi
        boundsReady = true
        return
      }
      lo += (targetLo - lo) * 0.04
      hi += (targetHi - hi) * 0.04
    }

    const toY = (value: number) => {
      const t = (value - lo) / Math.max(hi - lo, 1e-6)
      // The tape is deliberately banded into the lower third. Across the full
      // height it cut straight through the hero paragraph and fought the type;
      // down here it reads as a horizon under the content instead.
      return height * (0.94 - t * 0.32)
    }

    function drawGrid() {
      ctx!.save()
      ctx!.strokeStyle = `rgba(${palette.grid}, ${palette.gridAlpha})`
      ctx!.lineWidth = 1
      for (let i = 1; i < 6; i++) {
        // Snap to the half-pixel so hairlines stay hairlines.
        const y = Math.round((height / 6) * i) + 0.5
        ctx!.beginPath()
        ctx!.moveTo(0, y)
        ctx!.lineTo(width, y)
        ctx!.stroke()
      }
      ctx!.restore()
    }

    function drawNodes() {
      ctx!.save()
      for (const n of nodes) {
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, 1.4, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(${palette.node}, ${palette.nodeAlpha * 0.9})`
        ctx!.fill()
      }
      ctx!.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.hypot(dx, dy)
          if (dist > NODE_LINK_DIST) continue
          // Links fade out as the pair separates.
          const a = (1 - dist / NODE_LINK_DIST) * palette.nodeAlpha * 0.35
          ctx!.strokeStyle = `rgba(${palette.node}, ${a})`
          ctx!.beginPath()
          ctx!.moveTo(nodes[i].x, nodes[i].y)
          ctx!.lineTo(nodes[j].x, nodes[j].y)
          ctx!.stroke()
        }
      }
      ctx!.restore()
    }

    function seriesPath(values: number[], offset: number) {
      ctx!.beginPath()
      for (let i = 0; i < values.length; i++) {
        const x = i * PX_PER_POINT - offset
        const y = toY(values[i])
        if (i === 0) ctx!.moveTo(x, y)
        else ctx!.lineTo(x, y)
      }
    }

    function drawSeries(offset: number) {
      // Benchmark: same process, lower vol, pushed back with alpha.
      ctx!.save()
      ctx!.strokeStyle = `rgba(${palette.node}, ${palette.nodeAlpha * 0.5})`
      ctx!.lineWidth = 1
      ctx!.setLineDash([3, 5])
      seriesPath(bench!.values, offset)
      ctx!.stroke()
      ctx!.restore()

      const values = lead!.values

      // Area under the lead line — a single faint wash, no gradient stack.
      ctx!.save()
      seriesPath(values, offset)
      ctx!.lineTo(values.length * PX_PER_POINT - offset, height + 2)
      ctx!.lineTo(-offset, height + 2)
      ctx!.closePath()
      const fill = ctx!.createLinearGradient(0, 0, 0, height)
      fill.addColorStop(0, `rgba(${palette.line}, ${palette.lineAlpha * 0.14})`)
      fill.addColorStop(1, `rgba(${palette.line}, 0)`)
      ctx!.fillStyle = fill
      ctx!.fill()
      ctx!.restore()

      // The lead line itself.
      ctx!.save()
      ctx!.strokeStyle = `rgba(${palette.line}, ${palette.lineAlpha})`
      ctx!.lineWidth = 1.6
      ctx!.lineJoin = 'round'
      ctx!.lineCap = 'round'
      seriesPath(values, offset)
      ctx!.stroke()
      ctx!.restore()

      // Leading edge: dot plus a mono readout of the current level.
      const lastX = (values.length - 1) * PX_PER_POINT - offset
      const lastY = toY(values[values.length - 1])

      ctx!.save()
      ctx!.beginPath()
      ctx!.arc(lastX, lastY, 2.6, 0, Math.PI * 2)
      ctx!.fillStyle = `rgba(${palette.line}, 1)`
      ctx!.fill()
      ctx!.beginPath()
      ctx!.arc(lastX, lastY, 7, 0, Math.PI * 2)
      ctx!.fillStyle = `rgba(${palette.line}, 0.14)`
      ctx!.fill()
      ctx!.restore()

      if (width > 480) {
        ctx!.save()
        // Canvas can't read --font-serif, so this mirrors it by hand. Keep the
        // two in sync: index.css is the source of truth. Instrument Serif is a
        // display face, so the readout is set a touch larger than a body label.
        ctx!.font = "400 13px 'Instrument Serif', Georgia, serif"
        ctx!.textAlign = 'right'
        ctx!.textBaseline = 'middle'
        ctx!.fillStyle = `rgba(${palette.line}, ${palette.lineAlpha * 0.9})`
        ctx!.fillText(
          values[values.length - 1].toFixed(2),
          Math.min(lastX - 12, width - 16),
          lastY,
        )
        ctx!.restore()
      }
    }

    function render(offset: number) {
      ctx!.clearRect(0, 0, width, height)
      drawGrid()
      drawNodes()
      drawSeries(offset)
    }

    resize()
    updateBounds()

    // Reduced motion: compose one frame and stop. No loop, no rAF.
    if (reduced) {
      render(0)
      const ro = new ResizeObserver(() => {
        resize()
        updateBounds()
        render(0)
      })
      ro.observe(canvas)
      return () => ro.disconnect()
    }

    let raf = 0
    let last = performance.now()
    let acc = 0

    function frame(now: number) {
      // Clamp dt so a backgrounded tab doesn't fast-forward the walk on return.
      const dt = Math.min(now - last, 100)
      last = now
      acc += dt

      while (acc >= STEP_MS) {
        lead!.step()
        bench!.step()
        acc -= STEP_MS
      }

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = width + 20
        if (n.x > width + 20) n.x = -20
        if (n.y < -20) n.y = height + 20
        if (n.y > height + 20) n.y = -20
      }

      updateBounds()
      // Sub-step interpolation: the tape slides smoothly between price ticks.
      render((acc / STEP_MS) * PX_PER_POINT)
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)

    const ro = new ResizeObserver(() => {
      resize()
      updateBounds()
    })
    ro.observe(canvas)

    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
    // Re-reading the palette is why `theme` is a dependency: the effect tears
    // down and rebuilds so the canvas repaints in the new theme's colors.
  }, [theme, reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  )
}
