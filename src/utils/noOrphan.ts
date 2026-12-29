/** Ties the last two words with a non-breaking space, so a text never ends on a line with one word */
export function noOrphan(text: string) {
  return text.replace(/\s+(\S+)\s*$/, '\u00a0$1')
}
