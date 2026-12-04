import type { ReactNode } from "react"

/** Numbered section opener used across Modulo: "01 — Styles". */
export function PageIntro({
  index,
  label,
  title,
  children,
  aside,
}: {
  index: string
  label: string
  title: ReactNode
  children?: ReactNode
  aside?: ReactNode
}) {
  return (
    <header className="m-container grid gap-6 pt-12 pb-10 md:grid-cols-12 md:pt-20 md:pb-14">
      <div className="md:col-span-8">
        <p className="m-meta">
          {index} — {label}
        </p>
        <h1 className="mt-4 text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-2xl text-lg text-pretty text-ink-2">{children}</div>
        )}
      </div>
      {aside && <div className="flex items-end md:col-span-4 md:justify-end">{aside}</div>}
    </header>
  )
}
