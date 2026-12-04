import Link from "next/link"
import { LogoMark } from "@/components/shell/logo"

export default function NotFound() {
  return (
    <main className="m-container grid min-h-dvh place-items-center py-20">
      <div className="text-center">
        <div className="inline-flex text-ink">
          <LogoMark size={40} />
        </div>
        <p className="m-meta mt-8">404 — Missing module</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">This unit isn’t in the grid.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-2">
          The page you’re after doesn’t exist, or it moved. Try search with ⌘K from any page.
        </p>
        <div className="mt-8 flex justify-center gap-2">
          <Link href="/" className="m-btn m-btn-primary">
            Back home
          </Link>
          <Link href="/styles" className="m-btn">
            Browse styles
          </Link>
        </div>
      </div>
    </main>
  )
}
