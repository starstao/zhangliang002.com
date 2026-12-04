import type { Metadata } from "next";
import { profile } from "@/data/site";
import type { Locale } from "@/lib/locale";

export const siteCopy = {
  "zh-CN": {
    name: "张亮002",
    heroName: "张亮",
    role: "游戏制作人",
    introduction: "我是张亮002，我热爱制作游戏！",
    description: "张亮002的游戏作品。观看《无限循环：后室》的新内容预告，了解六款游戏。",
    home: "首页",
    games: "游戏作品",
    navigation: "主导航",
    platforms: "个人平台",
    profileLink: (platform: string) => "张亮002的" + platform + "主页",
    onStore: (platform: string, title: string) => "在 " + platform + " 查看《" + title + "》",
    language: "网站语言",
    featured: "在研作品",
    viewOnSteam: "在 Steam 查看",
    privacy: "隐私政策",
    backToTop: "回到顶部",
    trailer: {
      controls: "预告片播放控制",
      play: "播放预告片",
      pause: "暂停预告片",
      volume: "音量",
      mute: "静音",
      unmute: "开启声音",
      deviceVolume: "请使用设备的音量控制。",
      unavailable: "预告片暂无法播放",
    },
  },
  en: {
    name: "Zhang Liang 002",
    heroName: "Zhang Liang ",
    role: "Game Producer",
    introduction: "I am Zhang Liang 002, in order to love making games!",
    description: "Explore six games by Zhang Liang 002 and watch the new content trailer for Infinite Loop:Backrooms.",
    home: "Home",
    games: "Games",
    navigation: "Main navigation",
    platforms: "Creator profiles",
    profileLink: (platform: string) => "Zhang Liang 002 on " + platform,
    onStore: (platform: string, title: string) => "View " + title + " on " + platform,
    language: "Site language",
    featured: "In development",
    viewOnSteam: "View on Steam",
    privacy: "Privacy Policy",
    backToTop: "Back to top",
    trailer: {
      controls: "Trailer controls",
      play: "Play trailer",
      pause: "Pause trailer",
      volume: "Volume",
      mute: "Mute",
      unmute: "Unmute",
      deviceVolume: "Use your device’s volume controls.",
      unavailable: "The trailer is unavailable.",
    },
  },
};

export function siteMetadata(locale: Locale): Metadata {
  const { name, role, description } = siteCopy[locale];
  return {
    title: name + " · " + role,
    description,
    icons: { icon: profile.avatar },
  };
}
