import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Skeleton } from "@/components/ui/skeleton"

describe("Skeleton", () => {
  it("disables the pulse animation when the reader prefers reduced motion", () => {
    const { container } = render(<Skeleton className="h-4 w-24" />)
    const skeleton = container.querySelector('[data-slot="skeleton"]')

    expect(skeleton).toHaveClass("animate-pulse", "motion-reduce:animate-none", "h-4", "w-24")
  })
})
