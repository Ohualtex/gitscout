import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { sampleListPlayers } from "@/features/scout/api/sample-store"
import { HomeSpecialCards } from "@/features/scout/components/HomeSpecialCards"
import { BIRTHDAY_OVR } from "@/features/scout/helpers/birthday"
import { renderWithProviders } from "@/test/render"

function renderSpecialCards(player = sampleListPlayers()[0] ?? null) {
  return renderWithProviders(<HomeSpecialCards player={player} />, {
    route: { path: "/{-$lang}" },
    initialPath: "/"
  })
}

describe("HomeSpecialCards", () => {
  it("renders nothing when no sample player is available", () => {
    const { container } = renderSpecialCards(null)
    expect(container.querySelector("section")).toBeNull()
  })

  it("renders the four celebration cards with birthday age override and special cards link", async () => {
    const first = sampleListPlayers().at(0)
    if (!first) throw new Error("Expected a sample player")
    const sample = { ...first, ovr: 86, ovrExact: 86, rarity: "gold" as const }
    renderSpecialCards(sample)

    expect(await screen.findByRole("heading", { name: "Special cards" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "All special cards" })).toHaveAttribute(
      "href",
      "/special-cards"
    )

    expect(screen.getByRole("heading", { name: "New Year card" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Birthday card" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Programmers' Day card" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "GitHub Star card" })).toBeInTheDocument()

    const cards = screen.getAllByRole("figure")
    expect(cards).toHaveLength(4)
    expect(cards[0]).toHaveAttribute("data-occasion", "new-year")
    expect(cards[1]).toHaveAttribute("data-occasion", "birthday")
    expect(cards[1]).toHaveAttribute("data-rarity", "icon")
    expect(cards[1]).toHaveTextContent(String(BIRTHDAY_OVR))
    expect(cards[2]).toHaveAttribute("data-occasion", "programmers-day")
    expect(cards[3]).toHaveAttribute("data-occasion", "github-star")
  })
})
