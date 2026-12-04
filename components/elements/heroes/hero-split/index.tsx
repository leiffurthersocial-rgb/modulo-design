"use client"

/**
 * Split hero — headline, body and two actions beside a generated SVG visual.
 * Container-query layout (stacks when narrow), staggered entrance with motion
 * that is skipped entirely under prefers-reduced-motion.
 */
import { motion, useReducedMotion } from "motion/react"

export function HeroSplit({ align = "left" }: { align?: "left" | "center" | "reverse" }) {
  const reduce = useReducedMotion()
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
        }

  const centered = align === "center"

  return (
    <section className="@container w-full" aria-labelledby="hero-split-title">
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 px-[clamp(1.25rem,4cqw,3rem)] py-[clamp(3rem,8cqw,6rem)] ${
          centered ? "justify-items-center text-center" : "@3xl:grid-cols-2"
        }`}
      >
        <div className={align === "reverse" ? "@3xl:order-2" : ""}>
          <motion.p {...rise(0)} className="s-eyebrow">
            New · Spring collection
          </motion.p>
          <motion.h1
            {...rise(1)}
            id="hero-split-title"
            className="s-display mt-4 text-[clamp(2.5rem,7cqw,4.75rem)]"
          >
            Make room for <span className="text-s-accent">quiet</span> things.
          </motion.h1>
          <motion.p
            {...rise(2)}
            className={`mt-5 max-w-md text-[clamp(1rem,1.8cqw,1.2rem)] text-s-muted ${centered ? "mx-auto" : ""}`}
          >
            Furniture built from three woods and no shortcuts. Delivered flat, assembled in minutes,
            kept for decades.
          </motion.p>
          <motion.div
            {...rise(3)}
            className={`mt-8 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}
          >
            <a href="#" className="s-btn s-btn-primary">
              Shop the collection
            </a>
            <a href="#" className="s-btn s-btn-secondary">
              Visit a showroom
            </a>
          </motion.div>
        </div>
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                transition: { delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-s-lg bg-s-surface-2 s-line ${centered ? "max-w-2xl" : ""}`}
        >
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 size-full"
            role="img"
            aria-label="Illustration of a chair and a lamp"
          >
            <rect x="0" y="220" width="400" height="80" style={{ fill: "var(--s-bg-alt)" }} />
            <circle cx="300" cy="90" r="60" style={{ fill: "var(--s-accent)", opacity: 0.18 }} />
            <path d="M290 40 L310 40 L320 70 L280 70 Z" style={{ fill: "var(--s-accent)" }} />
            <rect x="298" y="70" width="4" height="150" style={{ fill: "var(--s-fg)" }} />
            <rect x="280" y="216" width="40" height="6" rx="3" style={{ fill: "var(--s-fg)" }} />
            <rect
              x="90"
              y="150"
              width="120"
              height="16"
              rx="6"
              style={{ fill: "var(--s-accent-2)" }}
            />
            <rect
              x="96"
              y="90"
              width="16"
              height="72"
              rx="6"
              style={{ fill: "var(--s-accent-2)" }}
            />
            <rect x="100" y="166" width="6" height="56" style={{ fill: "var(--s-fg)" }} />
            <rect x="194" y="166" width="6" height="56" style={{ fill: "var(--s-fg)" }} />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}

export default function Demo({ variant = "left" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center font-s-body text-s-fg">
      <HeroSplit key={variant} align={variant as "left" | "center" | "reverse"} />
    </div>
  )
}
