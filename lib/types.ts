export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: string;
  enabled: boolean;
}

export interface PageConfig {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: string;
  bgGradient: string;
  accentColor: string;
  font: "inter" | "serif" | "mono";
  links: LinkItem[];
  socialLinks: { platform: string; url: string }[];
}

export const GRADIENT_PRESETS = [
  { name: "Purple Pink", value: "from-purple-950 via-fuchsia-950 to-pink-950" },
  { name: "Blue Cyan", value: "from-blue-950 via-cyan-950 to-teal-950" },
  { name: "Emerald Teal", value: "from-emerald-950 via-teal-950 to-cyan-950" },
  { name: "Orange Rose", value: "from-orange-950 via-rose-950 to-red-950" },
  { name: "Slate Gray", value: "from-slate-900 via-gray-900 to-zinc-900" },
  { name: "Sunset", value: "from-red-950 via-orange-950 to-amber-950" },
];

export const SOCIAL_PLATFORMS = [
  "twitter",
  "instagram",
  "youtube",
  "twitch",
  "discord",
  "tiktok",
  "telegram",
  "whatsapp",
  "linkedin",
  "facebook",
  "snapchat",
  "spotify",
];

export const ICON_NAMES = [
  "link",
  "github",
  "twitter",
  "instagram",
  "youtube",
  "twitch",
  "discord",
  "tiktok",
  "email",
  "website",
  "spotify",
  "medium",
  "linkedin",
  "facebook",
  "snapchat",
  "telegram",
  "whatsapp",
  "pinterest",
  "reddit",
  "tumblr",
  "ycombinator",
  "producthunt",
  "dribbble",
  "behance",
  "figma",
  "gitlab",
  "stackoverflow",
  "hashnode",
  "devto",
  "codepen",
  "twitch",
  "mastodon",
];
