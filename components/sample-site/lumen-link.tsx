"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ReactNode } from "react"

/** Link between Lumen pages that keeps the current style (read from <html>). */
export function LumenLink({
  page,
  className,
  children,
}: {
  page: "home" | "product"
  className?: string
  children: ReactNode
}) {
  const router = useRouter()
  const href = `/preview/site/${page}`
  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        router.push(`${href}?style=${document.documentElement.dataset.style ?? ""}`)
      }}
    >
      {children}
    </Link>
  )
}
