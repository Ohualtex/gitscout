import type { ReactNode } from "react"

import { render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { sampleListPlayers } from "@/features/scout/api/sample-store"
import { SignInPanel } from "@/features/scout/components/SignInPanel"

const sample = sampleListPlayers()[0] ?? null

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, ...props }: { children: ReactNode }) => <a {...props}>{children}</a>
}))

vi.mock("@/hooks/use-viewer", () => ({
  useViewer: () => ({ data: null }),
  useStartGithubLogin: () => ({
    mutate: vi.fn(),
    isPending: false,
    isSuccess: false,
    isError: false
  })
}))

vi.mock("@/features/scout/hooks/use-special-cards-sample", () => ({
  useSpecialCardsSample: () => ({ data: sample })
}))

vi.mock("@/features/scout/hooks/use-verified-proof", () => ({
  useVerifiedProof: () => ({ data: { count: 0, faces: [] } })
}))

function setMatchMedia(value: unknown) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value
  })
}

describe("SignInPanel", () => {
  afterEach(() => {
    setMatchMedia(undefined)
    vi.restoreAllMocks()
  })

  it("renders safely without matchMedia and stops cycling cards under reduced motion", () => {
    setMatchMedia(undefined)
    expect(() =>
      render(<SignInPanel placement="login" title="Sign in" lead="Lead text" />)
    ).not.toThrow()

    const setIntervalSpy = vi.spyOn(window, "setInterval")
    setMatchMedia(
      vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)"
      }))
    )

    render(<SignInPanel placement="login" title="Sign in" lead="Lead text" />)
    expect(setIntervalSpy).not.toHaveBeenCalled()
  })
})
