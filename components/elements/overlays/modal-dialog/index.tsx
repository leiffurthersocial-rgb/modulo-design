"use client"

/**
 * Modal dialog — built on native <dialog> + showModal(), so focus trapping,
 * Esc, inert background and the top layer come from the browser. Adds an
 * enter/exit animation (skipped with reduced motion) and backdrop tap to close.
 */
import { useRef, type ReactNode } from "react"

export function ModalDialog({
  trigger,
  title,
  children,
  actions,
  size = "md",
}: {
  trigger: string
  title: string
  children: ReactNode
  /** Buttons here close the dialog (they sit in a form with method="dialog"). */
  actions?: ReactNode
  size?: "sm" | "md" | "lg"
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const close = () => ref.current?.close()
  // Native dialogs focus their first control; `data-autofocus` picks a safer one
  // (e.g. Cancel on a destructive confirm).
  const open = () => {
    ref.current?.showModal()
    ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus()
  }

  return (
    <>
      <button type="button" onClick={open} className="s-btn s-btn-primary">
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-labelledby="modal-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className={`modal m-auto w-[calc(100%-2rem)] rounded-s-lg bg-s-surface p-0 text-s-fg shadow-s-lg s-line backdrop:bg-black/45 backdrop:backdrop-blur-[2px] ${
          size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-2xl" : "max-w-md"
        }`}
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="modal-title" className="font-s-display text-xl font-semibold">
              {title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-m-2 grid size-11 shrink-0 place-items-center rounded-s-btn text-s-muted s-focus hover:bg-s-surface-2 hover:text-s-fg"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="mt-3 text-s-muted">{children}</div>
        </div>
        {actions && (
          <form
            method="dialog"
            className="flex flex-wrap justify-end gap-2 border-t border-s-border bg-s-bg-alt px-6 py-4"
          >
            {actions}
          </form>
        )}
      </dialog>
      <style>{`
        .modal[open] { animation: modal-in 220ms var(--s-ease); }
        .modal[open]::backdrop { animation: modal-fade 220ms ease; }
        @keyframes modal-in { from { opacity: 0; transform: translateY(12px) scale(.97) } }
        @keyframes modal-fade { from { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .modal[open], .modal[open]::backdrop { animation: none } }
      `}</style>
    </>
  )
}

export default function Demo({ variant = "confirm" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      {variant === "confirm" && (
        <ModalDialog
          trigger="Delete project"
          title="Delete “Spring launch”?"
          size="sm"
          actions={
            <>
              <button value="cancel" className="s-btn s-btn-secondary" data-autofocus>
                Cancel
              </button>
              <button value="delete" className="s-btn s-btn-primary">
                Delete
              </button>
            </>
          }
        >
          This removes 24 files and 3 shared links. You can restore it from the bin for 30 days.
        </ModalDialog>
      )}
      {variant === "form" && (
        <ModalDialog
          trigger="Invite teammate"
          title="Invite a teammate"
          actions={
            <>
              <button value="cancel" className="s-btn s-btn-ghost">
                Cancel
              </button>
              <button value="send" className="s-btn s-btn-primary">
                Send invite
              </button>
            </>
          }
        >
          <label className="block text-sm font-semibold text-s-fg" htmlFor="invite-email">
            Email address
          </label>
          <input
            id="invite-email"
            type="email"
            placeholder="name@example.com"
            className="mt-2 min-h-11 w-full rounded-s-btn bg-s-surface px-3 text-base text-s-fg s-focus s-line"
          />
        </ModalDialog>
      )}
      {variant === "info" && (
        <ModalDialog trigger="What’s new" title="What’s new in 4.2" size="lg">
          <ul className="grid list-disc gap-2 pl-5">
            <li>Offline mode now syncs attachments, not just text.</li>
            <li>Search understands dates: try “last Tuesday”.</li>
            <li>Shared spaces can have guests with view-only access.</li>
          </ul>
        </ModalDialog>
      )}
    </div>
  )
}
