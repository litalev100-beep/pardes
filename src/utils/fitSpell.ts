/**
 * Picks the largest font size at which the whole incantation still fits its box,
 * so every spell fills the card from top to bottom whatever its length.
 * Measures a hidden copy, so the typing animation on the real element is not disturbed.
 */
export function fitSpell(flow: HTMLElement, text: string) {
  const probe = flow.cloneNode(true) as HTMLElement
  probe.style.visibility = 'hidden'
  probe.style.position = 'absolute'
  // Exact (unrounded) size: half a pixel is enough to wrap the text differently
  const { width, height } = getComputedStyle(flow)
  probe.style.width = width
  probe.style.height = height
  probe.style.overflow = 'visible'
  // Keep the three float spacers, replace whatever has been typed so far with the full text
  while (probe.childNodes.length > 3) probe.lastChild?.remove()
  const textNode = document.createTextNode(text)
  probe.appendChild(textNode)
  flow.parentElement?.appendChild(probe)

  const range = document.createRange()
  range.selectNodeContents(textNode)
  const fits = (size: number) => {
    probe.style.fontSize = `${size}px`
    return range.getBoundingClientRect().bottom <= probe.getBoundingClientRect().bottom + 0.5
  }

  let low = 4
  let high = 40
  for (let i = 0; i < 14; i += 1) {
    const middle = (low + high) / 2
    if (fits(middle)) low = middle
    else high = middle
  }

  probe.remove()
  flow.style.fontSize = `${low}px`
}
