"use client"

/**
 * Progress bar — determinate (role="progressbar" with value) and indeterminate
 * modes, plus a stepped variant. Fill animates with transform: scaleX so it
 * never triggers layout; indeterminate becomes a calm pulse with reduced motion.
 */
import { useEffect, useState } from "react"

export function ProgressBar({
  value,
  label,
  striped = false,
}: {
  value: number | null
  label: string
  striped?: boolean
}) {
  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold">{label}</span>
        {value != null && (
          <span className="font-s-mono text-s-muted tabular-nums">{Math.round(value)}%</span>
        )}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value ?? undefined}
        className="relative h-2.5 overflow-hidden rounded-full !border-s-border/60 bg-s-surface-2 s-line"
      >
        {value == null ? (
          <span className="absolute inset-y-0 w-1/3 animate-[indet_1.2s_var(--s-ease)_infinite] rounded-full bg-s-accent motion-reduce:w-full motion-reduce:animate-[indet-calm_1.6s_ease-in-out_infinite]" />
        ) : (
          <span
            style={{ transform: `scaleX(${value / 100})` }}
            className={`absolute inset-0 origin-left rounded-full bg-s-accent transition-transform duration-500 ease-s ${
              striped
                ? "bg-[linear-gradient(45deg,rgb(255_255_255/.25)_25%,transparent_25%,transparent_50%,rgb(255_255_255/.25)_50%,rgb(255_255_255/.25)_75%,transparent_75%)] bg-[length:1rem_1rem] motion-safe:animate-[stripes_1s_linear_infinite]"
                : ""
            }`}
          />
        )}
      </div>
      <style>{`
        @keyframes indet { from { transform: translateX(-100%) } to { transform: translateX(300%) } }
        @keyframes indet-calm { 50% { opacity: .4 } }
        @keyframes stripes { to { background-position: 1rem 0 } }
      `}</style>
    </div>
  )
}

export function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex w-full items-center gap-2" aria-label="Checkout progress">
      {steps.map((s, i) => (
        <li
          key={s}
          aria-current={i === current ? "step" : undefined}
          className="flex flex-1 flex-col gap-2"
        >
          <span
            className={`h-1.5 rounded-full transition-colors duration-s ${i <= current ? "bg-s-accent" : "bg-s-surface-2"}`}
          />
          <span className={`text-xs ${i === current ? "font-semibold text-s-fg" : "text-s-muted"}`}>
            {s}
            {i < current && <span className="sr-only"> (done)</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}

export default function Demo({ variant = "determinate" }: { variant?: string }) {
  const [v, setV] = useState(12)
  const [step, setStep] = useState(1)
  useEffect(() => {
    if (variant !== "determinate") return
    const id = setInterval(
      () => setV((x) => (x >= 100 ? 0 : Math.min(100, x + 7 + Math.random() * 10))),
      700,
    )
    return () => clearInterval(id)
  }, [variant])
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <div className="grid w-full max-w-md gap-6">
        {variant === "determinate" && (
          <>
            <ProgressBar value={v} label="Uploading 4 photos" />
            <ProgressBar value={68} label="Storage used" striped />
          </>
        )}
        {variant === "indeterminate" && <ProgressBar value={null} label="Preparing your export" />}
        {variant === "steps" && (
          <>
            <Steps steps={["Cart", "Shipping", "Payment", "Review"]} current={step} />
            <div className="flex justify-between">
              <button
                type="button"
                className="s-btn s-btn-secondary"
                disabled={step === 0}
                onClick={() => setStep((s) => s - 1)}
              >
                Back
              </button>
              <button
                type="button"
                className="s-btn s-btn-primary"
                disabled={step === 3}
                onClick={() => setStep((s) => s + 1)}
              >
                Continue
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
