import { useEffect, useRef } from 'react'
import { INGREDIENT_ICONS, type IngredientIconId } from '../data/ingredientIcons'

// The cursor trail draws vector icons only
const ICON_IDS = (Object.keys(INGREDIENT_ICONS) as IngredientIconId[]).filter(
  (id) => INGREDIENT_ICONS[id].d,
)
const MIN_DISTANCE_PX = 42
const BURST_RESET_MS = 180
const MAX_ACTIVE_GLYPHS = 28

export function IngredientCursorTrail() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Skip on touch-only devices or when reduced motion is requested
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || prefersReducedMotion) return

    let lastX = -9999
    let lastY = -9999
    let lastMoveTime = 0
    let lastIconIdx = -1

    const pickRandomIcon = () => {
      if (ICON_IDS.length <= 1) return ICON_IDS[0]
      let idx = Math.floor(Math.random() * ICON_IDS.length)
      if (idx === lastIconIdx) {
        idx = (idx + 1 + Math.floor(Math.random() * (ICON_IDS.length - 1))) % ICON_IDS.length
      }
      lastIconIdx = idx
      return ICON_IDS[idx]
    }

    const spawnGlyph = (x: number, y: number, isLead: boolean) => {
      while (container.childElementCount >= MAX_ACTIVE_GLYPHS && container.firstElementChild) {
        container.firstElementChild.remove()
      }

      const icon = INGREDIENT_ICONS[pickRandomIcon()]
      const size = isLead ? 28 : 22 + Math.round(Math.random() * 5)
      const rotate = (Math.random() * 44 - 22).toFixed(1)
      const driftY = (-8 - Math.random() * 10).toFixed(1)
      const driftX = (Math.random() * 10 - 5).toFixed(1)

      const wrapper = document.createElement('span')
      wrapper.className = `cursor-glyph${isLead ? ' is-lead' : ''}`
      wrapper.style.left = `${x}px`
      wrapper.style.top = `${y}px`
      wrapper.style.width = `${size}px`
      wrapper.style.height = `${size}px`
      wrapper.style.setProperty('--glyph-rot', `${rotate}deg`)
      wrapper.style.setProperty('--glyph-dx', `${driftX}px`)
      wrapper.style.setProperty('--glyph-dy', `${driftY}px`)

      const svgNS = 'http://www.w3.org/2000/svg'
      const svg = document.createElementNS(svgNS, 'svg')
      svg.setAttribute('viewBox', icon.viewBox!)
      svg.setAttribute('fill', 'currentColor')
      svg.setAttribute('fill-rule', 'nonzero')
      svg.setAttribute('aria-hidden', 'true')

      const path = document.createElementNS(svgNS, 'path')
      path.setAttribute('d', icon.d!)
      svg.appendChild(path)
      wrapper.appendChild(svg)

      container.appendChild(wrapper)

      wrapper.addEventListener(
        'animationend',
        () => {
          wrapper.remove()
        },
        { once: true },
      )
    }

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return

      const now = performance.now()
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      const dist = Math.hypot(dx, dy)
      const isNewBurst = now - lastMoveTime > BURST_RESET_MS

      if (!isNewBurst && dist < MIN_DISTANCE_PX) return

      lastX = e.clientX
      lastY = e.clientY
      lastMoveTime = now

      spawnGlyph(e.clientX, e.clientY, isNewBurst)
    }

    const handleLeave = () => {
      lastMoveTime = 0
      lastX = -9999
      lastY = -9999
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
      container.replaceChildren()
    }
  }, [])

  return <div ref={containerRef} className="cursor-trail-layer" aria-hidden="true" />
}
