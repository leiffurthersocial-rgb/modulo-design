"use client"

/**
 * Floating-label input — the label sits inside the field and floats up on
 * focus or when filled, using only CSS (:placeholder-shown), so it never
 * covers typed text. Includes hint, error and character-count states.
 */
import { useId, useState, type ComponentProps } from "react"

export function FloatingInput({
  label,
  hint,
  error,
  appearance = "outlined",
  maxLength,
  ...props
}: Omit<ComponentProps<"input">, "placeholder"> & {
  label: string
  hint?: string
  error?: string
  appearance?: "outlined" | "filled" | "underline"
}) {
  const id = useId()
  const [count, setCount] = useState(String(props.defaultValue ?? "").length)
  const shell =
    appearance === "filled"
      ? "rounded-t-s-sm border-b-2 border-s-border bg-s-surface-2"
      : appearance === "underline"
        ? "border-b-2 border-s-border bg-transparent"
        : "rounded-s-btn border-[length:max(1px,var(--s-border-width))] border-s-border bg-s-surface"

  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={id}
          placeholder=" "
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-msg`}
          {...props}
          onChange={(e) => {
            setCount(e.target.value.length)
            props.onChange?.(e)
          }}
          className={`peer block h-14 w-full px-3 pt-5 pb-1 text-base text-s-fg transition-colors duration-s outline-none focus:border-s-accent aria-[invalid]:border-s-accent ${shell}`}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-1/2 left-3 origin-left -translate-y-1/2 text-s-muted transition-transform duration-s ease-s peer-focus:-translate-y-[1.15rem] peer-focus:scale-75 peer-focus:text-s-fg peer-[:not(:placeholder-shown)]:-translate-y-[1.15rem] peer-[:not(:placeholder-shown)]:scale-75"
        >
          {label}
        </label>
      </div>
      <div id={`${id}-msg`} className="mt-1.5 flex justify-between gap-3 px-1 text-xs">
        <span className={error ? "font-medium text-s-fg" : "text-s-muted"} aria-live="polite">
          {error && (
            <span aria-hidden="true" className="mr-1 text-s-accent">
              ●
            </span>
          )}
          {error ?? hint}
        </span>
        {maxLength && (
          <span className="text-s-muted tabular-nums">
            {count}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
}

export default function Demo({ variant = "outlined" }: { variant?: string }) {
  const [email, setEmail] = useState("ada@")
  const appearance = variant as "outlined" | "filled" | "underline"
  const invalid = email.length > 0 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <form className="grid w-full max-w-sm gap-4" onSubmit={(e) => e.preventDefault()}>
        <FloatingInput
          appearance={appearance}
          label="Full name"
          autoComplete="name"
          hint="As it appears on your ID."
        />
        <FloatingInput
          appearance={appearance}
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={invalid ? "Add the part after the @." : undefined}
          hint="We never share it."
        />
        <FloatingInput
          appearance={appearance}
          label="Short bio"
          maxLength={60}
          defaultValue="Lighting designer in Porto"
        />
      </form>
    </div>
  )
}
