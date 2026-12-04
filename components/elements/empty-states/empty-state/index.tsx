"use client"

/**
 * Empty state — an illustration, a plain-language explanation and one clear
 * next action. Three situations: first run, no search results, and a 404.
 * The illustration is generated SVG in the style's colours and floats gently
 * (static with reduced motion).
 */
import { useState } from "react"

function Illustration({ kind }: { kind: "first" | "search" | "404" }) {
  return (
    <svg
      viewBox="0 0 200 140"
      className="mx-auto w-48 motion-safe:animate-[float_5s_ease-in-out_infinite]"
      aria-hidden="true"
    >
      <ellipse cx="100" cy="128" rx="60" ry="6" style={{ fill: "var(--s-surface-2)" }} />
      {kind === "first" && (
        <>
          <rect
            x="50"
            y="30"
            width="100"
            height="80"
            rx="10"
            style={{ fill: "var(--s-surface)", stroke: "var(--s-border)" }}
            strokeWidth="2"
          />
          <rect x="62" y="46" width="50" height="8" rx="4" style={{ fill: "var(--s-surface-2)" }} />
          <rect x="62" y="62" width="76" height="6" rx="3" style={{ fill: "var(--s-surface-2)" }} />
          <circle cx="146" cy="34" r="16" style={{ fill: "var(--s-accent)" }} />
          <path
            d="M146 27v14M139 34h14"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ stroke: "var(--s-accent-fg)" }}
          />
        </>
      )}
      {kind === "search" && (
        <>
          <circle
            cx="90"
            cy="64"
            r="34"
            fill="none"
            strokeWidth="8"
            style={{ stroke: "var(--s-accent)" }}
          />
          <path
            d="M115 90l26 26"
            strokeWidth="10"
            strokeLinecap="round"
            style={{ stroke: "var(--s-fg)" }}
          />
          <path
            d="M78 58q12-10 24 0"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ stroke: "var(--s-fg-muted)" }}
          />
        </>
      )}
      {kind === "404" && (
        <text
          x="100"
          y="92"
          textAnchor="middle"
          fontSize="64"
          fontWeight="800"
          style={{ fill: "var(--s-accent)", fontFamily: "var(--s-font-display)" }}
        >
          404
        </text>
      )}
    </svg>
  )
}

export function EmptyState({ kind = "first" }: { kind?: "first" | "search" | "404" }) {
  const [q, setQ] = useState("blue velvet sofa")
  const copy = {
    first: {
      title: "No projects yet",
      body: "Projects keep your files, notes and people in one place. Start with a blank one or pick a template.",
      action: "Create a project",
      secondary: "Browse templates",
    },
    search: {
      title: `Nothing matches “${q}”`,
      body: "Check the spelling, try fewer words, or search across all collections.",
      action: "Search everywhere",
      secondary: "Clear search",
    },
    "404": {
      title: "This page wandered off",
      body: "The link may be old or mistyped. Everything else is right where you left it.",
      action: "Go home",
      secondary: "Contact support",
    },
  }[kind]

  return (
    <section
      className="mx-auto grid max-w-md justify-items-center text-center"
      aria-labelledby="empty-title"
    >
      <Illustration kind={kind} />
      <h2 id="empty-title" className="s-display mt-6 text-2xl">
        {copy.title}
      </h2>
      <p className="mt-2 text-s-muted">{copy.body}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href="#" onClick={(e) => e.preventDefault()} className="s-btn s-btn-primary">
          {copy.action}
        </a>
        <button
          type="button"
          onClick={() => kind === "search" && setQ("")}
          className="s-btn s-btn-ghost"
        >
          {copy.secondary}
        </button>
      </div>
      <style>{`@keyframes float { 50% { transform: translateY(-6px) } }`}</style>
    </section>
  )
}

export default function Demo({ variant = "first" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <EmptyState kind={variant as "first" | "search" | "404"} />
    </div>
  )
}
