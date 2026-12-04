import { screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { getRisers } from "@/features/scout/api/home-top.functions"
import { RisersPage } from "@/features/scout/components/RisersPage"
import type { ListPlayer, WeeklyRisers } from "@/features/scout/types/player.types"
import { renderWithProviders } from "@/test/render"

vi.mock("@/features/scout/api/home-top.functions", () => ({
  getRisers: vi.fn()
}))

const mockGetRisers = vi.mocked(getRisers)

const makePlayer = (login: string, name: string, ovr: number): ListPlayer =>
  ({
    login,
    name,
    avatarUrl: `https://avatars.githubusercontent.com/${login}`,
    ovr,
    ovrExact: ovr,
    rarity: "gold",
    position: "Backend",
    club: ""
  }) as ListPlayer

function renderRisers() {
  return renderWithProviders(<RisersPage />, {
    route: { path: "/{-$lang}/risers" },
    initialPath: "/risers"
  })
}

describe("RisersPage", () => {
  beforeEach(() => {
    mockGetRisers.mockReset()
  })

  it("renders the empty state when no ratings rose this week", async () => {
    const empty: WeeklyRisers = {
      entries: [],
      total: 0,
      takenAt: null,
      previousAt: null,
      nextAt: "2026-12-07T00:00:00Z"
    }
    mockGetRisers.mockResolvedValue(empty)

    renderRisers()

    expect(await screen.findByRole("heading", { name: "Risers" })).toBeInTheDocument()
    expect(
      screen.getByText("No card's rating rose this week. Check back on Monday.")
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Updated every Monday\. Next update: Monday, December 7\./)
    ).toBeInTheDocument()
  })

  it("groups risers by weekly gain and renders the period schedule", async () => {
    const data: WeeklyRisers = {
      entries: [
        { player: makePlayer("ada", "Ada Dev", 91), before: 79, after: 91 },
        { player: makePlayer("linus", "Linus Dev", 89), before: 84, after: 89 },
        { player: makePlayer("grace", "Grace Dev", 85), before: 84, after: 85 }
      ],
      total: 3,
      previousAt: "2026-11-23T00:00:00Z",
      takenAt: "2026-11-30T00:00:00Z",
      nextAt: "2026-12-07T00:00:00Z"
    }
    mockGetRisers.mockResolvedValue(data)

    renderRisers()

    expect(await screen.findByRole("heading", { name: "+10 or more" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "+5 to +9" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "+1" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "+2 to +4" })).toBeNull()

    expect(
      screen.getByText(
        "November 23 to November 30 · Updated every Monday. Next update: Monday, December 7."
      )
    ).toBeInTheDocument()
    expect(screen.getByText("79 → 91")).toBeInTheDocument()
    expect(screen.getByText("84 → 89")).toBeInTheDocument()
    expect(screen.getByText("84 → 85")).toBeInTheDocument()
  })
})
