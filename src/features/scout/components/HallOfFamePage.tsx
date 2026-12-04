import { Link } from "@tanstack/react-router"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { getLangParam } from "@/helpers/localized-url"

import { buttonVariants } from "@/components/ui/button"
import { PageHeader } from "@/features/scout/components/PageHeader"
import { SampleCardWithActions } from "@/features/scout/components/SpecialCardSample"
import { CARD_OCCASIONS } from "@/features/scout/constants/card-occasion.constants"
import { CREATOR_CARDS, CREATOR_LOGINS } from "@/features/scout/constants/creator-cards.constants"
import { creatorHonorWish, toFallbackCreatorPlayer } from "@/features/scout/helpers/creator-card"
import { usePlayersByLogin } from "@/features/scout/hooks/use-players-by-login"
import { CreatorIcon } from "@/features/scout/icons/CreatorIcon"
import type { ListPlayer } from "@/features/scout/types/player.types"
import * as m from "@/paraglide/messages.js"

// Matches SpecialCardsPage's 3-column rhythm (three 304px cards and 32px column gaps fill max-w-5xl).
const GRID_CLASS = "grid justify-items-center gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3"

/**
 * Dedicated Hall of Fame showcase for custom signature cards honoring notable developers.
 * Live Gitscout profiles are preferred when available, falling back cleanly otherwise.
 */
export function HallOfFamePage() {
  const lang = getLangParam()
  const { data: livePlayers } = usePlayersByLogin(CREATOR_LOGINS)

  const byLogin = new Map<string, ListPlayer>(
    (livePlayers ?? []).map((player) => [player.login.toLowerCase(), player])
  )

  return (
    <div className="relative isolate flex w-full flex-1 flex-col overflow-x-clip">
      <div aria-hidden className="hall-page-bg" />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 pt-6 pb-20 outline-none sm:px-6"
      >
        <div className="flex flex-col gap-4">
          <Link
            to="/{-$lang}/leaderboard"
            params={{ lang }}
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "-ms-2 w-fit ps-2"
            })}
          >
            <ArrowLeft aria-hidden />
            {m.back_to_leaderboard()}
          </Link>

          <PageHeader title={m.hall_of_fame_title()} className="max-w-3xl">
            <p className="font-mono text-pretty text-muted-foreground">{m.hall_of_fame_lead()}</p>
            <p className="text-sm text-balance text-muted-foreground">{m.hall_of_fame_sublead()}</p>
          </PageHeader>
        </div>

        <section aria-label={m.hall_of_fame_title()} className="pt-2 pb-6">
          <ul className={GRID_CLASS}>
            {CREATOR_CARDS.map((creator) => {
              const player =
                byLogin.get(creator.login.toLowerCase()) ?? toFallbackCreatorPlayer(creator)
              const cardTitle = CARD_OCCASIONS[creator.id].card()
              return (
                <li
                  key={creator.id}
                  className="flex w-full max-w-80 flex-col items-center gap-6 xl:max-w-76"
                >
                  <SampleCardWithActions player={player} occasion={creator.id} title={cardTitle} />
                  <div className="flex w-full flex-col gap-2">
                    <h2 className="flex items-center gap-2 text-lg font-semibold">
                      <CreatorIcon creator={creator.id} size={16} className="shrink-0" />
                      {creator.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{creatorHonorWish(creator.id)}</p>
                    <Link
                      to="/{-$lang}/u/$username"
                      params={{ lang, username: creator.login }}
                      className="inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-ring"
                    >
                      {m.hall_of_fame_open_card()}
                      <ArrowRight aria-hidden className="size-3.5" />
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </main>
    </div>
  )
}
