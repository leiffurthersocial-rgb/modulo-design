import { StyleDetailChrome } from "@/components/viewer/style-detail-chrome"

/**
 * Holds the style viewer above `[slug]` so its iframe survives navigation
 * between styles — switching is a token swap, not a page load.
 */
export default function StylesLayout({ children }: LayoutProps<"/styles">) {
  return (
    <>
      <StyleDetailChrome />
      {children}
    </>
  )
}
