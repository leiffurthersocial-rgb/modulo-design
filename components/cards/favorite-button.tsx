"use client"

import { Icon } from "@/components/ui/icons"
import { useFavorites, type FavoriteKey } from "@/lib/favorites"
import { cn } from "@/lib/cn"

export function FavoriteButton({
  id,
  label,
  className,
}: {
  id: FavoriteKey
  label: string
  className?: string
}) {
  const { has, toggle } = useFavorites()
  const on = has(id)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
      aria-pressed={on}
      aria-label={on ? `Remove ${label} from collection` : `Save ${label} to collection`}
      title={on ? "Saved" : "Save"}
      className={cn("m-icon-btn", on && "text-accent", className)}
    >
      <Icon name="heart" size={17} filled={on} />
    </button>
  )
}
