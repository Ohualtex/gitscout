import type { Position, StatKey, TitleRef } from "@/features/scout/types/player.types"

/**
 * First-batch creators honored on `/hall-of-fame` and across their profile/showcase cards.
 * Keys are lowercase CSS-safe identifiers mapped case-insensitively from GitHub logins.
 */
export const CREATOR_IDS = [
  "josevalim",
  "torvalds",
  "yyx990803",
  "rich-harris",
  "gvanrossum",
  "robpike"
] as const

export type CreatorId = (typeof CREATOR_IDS)[number]

/** Single color palette shared by CSS card themes and Satori OG/badge images. */
type CreatorTheme = {
  frame: readonly [string, string]
  face: readonly [string, string]
  frameGradient: string
  ink: string
  muted: string
  accent: string
  line: string
}

export type CreatorCardSpec = {
  id: CreatorId
  /** Exact GitHub login (preserves upstream casing for profile URLs). */
  login: string
  name: string
  /** Numeric GitHub account id used to build reliable avatar URLs when fallback data is needed. */
  githubId: number
  /** Short proper-noun project badge on the top-right chip; never translated. */
  chip: string
  /** Proper-noun work title embedded inside localized creator honor lines; never translated. */
  work: string
  role: "creator" | "cocreator"
  /** Fallback sample metadata used only when a creator is not yet cached in the live database. */
  position: Position
  ovr: number
  title: TitleRef
  stats: Record<StatKey, number>
  theme: CreatorTheme
}

const DARK_FACE_INK = "#f8f6fc"
const DARK_FACE_MUTED = "rgba(248, 246, 252, 0.72)"

export const CREATOR_CARD_BY_ID = {
  josevalim: {
    id: "josevalim",
    login: "josevalim",
    name: "José Valim",
    githubId: 9582,
    chip: "Elixir",
    work: "Elixir",
    role: "creator",
    position: "Backend",
    ovr: 94,
    title: { stat: "exp", rarity: "icon", variant: 0 },
    stats: { act: 92, imp: 96, com: 91, rep: 97, con: 89, exp: 98 },
    theme: {
      frame: ["#e9d5ff", "#6e2e9e"],
      face: ["#24103c", "#070312"],
      frameGradient:
        "linear-gradient(135deg, #f3e4ff, #a855f7 28%, #f6dc8c 52%, #6e2e9e 76%, #e9d5ff)",
      ink: DARK_FACE_INK,
      muted: DARK_FACE_MUTED,
      accent: "#e0b8ff",
      line: "#c084fc"
    }
  },
  torvalds: {
    id: "torvalds",
    login: "torvalds",
    name: "Linus Torvalds",
    githubId: 1024025,
    chip: "Linux & Git",
    work: "Linux & Git",
    role: "creator",
    position: "Systems",
    ovr: 97,
    title: { stat: "exp", rarity: "icon", variant: 1 },
    stats: { act: 99, imp: 99, com: 90, rep: 99, con: 98, exp: 99 },
    theme: {
      frame: ["#fed7aa", "#dc2626"],
      face: ["#1a1b22", "#050608"],
      frameGradient:
        "linear-gradient(135deg, #fde68a, #f05032 28%, #f8fafc 50%, #ea580c 74%, #fed7aa)",
      ink: DARK_FACE_INK,
      muted: DARK_FACE_MUTED,
      accent: "#ff7a59",
      line: "#f05032"
    }
  },
  yyx990803: {
    id: "yyx990803",
    login: "yyx990803",
    name: "Evan You",
    githubId: 499550,
    chip: "Vue & Vite",
    work: "Vue & Vite",
    role: "creator",
    position: "Frontend",
    ovr: 95,
    title: { stat: "rep", rarity: "icon", variant: 0 },
    stats: { act: 93, imp: 97, com: 95, rep: 98, con: 91, exp: 96 },
    theme: {
      frame: ["#a7f3d0", "#0f766e"],
      face: ["#0c2620", "#040d0c"],
      frameGradient:
        "linear-gradient(135deg, #d1fae5, #41b883 28%, #fde047 52%, #35495e 78%, #a7f3d0)",
      ink: DARK_FACE_INK,
      muted: DARK_FACE_MUTED,
      accent: "#4ade80",
      line: "#41b883"
    }
  },
  "rich-harris": {
    id: "rich-harris",
    login: "Rich-Harris",
    name: "Rich Harris",
    githubId: 1162160,
    chip: "Svelte",
    work: "Svelte & Rollup",
    role: "creator",
    position: "Frontend",
    ovr: 93,
    title: { stat: "imp", rarity: "icon", variant: 0 },
    stats: { act: 90, imp: 95, com: 91, rep: 96, con: 88, exp: 95 },
    theme: {
      frame: ["#fed7aa", "#c2410c"],
      face: ["#2b130b", "#0a0403"],
      frameGradient:
        "linear-gradient(135deg, #ffedd5, #ff3e00 30%, #fbbf24 54%, #9a3412 78%, #fed7aa)",
      ink: DARK_FACE_INK,
      muted: DARK_FACE_MUTED,
      accent: "#ff7744",
      line: "#ff3e00"
    }
  },
  gvanrossum: {
    id: "gvanrossum",
    login: "gvanrossum",
    name: "Guido van Rossum",
    githubId: 2894642,
    chip: "Python",
    work: "Python",
    role: "creator",
    position: "Systems",
    ovr: 94,
    title: { stat: "exp", rarity: "icon", variant: 0 },
    stats: { act: 88, imp: 98, com: 90, rep: 99, con: 87, exp: 99 },
    theme: {
      frame: ["#fef08a", "#1d4ed8"],
      face: ["#11223d", "#050a14"],
      frameGradient:
        "linear-gradient(135deg, #bae6fd, #387eb8 26%, #ffd343 52%, #1e40af 78%, #fef08a)",
      ink: DARK_FACE_INK,
      muted: DARK_FACE_MUTED,
      accent: "#ffd343",
      line: "#60a5fa"
    }
  },
  robpike: {
    id: "robpike",
    login: "robpike",
    name: "Rob Pike",
    githubId: 4324516,
    chip: "Go",
    work: "Go & UTF-8",
    role: "cocreator",
    position: "Systems",
    ovr: 94,
    title: { stat: "exp", rarity: "icon", variant: 1 },
    stats: { act: 88, imp: 98, com: 91, rep: 99, con: 87, exp: 99 },
    theme: {
      frame: ["#a5f3fc", "#0e7490"],
      face: ["#0b2430", "#030a0f"],
      frameGradient:
        "linear-gradient(135deg, #cffafe, #00add8 28%, #f0f9ff 52%, #155e75 78%, #a5f3fc)",
      ink: DARK_FACE_INK,
      muted: DARK_FACE_MUTED,
      accent: "#22d3ee",
      line: "#06b6d4"
    }
  }
} as const satisfies Record<CreatorId, CreatorCardSpec>

export const CREATOR_CARDS: readonly CreatorCardSpec[] = CREATOR_IDS.map(
  (id) => CREATOR_CARD_BY_ID[id]
)

export const CREATOR_LOGINS: readonly string[] = CREATOR_CARDS.map((card) => card.login)
