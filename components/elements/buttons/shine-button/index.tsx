"use client"

/**
 * Shine button — a light sweep crosses the button on hover, focus and press.
 * Pure CSS (a transformed pseudo-element), so it is cheap and works on touch;
 * with reduced motion the sweep is replaced by a static highlight.
 */
import type { ComponentProps } from "react"

export function ShineButton({
  tone = "accent",
  className = "",
  children,
  ...props
}: ComponentProps<"button"> & { tone?: "accent" | "dark" | "outline" }) {
  const toneClass =
    tone === "accent" ? "s-btn-primary" : tone === "dark" ? "bg-s-fg text-s-bg" : "s-btn-secondary"
  return (
    <button
      type="button"
      {...props}
      className={`s-btn ${toneClass} relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-white/45 before:to-transparent before:transition-transform before:duration-700 before:ease-out hover:before:translate-x-[450%] focus-visible:before:translate-x-[450%] active:before:translate-x-[450%] motion-reduce:before:hidden motion-reduce:hover:brightness-110 ${className}`}
    >
      {children}
    </button>
  )
}

export default function Demo({ variant = "accent" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <ShineButton tone={variant as "accent" | "dark" | "outline"}>Start free trial</ShineButton>
        <ShineButton
          tone={variant as "accent" | "dark" | "outline"}
          className="!min-h-14 !px-8 !text-lg"
        >
          Join the waitlist →
        </ShineButton>
      </div>
    </div>
  )
}
