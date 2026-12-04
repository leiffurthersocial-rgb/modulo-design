"use client"

/**
 * Animated link — four underline treatments driven by background-size and
 * transform, so they never shift layout. Works on hover, keyboard focus and
 * stays visible (static underline) on touch and with reduced motion.
 */
import type { ComponentProps } from "react"

const effects = {
  grow: "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-s ease-s hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px] [@media(hover:none)]:bg-[length:100%_2px] motion-reduce:bg-[length:100%_2px]",
  swap: "bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_2px] bg-right-bottom bg-no-repeat transition-[background-size] duration-s ease-s hover:bg-[length:0%_2px] hover:bg-left-bottom focus-visible:bg-[length:0%_2px]",
  highlight:
    "bg-[linear-gradient(color-mix(in_oklab,var(--s-accent)_30%,transparent),color-mix(in_oklab,var(--s-accent)_30%,transparent))] bg-[length:100%_0.3em] bg-left-bottom bg-no-repeat transition-[background-size] duration-s ease-s hover:bg-[length:100%_100%] focus-visible:bg-[length:100%_100%]",
  arrow: "group inline-flex items-center gap-1.5 underline decoration-1 underline-offset-4",
} as const

export function AnimatedLink({
  effect = "grow",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { effect?: keyof typeof effects }) {
  return (
    <a {...props} className={`rounded-[2px] text-s-fg s-focus ${effects[effect]} ${className}`}>
      {children}
      {effect === "arrow" && (
        <span
          aria-hidden="true"
          className="inline-block text-s-accent transition-transform duration-s ease-s group-hover:translate-x-1 group-focus-visible:translate-x-1"
        >
          →
        </span>
      )}
    </a>
  )
}

export default function Demo({ variant = "grow" }: { variant?: string }) {
  const effect = variant as keyof typeof effects
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <p className="max-w-md text-xl leading-relaxed">
        Read the{" "}
        <AnimatedLink href="#" effect={effect} onClick={(e) => e.preventDefault()}>
          field notes
        </AnimatedLink>
        , browse the{" "}
        <AnimatedLink href="#" effect={effect} onClick={(e) => e.preventDefault()}>
          full archive
        </AnimatedLink>{" "}
        or{" "}
        <AnimatedLink href="#" effect={effect} onClick={(e) => e.preventDefault()}>
          write to us
        </AnimatedLink>
        .
      </p>
    </div>
  )
}
