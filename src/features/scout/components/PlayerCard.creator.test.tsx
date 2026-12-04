import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider
} from "@tanstack/react-router"
import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MiniPlayerCard } from "@/features/scout/components/MiniPlayerCard"
import { OgPlayerCard } from "@/features/scout/components/OgPlayerCard"
import { OgPlayerCardMedium } from "@/features/scout/components/OgPlayerCardMedium"
import { PlayerCard } from "@/features/scout/components/PlayerCard"
import { PlayerCardMedium } from "@/features/scout/components/PlayerCardMedium"
import { CREATOR_CARD_BY_ID } from "@/features/scout/constants/creator-cards.constants"
import { toFallbackCreatorPlayer } from "@/features/scout/helpers/creator-card"
import type { ListPlayer } from "@/features/scout/types/player.types"
import { renderWithProviders } from "@/test/render"

const linus: ListPlayer = {
  ...toFallbackCreatorPlayer(CREATOR_CARD_BY_ID.torvalds),
  rarity: "gold"
}

describe("creator card overrides", () => {
  it("overrides default rarity card face on PlayerCard and PlayerCardMedium", () => {
    const { container } = renderWithProviders(
      <>
        <PlayerCard player={linus} />
        <PlayerCardMedium player={linus} />
      </>
    )

    const cards = container.querySelectorAll('figure[data-creator="torvalds"]')
    expect(cards).toHaveLength(2)
    expect(cards[0]).toHaveTextContent("Linux & Git")
    expect(cards[0]).toHaveTextContent("Creator of Linux & Git")
  })

  it("keeps explicit showcase occasions untouched when explicitly passed", () => {
    const { container } = renderWithProviders(<PlayerCard player={linus} occasion="birthday" />)

    const figure = container.querySelector('figure[data-occasion="birthday"]')
    expect(figure).toBeInTheDocument()
    expect(figure).not.toHaveAttribute("data-creator")
  })

  it("applies creator theme on MiniPlayerCard", async () => {
    const rootRoute = createRootRoute({ component: () => <MiniPlayerCard player={linus} /> })
    const router = createRouter({
      routeTree: rootRoute,
      history: createMemoryHistory({ initialEntries: ["/"] })
    })
    renderWithProviders(<RouterProvider router={router} />)

    const link = await screen.findByRole("link", { name: /Linus Torvalds/i })
    expect(link).toHaveAttribute("data-creator", "torvalds")
  }, 15_000)

  it("applies creator palette and chip on OG full and medium cards", () => {
    const { container } = renderWithProviders(
      <>
        <OgPlayerCard player={linus} avatar={null} />
        <OgPlayerCardMedium player={linus} avatar={null} />
      </>
    )

    expect(container).toHaveTextContent("LINUX & GIT")
    expect(container).toHaveTextContent("Creator of Linux & Git")
  })
})
