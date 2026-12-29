import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ScrollHeader } from './components/ScrollHeader'
import { InkFilter } from './components/InkFrame'
import { TeaBoxCard } from './components/TeaBoxCard'
import { IngredientCursorTrail } from './components/IngredientCursorTrail'
import { TEA_CHARACTERS } from './data/teas'
import { STAGE_PROGRESS, STAGE_TRACK_ID, scrollToStageProgress } from './utils/scrollStage'
import { noOrphan } from './utils/noOrphan'
import pardesLogo from './assets/pardes-logo.png'
import './App.css'

const RITUAL_STEPS = [
  {
    symbol: 'א',
    title: 'בחרו את החליטה',
    text: 'בחרו את הדמות שהכי מתאימה לכם באמצעות הפניית המבט פנימה - מה הלב מבקש?',
  },
  {
    symbol: 'ב',
    title: 'חלטו את התה',
    text: 'מזגו מים חמים ותנו לחליטה להיפתח ולשחרר את החיזוק הרגשי והנפשי אל התה.',
  },
  {
    symbol: 'ג',
    title: 'קחו לכם רגע',
    text: 'ספגו את העוצמות האלו פנימה, ותנו לדמויות של פרדס ללכת לצדכם לאורך היום.',
  },
]

const DARK_RGB: [number, number, number] = [29, 20, 23] // #1d1417
const BRIGHT_RGB: [number, number, number] = [251, 246, 208] // #fbf6d0

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function mixRgb(a: [number, number, number], b: [number, number, number], t: number) {
  const r = Math.round(a[0] + (b[0] - a[0]) * t)
  const g = Math.round(a[1] + (b[1] - a[1]) * t)
  const bl = Math.round(a[2] + (b[2] - a[2]) * t)
  return `rgb(${r}, ${g}, ${bl})`
}

