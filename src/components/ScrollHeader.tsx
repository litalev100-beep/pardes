import { useEffect, useRef } from 'react'
import pardesLogo from '../assets/pardes-logo.png'
import { STAGE_PROGRESS, STAGE_TRACK_ID, scrollToStageProgress } from '../utils/scrollStage'

const NAV_ITEMS = [
  { href: '#teas', label: 'חליטות' },
  { href: '#story', label: 'הסיפור' },
  { href: '#ritual', label: 'הטקס' },
]

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

export function ScrollHeader() {
  const logoLinkRef = useRef<HTMLAnchorElement | null>(null)
  const barRef = useRef<HTMLElement | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const hintRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      rafId = 0
      const vw = window.innerWidth
      const vh = window.innerHeight
      const isMobile = vw < 980
      const isCompact = vw < 680

      const scrollY = window.scrollY
      const track = document.getElementById(STAGE_TRACK_ID)

      // Unified logo dock progress (0 -> 1) synced with the pinned Hero -> Story stage
      let raw: number
      if (!isMobile && track) {
        const maxStageScroll = Math.max(1, track.offsetHeight - vh)
        const stageP = Math.min(1, Math.max(0, (scrollY - track.offsetTop) / maxStageScroll))
        raw = Math.min(1, Math.max(0, stageP / 0.52))
      } else {
        const scrollEnd = Math.max(260, Math.min(480, vh * 0.54))
        raw = Math.min(1, Math.max(0, scrollY / scrollEnd))
      }

      const eased = 1 - Math.pow(1 - raw, 3)

      // Logo base dimensions (rendered at hero size and scaled down cleanly)
      const heroSize = isCompact
        ? Math.min(250, vw * 0.58)
        : Math.min(350, Math.max(230, vw * 0.25, vh * 0.34))
      const dockSize = isCompact ? 42 : 52
      const headerHeight = isCompact ? 64 : 78
      const edgePad = isCompact ? 20 : Math.max(28, (vw - 1280) / 2 + 28)

      // Center logo vertically inside the pure hero viewport
      const startCx = vw / 2
      const startCy = vh * 0.5

      // End docked cleanly in the top-right corner
      const endCx = vw - edgePad - dockSize / 2
      const endCy = headerHeight / 2

      const cx = startCx + (endCx - startCx) * eased
      const cy = startCy + (endCy - startCy) * eased
      const scale = 1 + (dockSize / heroSize - 1) * eased

      if (logoLinkRef.current) {
        const el = logoLinkRef.current
        el.style.width = `${heroSize}px`
        el.style.height = `${heroSize}px`
        el.style.transform = `translate3d(${cx - heroSize / 2}px, ${cy - heroSize / 2}px, 0) scale(${scale})`
        el.setAttribute('data-docked', raw > 0.85 ? 'true' : 'false')
      }

      // Scroll hint: visible only while the logo stands alone
      if (hintRef.current) {
        const hintOpacity = 1 - smoothstep(0, 0.18, raw)
        hintRef.current.style.opacity = `${hintOpacity}`
        hintRef.current.style.visibility = hintOpacity > 0.01 ? 'visible' : 'hidden'
      }

      const barProgress = smoothstep(0.55, 0.96, raw)
      if (barRef.current) {
        barRef.current.style.opacity = `${barProgress}`
        barRef.current.style.pointerEvents = barProgress > 0.4 ? 'auto' : 'none'
      }

      if (navRef.current) {
        navRef.current.style.opacity = `${barProgress}`
        navRef.current.style.transform = `translateY(${(1 - barProgress) * -10}px)`
      }
    }

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (window.innerWidth >= 980 && href === '#story') {
      e.preventDefault()
      scrollToStageProgress(STAGE_PROGRESS.storyHold)
    }
  }

  return (
    <>
      {/* Sticky header bar revealed once logo docks in top-right */}
      <header ref={barRef} className="site-header" aria-label="ניווט ראשי">
        <div className="site-header-inner">
          <div className="header-logo-spacer" aria-hidden="true" />
          <nav ref={navRef} className="site-nav">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <a
        ref={hintRef}
        href="#story"
        onClick={(e) => handleNavClick(e, '#story')}
        className="scroll-hint"
      >
        <span>היכנסו לפרדס</span>
        <span className="scroll-hint-arrow" aria-hidden="true" />
      </a>

      {/* Single continuous scroll-linked logo: hero center -> docked top-right */}
      <a
        ref={logoLinkRef}
        href="#top"
        onClick={scrollToTop}
        className="floating-brand-logo"
        aria-label="פרדס, חזרה לראש העמוד"
      >
        <img src={pardesLogo} alt="פרדס" />
      </a>
    </>
  )
}
