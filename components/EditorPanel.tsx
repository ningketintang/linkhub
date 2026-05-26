"use client";

import { LinkItem } from "@/lib/types";
import { ICONS } from "@/lib/icons";
import IconPicker from "./IconPicker";
import { useState } from "react";

interface EditorPanelProps {
  displayName: string;
  setDisplayName: (v: string) => void;
  username: string;
  setUsername: (v: string) => void;
  bio: string;
  setBio: (v: string) => void;
  avatar: string;
  setAvatar: (v: string) => void;
  bgGradient: string;
  setBgGradient: (v: string) => void;
  accentColor: string;
  setAccentColor: (v: string) => void;
  font: string;
  setFont: (v: "inter" | "serif" | "mono") => void;
  links: LinkItem[];
  setLinks: (v: LinkItem[] | ((prev: LinkItem[]) => LinkItem[])) => void;
  socialLinks: { platform: string; url: string }[];
  setSocialLinks: (v: { platform: string; url: string }[] | ((prev: { platform: string; url: string }[]) => { platform: string; url: string }[])) => void;
}

export default function EditorPanel({
  displayName, setDisplayName,
  username, setUsername,
  bio, setBio,
  avatar, setAvatar,
  bgGradient, setBgGradient,
  accentColor, setAccentColor,
  font, setFont,
  links, setLinks,
  socialLinks, setSocialLinks,
}: EditorPanelProps) {
  const [iconPickerFor, setIconPickerFor] = useState<string | null>(null);

  const addLink = () => {
    setLinks((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(2, 11),
        title: "",
        url: "",
        icon: "link",
        enabled: true,
      },
    ]);
  };

  const updateLink = (id: string, field: keyof LinkItem, value: string | boolean) => {
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  };

  const deleteLink = (id: string) => {
    setLinks((prev) => prev.filter((l) => l.id !== id));
  };

  const moveLink = (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === links.length - 1)
    )
      return;
    const target = direction === "up" ? index - 1 : index + 1;
    const newLinks = [...links];
    [newLinks[index], newLinks[target]] = [newLinks[target], newLinks[index]];
    setLinks(newLinks);
  };

  const updateSocial = (platform: string, url: string) => {
    setSocialLinks((prev) =>
      prev.map((s) => (s.platform === platform ? { ...s, url } : s))
    );
  };

  const socialEnabled = (platform: string) =>
    socialLinks.find((s) => s.platform === platform)?.url?.trim() !== "";

  const toggleSocial = (platform: string) => {
    const current = socialLinks.find((s) => s.platform === platform);
    if (current?.url?.trim()) {
      updateSocial(platform, "");
    } else {
      updateSocial(platform, "https://");
    }
  };

  return (
    <div className="h-full overflow-y-auto pr-2 space-y-6 scrollbar-thin">
      {/* Profile Section */}
      <Section title="Profile">
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-white/50 mb-1">Avatar URL</label>
            <input
              type="text"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 transition-colors"
              placeholder="https://example.com/avatar.png"
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 transition-colors"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1">Username (@handle)</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 transition-colors"
              placeholder="yourhandle"
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50 transition-colors resize-none"
              placeholder="Creator & Developer..."
            />
          </div>
        </div>
      </Section>

      {/* Theme Section */}
      <Section title="Theme">
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-white/50 mb-2">Background Gradient</label>
            <div className="flex gap-2 flex-wrap">
              {["from-purple-950 via-fuchsia-950 to-pink-950",
                "from-blue-950 via-cyan-950 to-teal-950",
                "from-emerald-950 via-teal-950 to-cyan-950",
                "from-orange-950 via-rose-950 to-red-950",
                "from-slate-900 via-gray-900 to-zinc-900",
                "from-red-950 via-orange-950 to-amber-950",
              ].map((g) => {
                const isSelected = bgGradient === g;
                const colors = g.split(" ");
                const fromColor = colors.find((c) => c.startsWith("from-")) || "from-purple-950";
                const viaColor = colors.find((c) => c.startsWith("via-")) || "";
                const toColor = colors.find((c) => c.startsWith("to-")) || "to-pink-950";
                const bgStyle = `bg-gradient-to-br ${fromColor} ${viaColor} ${toColor}`;

                return (
                  <button
                    key={g}
                    onClick={() => setBgGradient(g)}
                    className={`w-9 h-9 rounded-full ${bgStyle} border-2 transition-all ${
                      isSelected ? "border-white ring-2 ring-white/30 scale-110" : "border-white/20 hover:border-white/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/50 mb-2">Accent Color</label>
            <div className="flex gap-2 flex-wrap">
              {[
                { name: "Fuchsia Pink", value: "from-fuchsia-500 to-pink-500" },
                { name: "Cyan Blue", value: "from-cyan-500 to-blue-500" },
                { name: "Emerald", value: "from-emerald-500 to-teal-500" },
                { name: "Orange", value: "from-orange-500 to-rose-500" },
                { name: "Violet", value: "from-violet-500 to-purple-500" },
                { name: "White", value: "from-white/20 to-white/10" },
              ].map((a) => (
                <button
                  key={a.value}
                  onClick={() => setAccentColor(a.value)}
                  className={`h-8 px-3 rounded-xl text-[10px] font-medium bg-gradient-to-r ${a.value} transition-all ${
                    accentColor === a.value
                      ? "ring-2 ring-white scale-105"
                      : "ring-1 ring-white/10 hover:ring-white/30"
                  }`}
                >
                  {a.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/50 mb-2">Font</label>
            <div className="flex gap-2">
              {[
                { name: "Inter", value: "inter", style: "font-sans" },
                { name: "Serif", value: "serif", style: "font-serif" },
                { name: "Mono", value: "mono", style: "font-mono" },
              ].map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFont(f.value as "inter" | "serif" | "mono")}
                  className={`flex-1 py-2 rounded-xl text-sm transition-all ${f.style} ${
                    font === f.value
                      ? "bg-white/15 ring-1 ring-white/30"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Links Section */}
      <Section title="Links">
        <div className="space-y-2">
          {links.map((link, index) => (
            <div
              key={link.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-2"
            >
              <div className="flex items-center gap-2">
                <button
                  className="drag-handle text-white/30 hover:text-white/60"
                  onClick={() => moveLink(index, "up")}
                  title="Move up"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>
                </button>
                <button
                  className="drag-handle text-white/30 hover:text-white/60"
                  onClick={() => moveLink(index, "down")}
                  title="Move down"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </button>
                <input
                  type="text"
                  value={link.title}
                  onChange={(e) => updateLink(link.id, "title", e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50"
                  placeholder="Link title"
                />
                {link.enabled ? (
                  <button onClick={() => updateLink(link.id, "enabled", false)} className="text-emerald-400 text-xs font-medium">ON</button>
                ) : (
                  <button onClick={() => updateLink(link.id, "enabled", true)} className="text-white/30 text-xs font-medium">OFF</button>
                )}
                <button
                  onClick={() => deleteLink(link.id)}
                  className="text-red-400/60 hover:text-red-400 text-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIconPickerFor(link.id)}
                  className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                  title="Choose icon"
                >
                  <span className="w-4 h-4 text-white/70" dangerouslySetInnerHTML={{ __html: ICONS[link.icon] || ICONS["link"] }} />
                </button>
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => updateLink(link.id, "url", e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-pink-500/50"
                  placeholder="https://..."
                />
              </div>
            </div>
          ))}
          {iconPickerFor && (
            <IconPicker
              selected={links.find((l) => l.id === iconPickerFor)?.icon || "link"}
              onSelect={(icon) => {
                updateLink(iconPickerFor, "icon", icon);
                setIconPickerFor(null);
              }}
              onClose={() => setIconPickerFor(null)}
            />
          )}
          <button
            onClick={addLink}
            className="w-full py-2.5 rounded-xl border border-dashed border-white/20 text-sm text-white/50 hover:text-white hover:border-white/40 transition-colors"
          >
            + Add Link
          </button>
        </div>
      </Section>

      {/* Social Section */}
      <Section title="Social Links">
        <div className="grid grid-cols-2 gap-2">
          {[
            "twitter", "instagram", "youtube", "twitch",
            "discord", "tiktok", "telegram", "whatsapp",
            "linkedin", "facebook", "snapchat", "spotify",
          ].map((platform) => {
            const enabled = socialEnabled(platform);
            const social = socialLinks.find((s) => s.platform === platform);
            return (
              <div key={platform} className="bg-white/5 border border-white/10 rounded-xl p-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] text-white/60 capitalize flex items-center gap-1">
                    <span className="w-3.5 h-3.5 inline-block" dangerouslySetInnerHTML={{ __html: ICONS[platform] || "" }} />
                    {platform}
                  </label>
                  <button
                    onClick={() => toggleSocial(platform)}
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                      enabled ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-white/30"
                    }`}
                  >
                    {enabled ? "ON" : "OFF"}
                  </button>
                </div>
                {enabled && (
                  <input
                    type="text"
                    value={social?.url || ""}
                    onChange={(e) => updateSocial(platform, e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white placeholder-white/20 focus:outline-none focus:border-pink-500/50"
                    placeholder="https://..."
                  />
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-4">
      <h2 className="text-sm font-semibold text-white/80 mb-3">{title}</h2>
      {children}
    </div>
  );
}
