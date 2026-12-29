// The box outline, drawn like the characters: a thick, uneven brush line with grainy edges.
const OUTLINE =
  'M22 9 C70 5 118 11 168 8 C212 6 250 5 278 9 C290 11 293 18 292 32 C289 92 295 150 292 208 C290 270 295 330 291 372 C290 387 282 392 268 391 C214 388 168 395 118 392 C82 390 52 394 28 391 C13 390 8 383 9 368 C12 310 6 252 9 190 C11 130 5 82 9 30 C10 15 17 10 34 8'

/** Shared roughness filter, rendered once per page */
export function InkFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="wave" />
        <feDisplacementMap in="SourceGraphic" in2="wave" scale="4" result="wobbly" />
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="9" result="grain" />
        <feDisplacementMap in="wobbly" in2="grain" scale="3" />
      </filter>
    </svg>
  )
}

/** `layer="paper"` paints the box background, `layer="line"` the outline that sits on top */
export function InkFrame({ layer }: { layer: 'paper' | 'line' }) {
  return (
    <svg
      className={`ink-frame ink-frame-${layer}`}
      viewBox="0 0 300 400"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={OUTLINE} filter="url(#ink)" />
    </svg>
  )
}
