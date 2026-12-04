import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider
} from "@tanstack/react-router"
import { screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { getLeaderboardSlice } from "@/features/scout/api/player-list.functions"
import { LeaderboardPage } from "@/features/scout/components/LeaderboardPage"
import { renderWithProviders } from "@/test/render"

vi.mock("@/features/scout/api/player-list.functions", () => ({
  getLeaderboardSlice: vi.fn()
}))

function renderLeaderboard() {
  const rootRoute = createRootRoute()
  const leaderboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/{-$lang}/leaderboard",
    component: LeaderboardPage
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([leaderboardRoute]),
    history: createMemoryHistory({ initialEntries: ["/leaderboard"] })
  })
  return renderWithProviders(<RouterProvider router={router} />)
}

describe("LeaderboardPage", () => {
  beforeEach(() => {
    vi.mocked(getLeaderboardSlice).mockResolvedValue({
      slice: { players: [], matched: 0, total: 0 },
      facets: {
        total: 0,
        rarityCounts: { icon: 0, gold: 0, silver: 0, bronze: 0 },
        positions: [],
        hasStars: false,
        hasVerified: false,
        countries: [],
        unknownCountry: 0,
        countryTotal: 0,
        languages: [],
        languageTotal: 0
      },
      dailyBest: { world: [], tr: [] }
    })
  })

  it("renders a Hall of Fame link button in the top header row", async () => {
    renderLeaderboard()

    const link = await screen.findByRole("link", { name: /hall of fame/i })
    expect(link).toHaveAttribute("href", "/hall-of-fame")
  }, 15_000)
})
