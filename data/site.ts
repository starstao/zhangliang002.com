import type { LocalizedText } from "@/lib/locale";

export type Platform = "steam" | "epicgames" | "bilibili" | "youtube";

export type PlatformDestination = {
  platform: Platform;
  label: string;
  href: string;
};

type Game = {
  title: LocalizedText;
  description: LocalizedText;
  cover: { src: string; width: number; height: number };
  stores: readonly PlatformDestination[];
};

export const profile = {
  avatar: "/images/zhangliang002-avatar.webp",
  privacyPolicy: "https://zhangliang002.wordpress.com/privacy-policy/",
  platforms: [
    { platform: "steam", label: "Steam", href: "https://store.steampowered.com/dev/zhangliang002" },
    { platform: "bilibili", label: "B 站", href: "https://space.bilibili.com/22867601" },
    { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@zhangliang002" },
  ] satisfies readonly PlatformDestination[],
};

function steamStore(appId: number): PlatformDestination {
  return { platform: "steam", label: "Steam", href: "https://store.steampowered.com/app/" + appId + "/" };
}

function cover(src: string, width = 616, height = 353): Game["cover"] {
  return { src: "/images/games/" + src + ".webp", width, height };
}

export const featuredGame = {
  title: { "zh-CN": "无限循环：后室", en: "Infinite Loop:Backrooms" },
  description: {
    "zh-CN": "一款结合探索、解谜和微恐怖的俯视角 Roguelike 射击游戏。自定义武器，穿过上千个房间，逃出后室。",
    en: "Explore thousands of rooms, solve puzzles and customize your weapons as you try to escape the Backrooms in this lightly horror-themed top-down roguelike shooter.",
  },
  cover: cover("backrooms", 920, 430),
  stores: [steamStore(3690690)],
  trailer: {
    title: { "zh-CN": "无限循环：后室 · 新内容预告", en: "Infinite Loop:Backrooms · New Content Trailer" },
    src: "/videos/infinite-loop-backrooms-trailer.mp4?v=47ad4721",
    poster: "/images/games/backrooms-poster.webp",
  },
};

export const games: readonly Game[] = [
  featuredGame,
  {
    title: { "zh-CN": "星际意志", en: "Space Will" },
    description: {
      "zh-CN": "从 60 种基础核心、数百种基站装备和数千种芯片中组装战舰，在科幻太空中用双摇杆射击，挑战生存。",
      en: "Assemble a battleship from 60 cores, hundreds of pieces of equipment and thousands of chips, then fight to survive in space with twin-stick controls.",
    },
    cover: cover("space-will"),
    stores: [steamStore(3070380)],
  },
  {
    title: { "zh-CN": "梦境魔法意志", en: "Dream magic will" },
    description: {
      "zh-CN": "探索大地图，收集卡牌、英雄与魔法。在高难度的塔防关卡中布置防线，抵挡敌人的进攻。",
      en: "Explore a large map to collect cards, heroes and spells, then plan your defenses against enemy waves in a challenging tower-defense campaign.",
    },
    cover: cover("dream-magic"),
    stores: [
      steamStore(1995760),
      {
        platform: "epicgames",
        label: "Epic Games",
        href: "https://store.epicgames.com/p/dream-magic-will-358429",
      },
    ],
  },
  {
    title: { "zh-CN": "梦境战斗意志", en: "Dream Fight Will" },
    description: {
      "zh-CN": "操控怪物战斗。可以挑战单人冒险和 Roguelike 模式，也能参加双人决斗、五人组队冒险、5v5 阵营战和 20 人混战。",
      en: "Fight as a monster in solo adventures and roguelike runs, two-player duels, five-player co-op, 5v5 team battles or a 20-player free-for-all.",
    },
    cover: cover("dream-fight"),
    stores: [steamStore(2139890)],
  },
  {
    title: { "zh-CN": "梦境传说意志", en: "Dream Ploy Will" },
    description: {
      "zh-CN": "一款 1v1 回合制策略战棋游戏。自由搭配卡组，指挥英雄、召唤怪物，用法术与好友或其他玩家对战。",
      en: "Build a deck for 1v1 turn-based tactics. Lead your heroes, summon monsters and cast spells against friends or other players.",
    },
    cover: cover("dream-ploy"),
    stores: [steamStore(2338950)],
  },
  {
    title: { "zh-CN": "幸存者意志", en: "Survivors Will" },
    description: {
      "zh-CN": "一款休闲 Roguelike 游戏。通过一次次选择让角色变强，冲出怪物的重重包围。",
      en: "Grow stronger with every choice and fight your way through the surrounding monsters in a casual survival roguelike.",
    },
    cover: cover("survivors"),
    stores: [steamStore(2436190)],
  },
];
