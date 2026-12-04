"use client"

/**
 * Skeleton — placeholder shapes with a shimmer (a translated gradient, GPU
 * only) that become static with reduced motion. The region is aria-busy and the
 * placeholders are hidden from assistive tech. Toggle to see the loaded state.
 */
import { useState, type ReactNode } from "react"

export function Bone({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative block overflow-hidden rounded-s-sm bg-s-surface-2 after:absolute after:inset-0 after:-translate-x-full after:animate-[shimmer_1.4s_infinite] after:bg-gradient-to-r after:from-transparent after:via-s-surface/70 after:to-transparent motion-reduce:after:hidden ${className}`}
    />
  )
}

export function Skeleton({
  loading,
  children,
  fallback,
  label,
}: {
  loading: boolean
  children: ReactNode
  fallback: ReactNode
  label: string
}) {
  return (
    <div aria-busy={loading} aria-label={loading ? `Loading ${label}` : undefined}>
      {loading ? fallback : children}
      <style>{`@keyframes shimmer { to { transform: translateX(100%) } }`}</style>
    </div>
  )
}

export default function Demo({ variant = "card" }: { variant?: string }) {
  const [loading, setLoading] = useState(true)
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-8 font-s-body text-s-fg">
      <div className="grid w-full max-w-sm gap-4">
        <div className="rounded-s-lg bg-s-surface p-5 s-line">
          {variant === "card" ? (
            <Skeleton
              label="article"
              loading={loading}
              fallback={
                <>
                  <Bone className="aspect-video w-full !rounded-s" />
                  <Bone className="mt-4 h-5 w-3/4" />
                  <Bone className="mt-2 h-4 w-full" />
                  <Bone className="mt-2 h-4 w-5/6" />
                </>
              }
            >
              <div className="aspect-video w-full rounded-s bg-[linear-gradient(135deg,var(--s-accent),var(--s-accent-2))]" />
              <h3 className="mt-4 font-s-display text-lg font-semibold">
                Notes from a slow spring
              </h3>
              <p className="mt-1 text-sm text-s-muted">
                Twelve weeks, one garden, and the patience it took to watch it.
              </p>
            </Skeleton>
          ) : (
            <Skeleton
              label="comments"
              loading={loading}
              fallback={[0, 1, 2].map((i) => (
                <div key={i} className="flex gap-3 py-2">
                  <Bone className="size-10 shrink-0 !rounded-full" />
                  <div className="flex-1">
                    <Bone className="h-4 w-1/3" />
                    <Bone className="mt-2 h-3.5 w-full" />
                  </div>
                </div>
              ))}
            >
              {["Ada", "Ben", "Chloé"].map((n) => (
                <div key={n} className="flex gap-3 py-2">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-s-accent font-semibold text-s-accent-fg">
                    {n[0]}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{n}</p>
                    <p className="text-sm text-s-muted">Lovely write-up, thank you.</p>
                  </div>
                </div>
              ))}
            </Skeleton>
          )}
        </div>
        <button
          type="button"
          onClick={() => setLoading((l) => !l)}
          className="s-btn s-btn-secondary justify-self-center"
        >
          {loading ? "Show loaded" : "Show loading"}
        </button>
      </div>
    </div>
  )
}
