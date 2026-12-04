"use client"

/**
 * Feature grid — icon, title, body; three layouts. Items reveal on scroll with
 * a CSS scroll-driven animation where supported (no JS, no layout shift) and are
 * simply visible elsewhere or with reduced motion.
 */
const features = [
  {
    title: "Offline first",
    body: "Everything works on a plane. Changes sync the moment you land.",
    d: "M3 12a9 9 0 0 1 15-6.7M21 12a9 9 0 0 1-15 6.7M3 3l18 18",
  },
  {
    title: "End-to-end encrypted",
    body: "Your notes are unreadable to us, by design and by law.",
    d: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  },
  {
    title: "Fast search",
    body: "Every word, every attachment, every version. Under 50 ms.",
    d: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 4 4",
  },
  {
    title: "Shared spaces",
    body: "Invite anyone; give them exactly the access they need.",
    d: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6M2 20a6 6 0 0 1 12 0m4-5a6 6 0 0 1 4 5",
  },
  {
    title: "Version history",
    body: "Scrub back through every change, forever, for free.",
    d: "M12 7v5l3 2M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5",
  },
  {
    title: "Open formats",
    body: "Plain text and Markdown underneath. Leave any time.",
    d: "M8 8l-4 4 4 4m8-8 4 4-4 4M14 4l-4 16",
  },
]

export function FeatureGrid({ layout = "cards" }: { layout?: "cards" | "plain" | "list" }) {
  return (
    <div className="@container w-full">
      <ul
        className={
          layout === "list"
            ? "mx-auto grid max-w-2xl divide-y divide-s-border border-y border-s-border"
            : `grid gap-[clamp(1rem,3cqw,2rem)] @lg:grid-cols-2 @3xl:grid-cols-3 ${layout === "plain" ? "gap-y-10" : ""}`
        }
      >
        {features.map((f) => (
          <li
            key={f.title}
            className={`feature-reveal ${
              layout === "cards"
                ? "rounded-s-lg bg-s-surface p-6 shadow-s-sm s-line"
                : layout === "list"
                  ? "flex gap-4 py-5"
                  : ""
            }`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-s bg-[color-mix(in_oklab,var(--s-accent)_14%,transparent)] text-s-accent">
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={f.d} />
              </svg>
            </span>
            <div>
              <h3 className={`font-semibold ${layout === "list" ? "" : "mt-4"} text-lg`}>
                {f.title}
              </h3>
              <p className="mt-1 text-[0.9375rem] text-s-muted">{f.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <style>{`
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .feature-reveal { animation: feature-in linear both; animation-timeline: view(); animation-range: entry 0% entry 60%; }
          }
        }
        @keyframes feature-in { from { opacity: 0; transform: translateY(var(--s-distance)) } }
      `}</style>
    </div>
  )
}

export default function Demo({ variant = "cards" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <div className="w-full max-w-5xl">
        <p className="s-eyebrow">Why teams switch</p>
        <h2 className="s-display mt-2 mb-8 max-w-xl text-[clamp(1.75rem,4vw,2.75rem)]">
          Built for the way you actually think.
        </h2>
        <FeatureGrid layout={variant as "cards" | "plain" | "list"} />
      </div>
    </div>
  )
}
