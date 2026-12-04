import { getStyle } from "@/lib/registry/styles"
import { cn } from "@/lib/cn"

/**
 * A live, token-driven miniature of the Lumen sample site. Real DOM (not an
 * image) so it is always in sync with the style's tokens, but decorative:
 * hidden from assistive tech and not interactive.
 *
 * Every size is in `em` off a root font-size set in container units, so the
 * miniature scales to any card width without JavaScript.
 */
export function StyleMini({ slug, className }: { slug: string; className?: string }) {
  const style = getStyle(slug)
  const left = style ? style.rules.hero !== "centered" : false
  return (
    <div className={cn("@container overflow-hidden", className)} aria-hidden="true" inert>
      <div
        data-style={slug}
        className="s-mini flex h-full flex-col text-[2.2cqw] transition-[background-color,color] duration-500"
      >
        <div className="flex items-center gap-[1.2em] border-b border-s-border/40 px-[2.4em] py-[1.1em] text-[0.8em]">
          <span className="flex items-center gap-[0.4em] font-s-display font-bold">
            <span className="inline-block size-[1em] rounded-full bg-s-accent" />
            Lumen
          </span>
          <span className="ml-auto hidden gap-[1.4em] opacity-70 @[280px]:flex">
            <span>Product</span>
            <span>Pricing</span>
            <span>Journal</span>
          </span>
          <span className="s-mini-btn s-btn s-btn-primary ml-[1em] @[280px]:ml-0">Get Lumen</span>
        </div>
        <div
          className={cn(
            "flex flex-1 flex-col justify-center px-[2.4em] py-[1.6em]",
            left ? "items-start text-left" : "items-center text-center",
          )}
        >
          <p className="s-eyebrow !text-[0.7em]">Introducing Lumen 2</p>
          <p className="s-display mt-[0.35em] text-[3.1em]">Light, made simple.</p>
          <p className="s-muted mt-[0.5em] max-w-[28em] text-[0.95em] leading-snug">
            Adaptive lighting that follows the sun, so your home always feels right.
          </p>
          <div className="mt-[1.1em] flex gap-[0.6em]">
            <span className="s-mini-btn s-btn s-btn-primary">Buy now</span>
            <span className="s-mini-btn s-btn s-btn-secondary">Learn more</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[0.9em] px-[2.4em] pb-[2em]">
          {["Adaptive", "Silent", "Scenes"].map((t) => (
            <div key={t} className="s-surface p-[0.9em]">
              <span className="block size-[1.4em] rounded-full bg-s-accent-2/80" />
              <span className="mt-[0.6em] block text-[0.8em] font-semibold">{t}</span>
              <span className="mt-[0.4em] block h-[0.35em] w-4/5 rounded-full bg-current opacity-15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
