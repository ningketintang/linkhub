"use client";

import { ICONS } from "@/lib/icons";

interface PhonePreviewProps {
  displayName: string;
  username: string;
  bio: string;
  avatar: string;
  bgGradient: string;
  accentColor: string;
  font: string;
  links: { id: string; title: string; url: string; icon: string; enabled: boolean }[];
  socialLinks: { platform: string; url: string }[];
}

export default function PhonePreview({
  displayName,
  username,
  bio,
  avatar,
  bgGradient,
  accentColor,
  font,
  links,
  socialLinks,
}: PhonePreviewProps) {
  const fontClass = font === "serif" ? "font-serif" : font === "mono" ? "font-mono" : "font-sans";

  const enabledLinks = links.filter((l) => l.enabled && l.title.trim());

  const enabledSocials = socialLinks.filter((s) => s.url?.trim() && s.url !== "https://");

  const openLink = (url: string) => {
    if (url && typeof window !== "undefined") {
      window.open(url.startsWith("http") ? url : `https://${url}`, "_blank");
    }
  };

  return (
    <div className="flex items-center justify-center h-full">
      {/* Phone frame */}
      <div className="relative w-[300px]">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-[120px] h-[28px] bg-gray-900 rounded-b-2xl flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-gray-800" />
          <div className="w-12 h-1.5 rounded-full bg-gray-800" />
        </div>

        {/* Phone body */}
        <div className="relative rounded-[3rem] border-4 border-gray-700 bg-gray-900 overflow-hidden shadow-2xl shadow-purple-900/30">
          {/* Status bar */}
          <div className="pt-10 px-6 pb-2 flex justify-between text-[10px] text-white/40">
            <span>9:41</span>
            <div className="flex gap-1 items-center">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="0.5" y="0.5" width="13" height="9" rx="1.5"/><path d="M1 3h12"/></svg>
            </div>
          </div>

          {/* Scrollable content */}
          <div className={`phone-scroll overflow-y-auto max-h-[580px] bg-gradient-to-br ${bgGradient} ${fontClass}`}>
            <div className="px-5 pt-4 pb-6 flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-white/30 mb-3 shadow-lg flex-shrink-0">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={displayName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName || "U")}&background=random&color=fff`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white">
                    {(displayName || "U")[0]}
                  </div>
                )}
              </div>

              {/* Display Name */}
              <h1 className="text-lg font-bold text-white mb-0.5">{displayName || "Your Name"}</h1>

              {/* Username */}
              {username && (
                <p className="text-xs text-white/50 mb-2">@{username}</p>
              )}

              {/* Bio */}
              {bio && (
                <p className="text-sm text-white/70 mb-5 leading-relaxed max-w-[250px]">{bio}</p>
              )}

              {/* Links */}
              <div className="w-full space-y-2.5 mb-5">
                {enabledLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => openLink(link.url)}
                    className={`w-full py-3 px-4 rounded-2xl bg-gradient-to-r ${accentColor} text-white font-medium text-sm flex items-center justify-center gap-3 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-black/20`}
                  >
                    <span className="w-5 h-5 flex-shrink-0" dangerouslySetInnerHTML={{ __html: ICONS[link.icon] || ICONS["link"] }} />
                    <span className="truncate">{link.title}</span>
                  </button>
                ))}
                {enabledLinks.length === 0 && (
                  <p className="text-white/30 text-xs py-4">Add some links to get started</p>
                )}
              </div>

              {/* Social Links */}
              {enabledSocials.length > 0 && (
                <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
                  {enabledSocials.map((social) => (
                    <button
                      key={social.platform}
                      onClick={() => openLink(social.url)}
                      className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
                      title={social.platform}
                    >
                      <span
                        className="w-4 h-4 text-white/70"
                        dangerouslySetInnerHTML={{ __html: ICONS[social.platform] || "" }}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Watermark */}
              <p className="text-[10px] text-white/15 mt-2">LinkHub</p>
            </div>
          </div>

          {/* Home indicator */}
          <div className="pb-2 flex justify-center">
            <div className="w-28 h-1 rounded-full bg-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
