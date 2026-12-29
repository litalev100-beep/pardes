import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { TeaCharacter } from '../data/teas'
import { noOrphan } from '../utils/noOrphan'
import { fitSpell } from '../utils/fitSpell'
import { INGREDIENT_ICONS } from '../data/ingredientIcons'
import { InkFrame } from './InkFrame'
import { CharacterArt } from './CharacterArt'
import { TeaIngredientIcon } from './TeaIngredientIcon'

interface TeaBoxCardProps {
  tea: TeaCharacter
}

const WRITE_DURATION_MS = 680
const ERASE_DURATION_MS = 260

export function TeaBoxCard({ tea }: TeaBoxCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [visibleChars, setVisibleChars] = useState(0)

  const charCountRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const flowRef = useRef<HTMLDivElement | null>(null)

  const showSpell = isHovered
  const spell = noOrphan(tea.incantation)
  const fullLength = spell.length
  const { spellLayout } = tea

  // Refit when the box changes size, and once the display font has loaded
  useEffect(() => {
    const flow = flowRef.current
    if (!flow) return
    const fit = () => fitSpell(flow, spell)
    const observer = new ResizeObserver(fit)
    observer.observe(flow)
    document.fonts.ready.then(fit)
    return () => observer.disconnect()
  }, [spell])

  useEffect(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    const startCount = charCountRef.current
    const targetCount = showSpell ? fullLength : 0
    if (startCount === targetCount) return

    const distance = Math.abs(targetCount - startCount)
    const fullDuration = showSpell ? WRITE_DURATION_MS : ERASE_DURATION_MS
    const duration = Math.max(90, fullDuration * (distance / fullLength))
    const startTime = performance.now()

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      // Slightly brisk ease-out so the opening burst rushes in and pushes the title & character
      const eased = showSpell ? 1 - Math.pow(1 - progress, 1.5) : progress * progress
      const nextCount = Math.round(startCount + (targetCount - startCount) * eased)

      charCountRef.current = nextCount
      setVisibleChars(nextCount)

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step)
      } else {
        rafRef.current = null
      }
    }

    rafRef.current = window.requestAnimationFrame(step)

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [showSpell, fullLength])

  const cardStyle = {
    '--card-bg': tea.bg,
    '--card-accent': tea.accent,
    '--card-accent-rgb': tea.accentRgb,
    '--card-highlight': tea.highlight,
    // Width of the banner once it has shrunk into the top-right pocket of the spell
    '--banner-spell-w': `${parseFloat(spellLayout.titleSpacerWidth) * 0.9 + 3.5}cqi`,
    '--front-title-size': spellLayout.frontTitleSize,
    '--spell-title-size': spellLayout.spellTitleSize,
    '--front-char-height': spellLayout.frontCharHeight,
    '--front-char-top': spellLayout.frontCharTop,
    '--spell-char-height': spellLayout.spellCharHeight,
    '--spell-char-top': spellLayout.spellCharTop,
    '--spell-char-left': spellLayout.spellCharLeft,
    '--title-spacer-w': spellLayout.titleSpacerWidth,
    '--title-spacer-h': spellLayout.titleSpacerHeight,
    '--char-push-h': spellLayout.charPushHeight,
    '--char-spacer-w': spellLayout.charSpacerWidth,
    '--char-spacer-h': spellLayout.charSpacerHeight,
    '--spell-font-size': spellLayout.spellFontSize,
    '--spell-line-height': spellLayout.spellLineHeight,
  } as CSSProperties

  return (
    <article className="tea-box-wrapper">
      <div
        className={`tea-box${showSpell ? ' is-spell' : ''}`}
        style={cardStyle}
        onMouseEnter={() => {
          setIsHovered(true)
          // The cursor trail keeps the colour of the last character it touched
          document.documentElement.style.setProperty('--trail-color', tea.accent)
        }}
        onMouseLeave={() => setIsHovered(false)}
      >
        <InkFrame layer="paper" />
        <InkFrame layer="line" />

        {/* Real HTML incantation layer: rapidly writes itself around title & character */}
        <div className="tea-spell-layer">
          <div ref={flowRef} className="spell-text-flow" dir="rtl">
            <span className="spell-spacer-title" aria-hidden="true" />
            <span className="spell-spacer-char-push" aria-hidden="true" />
            <span className="spell-spacer-char" aria-hidden="true" />
            {spell.slice(0, visibleChars)}
          </div>
        </div>

        {/* Name banner: full width on the front -> shrinks to top-right as the spell writes */}
        <div className="tea-box-banner">
          <h3 className="tea-box-title">{tea.name}</h3>
        </div>

        {/* Single animated character asset: centered large front -> pushed to bottom-left */}
        <div className="tea-box-character">
          <CharacterArt src={tea.image} color={tea.accent} label={`איור דמות ${tea.name}`} />
        </div>

        {/* Front-only 3 trait lines */}
        <ul className="tea-box-traits" aria-hidden={showSpell}>
          {tea.traits.map((trait) => (
            <li key={trait}>{noOrphan(trait)}</li>
          ))}
        </ul>
      </div>

      {/* Minimal caption bar under the box (keeps box pure, no bottom logo band) */}
      <div
        className="tea-box-meta"
        style={{ '--card-accent': tea.accent, '--card-id': tea.id } as CSSProperties}
        data-tea-id={tea.id}
      >
        <p className="tea-box-essence">{noOrphan(tea.essence)}</p>
        <ul className="tea-ingredients" aria-label={`רכיבים עיקריים בחליטת ${tea.name}`}>
          {tea.ingredients.map((ingredientId) => (
            <li key={ingredientId} className="tea-ingredient-item">
              <TeaIngredientIcon id={ingredientId} className="tea-ingredient-icon" />
              <span className="tea-ingredient-label">{INGREDIENT_ICONS[ingredientId].label}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
