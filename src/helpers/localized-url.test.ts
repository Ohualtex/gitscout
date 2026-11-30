import { beforeEach, describe, expect, it, vi } from "vitest"

import { siteConfig } from "@/config/site.config"

import { getLangParam, hreflangLinks, localizedUrl } from "@/helpers/localized-url"

import { getLocale } from "@/paraglide/runtime.js"
import type * as ParaglideRuntime from "@/paraglide/runtime.js"

vi.mock("@/paraglide/runtime.js", async (importOriginal) => {
  const actual = await importOriginal<typeof ParaglideRuntime>()
  return {
    ...actual,
    getLocale: vi.fn(() => actual.baseLocale)
  }
})

describe("localized-url", () => {
  beforeEach(() => {
    vi.mocked(getLocale).mockReturnValue("en")
  })

  it("returns undefined for the base locale and the locale code otherwise", () => {
    vi.mocked(getLocale).mockReturnValue("en")
    expect(getLangParam()).toBeUndefined()

    vi.mocked(getLocale).mockReturnValue("tr")
    expect(getLangParam()).toBe("tr")
  })

  it("builds absolute URLs per locale", () => {
    expect(localizedUrl("/leaderboard", "en")).toBe(`${siteConfig.url}/leaderboard`)
    expect(localizedUrl("/leaderboard", "tr")).toBe(`${siteConfig.url}/tr/leaderboard`)
  })

  it("builds canonical and alternate hreflang links for the active locale", () => {
    vi.mocked(getLocale).mockReturnValue("tr")

    expect(hreflangLinks("/vs")).toEqual([
      { rel: "canonical", href: `${siteConfig.url}/tr/vs` },
      { rel: "alternate", hrefLang: "en", href: `${siteConfig.url}/vs` },
      { rel: "alternate", hrefLang: "tr", href: `${siteConfig.url}/tr/vs` },
      { rel: "alternate", hrefLang: "x-default", href: `${siteConfig.url}/vs` }
    ])
  })
})