function App() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const stageTrackRef = useRef<HTMLDivElement | null>(null)
  const storyLayerRef = useRef<HTMLElement | null>(null)
  const storyLogoRef = useRef<HTMLImageElement | null>(null)
  const teasSectionRef = useRef<HTMLElement | null>(null)
  const pageShellRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Pinned Hero -> Story transition on desktop:
  // 0.00 -> 0.52: main logo shrinks & glides to top-right
  // 0.08 -> 0.50: duplicate logo fades in as #story header while bg fades to #fbf6d0 bright mode
  // 0.16 -> 0.58: #story copy fades in behind the shrinking logo
  // Past the pinned track, #teas scrolls in naturally and bg fades back to #1d1417 dark mode
  useEffect(() => {
    let rafId = 0

    const resetInlineStyles = () => {
      if (storyLayerRef.current) {
        storyLayerRef.current.style.opacity = ''
        storyLayerRef.current.style.pointerEvents = ''
        storyLayerRef.current.style.visibility = ''
      }
      if (storyLogoRef.current) {
        storyLogoRef.current.style.opacity = ''
      }
      document.documentElement.style.backgroundColor = ''
      document.body.style.backgroundColor = ''
      if (pageShellRef.current) pageShellRef.current.style.backgroundColor = ''
    }

    const update = () => {
      rafId = 0
      const vw = window.innerWidth
      const vh = window.innerHeight
      const isDesktop = vw >= 980
      const track = stageTrackRef.current
      const storyEl = storyLayerRef.current
      const storyLogoEl = storyLogoRef.current
      const teasEl = teasSectionRef.current

      if (!track || !storyEl || !teasEl) return

      if (isDesktop) {
        const maxStageScroll = Math.max(1, track.offsetHeight - vh)
        const p = Math.min(1, Math.max(0, (window.scrollY - track.offsetTop) / maxStageScroll))

        // Duplicate logo starts fading in right as main logo starts shrinking
        const dupLogoOpacity = smoothstep(0.06, 0.42, p)
        // Story section fades in right behind the shrinking logo (no scroll-in)
        const storyOpacity = smoothstep(0.14, 0.54, p)

        // Bright mode (#fbf6d0) fades in with Story and fades back out to dark (#1d1417) as #teas scrolls in
        const brightIn = smoothstep(0.08, 0.46, p)
        const teasTop = teasEl.getBoundingClientRect().top
        const brightOut = smoothstep(vh * 0.34, vh * 0.92, teasTop)
        const brightMix = brightIn * brightOut
        const bgColor = mixRgb(DARK_RGB, BRIGHT_RGB, brightMix)

        document.documentElement.style.transition = 'none'
        document.body.style.transition = 'none'
        if (pageShellRef.current) pageShellRef.current.style.transition = 'none'

        document.documentElement.style.backgroundColor = bgColor
        document.body.style.backgroundColor = bgColor
        if (pageShellRef.current) pageShellRef.current.style.backgroundColor = bgColor

        const nextTheme = brightMix > 0.5 ? 'bright' : 'dark'
        if (document.documentElement.dataset.theme !== nextTheme) {
          document.documentElement.dataset.theme = nextTheme
        }

        storyEl.style.opacity = `${storyOpacity.toFixed(4)}`
        storyEl.style.pointerEvents = storyOpacity > 0.4 ? 'auto' : 'none'
        storyEl.style.visibility = storyOpacity > 0.005 ? 'visible' : 'hidden'

        if (storyLogoEl) {
          storyLogoEl.style.opacity = `${dupLogoOpacity.toFixed(4)}`
        }
      } else {
        // Mobile/tablet fallback: natural vertical flow with CSS fade between dark & bright mode
        document.documentElement.style.transition = ''
        document.body.style.transition = ''
        if (pageShellRef.current) pageShellRef.current.style.transition = ''
        resetInlineStyles()

        const storyTop = storyEl.getBoundingClientRect().top
        const teasTop = teasEl.getBoundingClientRect().top
        const enteredStory = storyTop < vh * 0.68
        const reachedCharacters = teasTop <= vh * 0.52
        const nextTheme = enteredStory && !reachedCharacters ? 'bright' : 'dark'
        if (document.documentElement.dataset.theme !== nextTheme) {
          document.documentElement.dataset.theme = nextTheme
        }
      }
    }

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      document.documentElement.style.transition = ''
      document.body.style.transition = ''
      resetInlineStyles()
      delete document.documentElement.dataset.theme
    }
  }, [])

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const handleFooterNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (window.innerWidth >= 980 && href === '#story') {
      e.preventDefault()
      scrollToStageProgress(STAGE_PROGRESS.storyHold)
    }
  }

  return (
    <div id="top" ref={pageShellRef} className="page-shell">
      <InkFilter />
      <IngredientCursorTrail />
      <ScrollHeader />

      <main>
        {/* PINNED STAGE: Hero Logo -> Story (fades in behind shrinking logo on #fbf6d0 bright mode) */}
        <div id={STAGE_TRACK_ID} ref={stageTrackRef} className="stage-track">
          <div className="stage-sticky">
            {/* HERO — pure dark canvas holding space for the floating logo */}
            <section className="stage-layer stage-hero" aria-label="פתיחה" />

            {/* STORY / MANIFESTO — fades in behind the shrinking logo with duplicate logo header */}
            <section
              id="story"
              ref={storyLayerRef}
              className="stage-layer stage-story story-section"
            >
              <div className="section-container story-inner">
                <img
                  ref={storyLogoRef}
                  src={pardesLogo}
                  alt="פרדס"
                  className="story-logo-header"
                />
                <h2 className="story-title">
                  {noOrphan('לפרדס יש איך לחזק אותך כל יום')}
                </h2>
                <p className="story-body">
                  {noOrphan('פרדס היא סדרת חליטות ששואבות השראה מדמויות עוצמתיות מהמיתולוגיה היהודית. כל אריזה מושפעת מדמות אחרת ושואבת ממנה כוחות, ומטמיעה אותם בכוסות תה שמחזקות את הלב, הגוף והנפש.')}
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* ALL 6 TEAS — scrolls in naturally as background fades back to #1d1417 dark mode */}
        <section id="teas" ref={teasSectionRef} className="teas-section">
          <div className="section-container">
            <div className="teas-header">
              <h2 className="section-title">{noOrphan('החליטות')}</h2>
            </div>

            <div className="teas-grid">
              {TEA_CHARACTERS.map((tea) => (
                <TeaBoxCard key={tea.id} tea={tea} />
              ))}
            </div>
          </div>
        </section>

        {/* RITUAL STEPS */}
        <section id="ritual" className="ritual-section">
          <div className="section-container">
            <div className="ritual-header reveal">
              <span className="section-eyebrow">טקס החליטה</span>
              <h2 className="section-title">{noOrphan('שלושה שלבים לטקס של פרדס')}</h2>
            </div>

            <div className="ritual-grid">
              {RITUAL_STEPS.map((step, idx) => (
                <div
                  key={step.symbol}
                  className="ritual-card reveal"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <span className="ritual-letter">{step.symbol}</span>
                  <h3 className="ritual-card-title">{noOrphan(step.title)}</h3>
                  <p className="ritual-card-text">{noOrphan(step.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER / CIRCLE */}
        <section className="circle-section reveal">
          <div className="section-container circle-inner">
            <span className="section-eyebrow">הצטרפו למעגל</span>
            <h2 className="circle-title">{noOrphan('גלו ראשונים כשחליטות חדשות מתעוררות')}</h2>

            {subscribed ? (
              <p className="circle-success">{noOrphan('נרשמתם למעגל. ניפגש עם החליטה הבאה.')}</p>
            ) : (
              <form className="circle-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="כתובת דואר אלקטרוני"
                  aria-label="כתובת דואר אלקטרוני"
                  className="circle-input"
                />
                <button type="submit" className="circle-submit">
                  הרשמה
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <a href="#top" className="footer-brand" aria-label="פרדס">
            <img src={pardesLogo} alt="פרדס" />
          </a>
          <p className="footer-tagline">{noOrphan('פרדס. תה מן המיתולוגיה היהודית.')}</p>
          <div className="footer-links">
            <a href="#teas" onClick={(e) => handleFooterNavClick(e, '#teas')}>
              חליטות
            </a>
            <a href="#story" onClick={(e) => handleFooterNavClick(e, '#story')}>
              הסיפור
            </a>
            <a href="#ritual">הטקס</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
