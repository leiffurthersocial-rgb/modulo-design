"use client"

/**
 * One-time code input — a single real <input> (autocomplete="one-time-code", so
 * iOS/iPadOS can fill it from Messages) drawn as separate boxes. Paste, delete,
 * arrow keys and screen readers all behave like a normal text field.
 */
import { useId, useRef, useState } from "react"

export function OtpInput({
  length = 6,
  onComplete,
  group = false,
}: {
  length?: number
  onComplete?: (code: string) => void
  group?: boolean
}) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState("")
  const [focused, setFocused] = useState(false)
  const [caret, setCaret] = useState(0)

  const sync = () => setCaret(Math.min(ref.current?.selectionStart ?? value.length, length - 1))

  return (
    <div className="relative w-fit">
      <input
        ref={ref}
        id={id}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="\d*"
        maxLength={length}
        value={value}
        aria-label={`${length}-digit verification code`}
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, "").slice(0, length)
          setValue(v)
          setCaret(Math.min(v.length, length - 1))
          if (v.length === length) onComplete?.(v)
        }}
        onSelect={sync}
        onKeyUp={sync}
        onFocus={() => {
          setFocused(true)
          sync()
        }}
        onBlur={() => setFocused(false)}
        className="absolute inset-0 z-10 w-full cursor-text bg-transparent [font-size:16px] text-transparent caret-transparent opacity-0 outline-none"
      />
      <div className="flex items-center gap-2" aria-hidden="true">
        {Array.from({ length }, (_, i) => {
          const active = focused && (i === caret || (value.length === length && i === length - 1))
          return (
            <span key={i} className="contents">
              {group && i === length / 2 && <span className="w-2 text-s-muted">–</span>}
              <span
                className={`grid h-14 w-11 place-items-center rounded-s bg-s-surface font-s-mono text-2xl font-semibold tabular-nums transition-[box-shadow,transform] duration-s s-line ${
                  active ? "-translate-y-0.5 shadow-[0_0_0_2px_var(--s-ring)]" : ""
                }`}
              >
                {value[i] ??
                  (active ? (
                    <span className="h-6 w-0.5 animate-pulse bg-s-fg motion-reduce:animate-none" />
                  ) : (
                    ""
                  ))}
              </span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function Demo({ variant = "six" }: { variant?: string }) {
  const [done, setDone] = useState<string | null>(null)
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div className="grid justify-items-center gap-4 text-center">
        <div>
          <h3 className="font-s-display text-xl font-semibold">Check your messages</h3>
          <p className="mt-1 text-sm text-s-muted">We sent a code to •••• 0192</p>
        </div>
        <OtpInput
          key={variant}
          length={variant === "four" ? 4 : 6}
          group={variant === "grouped"}
          onComplete={setDone}
        />
        <p className="min-h-5 text-sm text-s-muted" aria-live="polite">
          {done ? `Code ${done} entered.` : "Tip: paste works too."}
        </p>
      </div>
    </div>
  )
}
