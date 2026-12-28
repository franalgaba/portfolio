import { useEffect, useRef } from 'react'
import { createGrid, setAlive, step, textWidth, writeText } from '~/lib/life'

const NAME = 'fran algaba'
const ROWS = 26
const MAX_CELL = 6
const TICK_MS = 100
const HOLD_TICKS = 25
const MAX_GENERATIONS = 600
/** Longest oscillation treated as "nothing new is going to happen". */
const MAX_PERIOD = 6
/** How much of a dead cell's ink survives each tick. */
const FADE = 0.55
/** R-pentomino: five cells that stay busy for a long time. */
const BRUSH = [[0, -1], [1, -1], [-1, 0], [0, 0], [0, 1]]

/**
 * Conway's Game of Life seeded with a name. Decorative: it writes the name,
 * lets it evolve, and starts over once it settles. Dragging draws cells.
 */
export function Life() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const darkMode = matchMedia('(prefers-color-scheme: dark)')

    let cell = MAX_CELL
    let grid = createGrid(1, 1)
    let ink = new Float32Array(1)
    let hold = 0
    let generation = 0
    let history: string[] = []
    let timer: number | undefined
    let visible = true

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(canvas).color
      grid.cells.forEach((alive, i) => {
        ink[i] = alive ? 1 : ink[i] * FADE
        if (ink[i] < 0.05) return
        ctx.globalAlpha = alive ? 1 : ink[i] * 0.5
        const x = (i % grid.cols) * cell
        const y = Math.floor(i / grid.cols) * cell
        ctx.fillRect(x, y, cell - 1, cell - 1)
      })
    }

    const restart = () => {
      writeText(grid, NAME)
      hold = HOLD_TICKS
      generation = 0
      history = []
    }

    const tick = () => {
      if (hold > 0) {
        hold--
      } else if (generation >= MAX_GENERATIONS) {
        restart()
      } else {
        grid = step(grid)
        generation++
        const state = grid.cells.join('')
        if (history.includes(state)) {
          generation = MAX_GENERATIONS
          hold = HOLD_TICKS
        }
        history = [...history.slice(1 - MAX_PERIOD), state]
      }
      draw()
    }

    const syncTimer = () => {
      window.clearInterval(timer)
      if (visible && !document.hidden && !reducedMotion.matches) {
        timer = window.setInterval(tick, TICK_MS)
      }
    }

    const resize = () => {
      const width = canvas.clientWidth
      const nextCell = Math.max(2, Math.min(MAX_CELL, Math.floor(width / (textWidth(NAME) + 1))))
      const cols = Math.floor(width / nextCell)
      if (cols === grid.cols && nextCell === cell) return
      cell = nextCell
      grid = createGrid(cols, ROWS)
      ink = new Float32Array(cols * ROWS)
      const ratio = window.devicePixelRatio || 1
      canvas.style.height = `${ROWS * cell}px`
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(ROWS * cell * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      restart()
      draw()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion.matches) return
      const box = canvas.getBoundingClientRect()
      const x = Math.floor((event.clientX - box.left) / cell)
      const y = Math.floor((event.clientY - box.top) / cell)
      for (const [dx, dy] of BRUSH) {
        setAlive(grid, x + dx, y + dy)
      }
      if (generation >= MAX_GENERATIONS) generation = 0
      history = []
      draw()
    }

    const onMotionChange = () => {
      restart()
      ink.fill(0)
      draw()
      syncTimer()
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncTimer()
    })

    resize()
    syncTimer()
    resizeObserver.observe(canvas)
    intersectionObserver.observe(canvas)
    canvas.addEventListener('pointermove', onPointerMove)
    document.addEventListener('visibilitychange', syncTimer)
    reducedMotion.addEventListener('change', onMotionChange)
    darkMode.addEventListener('change', draw)

    return () => {
      window.clearInterval(timer)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', syncTimer)
      reducedMotion.removeEventListener('change', onMotionChange)
      darkMode.removeEventListener('change', draw)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="block w-full touch-pan-y" />
}
