"use client"

/**
 * Gradient text — background-clip text using the style's accents. The
 * "animated" variant slowly drifts the gradient (background-position only) and
 * stops under reduced motion. Colour is decorative: the text keeps contrast
 * via a solid fallback where background-clip is unsupported.
 */
export function GradientText({
  children,
  animated = false,
  tone = "accent",
}: {
  children: string
  animated?: boolean
  tone?: "accent" | "sunset"
}) {
  // accent-2 is mixed toward the text colour so the gradient keeps contrast in
  // every style (some styles use a pale secondary accent).
  const mid = "[--gt-2:color-mix(in_oklab,var(--s-accent-2)_55%,var(--s-fg))]"
  const stops =
    tone === "sunset"
      ? `${mid} from-[var(--gt-2)] via-s-accent to-[var(--gt-2)]`
      : `${mid} from-s-accent via-[var(--gt-2)] to-s-accent`
  return (
    <span
      className={`bg-gradient-to-r ${stops} bg-[length:200%_auto] bg-clip-text text-s-accent [-webkit-text-fill-color:transparent] supports-[not(background-clip:text)]:[-webkit-text-fill-color:currentColor] ${
        animated ? "motion-safe:animate-[gradient-drift_6s_ease-in-out_infinite_alternate]" : ""
      }`}
    >
      {children}
      <style>{`@keyframes gradient-drift { to { background-position: 100% 0 } }`}</style>
    </span>
  )
}

export default function Demo({ variant = "static" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <h2 className="s-display max-w-3xl text-center text-[clamp(2.5rem,8vw,5.5rem)]">
        Design that{" "}
        <GradientText
          animated={variant === "animated"}
          tone={variant === "sunset" ? "sunset" : "accent"}
        >
          feels alive
        </GradientText>
        .
      </h2>
    </div>
  )
}
