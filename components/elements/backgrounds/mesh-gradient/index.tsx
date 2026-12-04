"use client"

/**
 * Mesh gradient — layered radial gradients in the style's accents, slowly
 * drifting with transform-only animation on blurred blobs. Text sits on a
 * scrim so contrast holds; with reduced motion the mesh is static.
 */
import type { ReactNode } from "react"

export function MeshGradient({
  children,
  intensity = "soft",
}: {
  children?: ReactNode
  intensity?: "soft" | "vivid"
}) {
  const o = intensity === "vivid" ? "opacity-90" : "opacity-55"
  return (
    <div className="relative isolate overflow-hidden rounded-s-lg bg-s-bg s-line">
      <div aria-hidden="true" className={`absolute inset-0 -z-10 ${o}`}>
        <span className="mesh-blob absolute -top-1/4 -left-1/4 size-[70%] rounded-full bg-s-accent blur-[60px]" />
        <span className="mesh-blob absolute -right-1/4 -bottom-1/3 size-[75%] rounded-full bg-s-accent-2 blur-[70px] [animation-delay:-6s]" />
        <span className="mesh-blob absolute top-1/4 left-1/3 size-[45%] rounded-full bg-s-surface-2 blur-[50px] [animation-delay:-12s]" />
      </div>
      {children}
      <style>{`
        .mesh-blob { animation: mesh-drift 18s ease-in-out infinite alternate; will-change: transform; }
        @keyframes mesh-drift { 33% { transform: translate(8%, 6%) scale(1.08) } 66% { transform: translate(-6%, 4%) scale(.95) } to { transform: translate(4%, -6%) scale(1.04) } }
        @media (prefers-reduced-motion: reduce) { .mesh-blob { animation: none } }
      `}</style>
    </div>
  )
}

export default function Demo({ variant = "soft" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div className="w-full max-w-3xl">
        <MeshGradient intensity={variant as "soft" | "vivid"}>
          <div className="grid min-h-80 place-items-center p-10 text-center">
            <div className="rounded-s-lg bg-s-bg/70 px-6 py-5 backdrop-blur-md">
              <p className="s-eyebrow">Background</p>
              <h2 className="s-display mt-2 text-[clamp(2rem,5vw,3.25rem)]">Colour, in motion.</h2>
            </div>
          </div>
        </MeshGradient>
      </div>
    </div>
  )
}
