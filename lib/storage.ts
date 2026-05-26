import { PageConfig, LinkItem } from "./types";

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

const STORAGE_KEY = "linkhub_pages";

export function loadPages(): PageConfig[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [getDefaultPage()];
    const pages: PageConfig[] = JSON.parse(raw);
    return pages.length === 0 ? [getDefaultPage()] : pages;
  } catch {
    return [getDefaultPage()];
  }
}

export function savePages(pages: PageConfig[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
}

export function getDefaultPage(): PageConfig {
  return {
    id: generateId(),
    username: "yourhandle",
    displayName: "Your Name",
    bio: "Creator & Developer building cool things on the internet ✨",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=linkhub",
    bgGradient: "from-purple-950 via-fuchsia-950 to-pink-950",
    accentColor: "from-fuchsia-500 to-pink-500",
    font: "inter",
    links: [
      {
        id: generateId(),
        title: "My Portfolio",
        url: "https://example.com",
        icon: "website",
        enabled: true,
      },
      {
        id: generateId(),
        title: "GitHub",
        url: "https://github.com",
        icon: "github",
        enabled: true,
      },
      {
        id: generateId(),
        title: "Twitter / X",
        url: "https://twitter.com",
        icon: "twitter",
        enabled: true,
      },
      {
        id: generateId(),
        title: "Instagram",
        url: "https://instagram.com",
        icon: "instagram",
        enabled: true,
      },
      {
        id: generateId(),
        title: "YouTube Channel",
        url: "https://youtube.com",
        icon: "youtube",
        enabled: true,
      },
    ],
    socialLinks: [
      { platform: "twitter", url: "" },
      { platform: "instagram", url: "" },
      { platform: "youtube", url: "" },
      { platform: "twitch", url: "" },
      { platform: "discord", url: "" },
      { platform: "tiktok", url: "" },
      { platform: "telegram", url: "" },
      { platform: "whatsapp", url: "" },
      { platform: "linkedin", url: "" },
      { platform: "facebook", url: "" },
      { platform: "snapchat", url: "" },
      { platform: "spotify", url: "" },
    ],
  };
}
