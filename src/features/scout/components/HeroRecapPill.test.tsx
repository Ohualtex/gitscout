import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RECAP_YEAR } from "@/constants/recap.constants"

import { HeroRecapPill } from "@/features/scout/components/HeroRecapPill"
import { renderWithProviders } from "@/test/render"

describe("HeroRecapPill", () => {
  it("links to the localized recap page with the current recap year and new badge", async () => {
    renderWithProviders(<HeroRecapPill />, {
      route: { path: "/{-$lang}" },
      initialPath: "/"
    })

    const link = await screen.findByRole("link", { name: new RegExp(`${RECAP_YEAR} recap`) })
    expect(link).toHaveAttribute("href", "/recap")
    expect(link).toHaveTextContent("New")
  })
})
