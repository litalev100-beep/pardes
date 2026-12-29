interface CharacterArtProps {
  src: string
  color: string
  label: string
}

// Paints the drawing in the tea's brand colour, using the image's transparency as a mask.
// The hidden <img> only gives the element the drawing's proportions.
export function CharacterArt({ src, color, label }: CharacterArtProps) {
  return (
    <span
      className="character-art"
      style={{ backgroundColor: color, maskImage: `url("${src}")` }}
      role="img"
      aria-label={label}
    >
      <img src={src} alt="" />
    </span>
  )
}
