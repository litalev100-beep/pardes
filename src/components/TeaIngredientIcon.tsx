import { INGREDIENT_ICONS, type IngredientIconId } from '../data/ingredientIcons'

interface TeaIngredientIconProps {
  id: IngredientIconId
  className?: string
}

export function TeaIngredientIcon({ id, className }: TeaIngredientIconProps) {
  const icon = INGREDIENT_ICONS[id]
  if (icon.src) {
    return (
      <span
        className={`ingredient-mask ${className ?? ''}`}
        style={{ maskImage: `url("${icon.src}")` }}
        role="img"
        aria-label={icon.label}
      />
    )
  }
  return (
    <svg
      viewBox={icon.viewBox}
      className={className}
      fill="currentColor"
      fillRule="nonzero"
      role="img"
      aria-label={icon.label}
    >
      <path d={icon.d} />
    </svg>
  )
}
