"use client";

import { useState, useEffect } from "react";
import { PageConfig, LinkItem } from "@/lib/types";
import { loadPages, savePages, getDefaultPage } from "@/lib/storage";
import EditorPanel from "@/components/EditorPanel";
import PhonePreview from "@/components/PhonePreview";

export default function Home() {
  const [page, setPage] = useState<PageConfig | null>(null);

  useEffect(() => {
    const pages = loadPages();
    setPage(pages[0]);
  }, []);

  useEffect(() => {
    if (page) {
      savePages([page]);
    }
  }, [page]);

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white/50">
        Loading...
      </div>
    );
  }

  const setter = <K extends keyof PageConfig>(key: K) => (value: PageConfig[K]) => {
    setPage((prev) => prev ? { ...prev, [key]: value } : prev);
  };

  return (
    <main className="h-screen flex">
      {/* Editor Panel - Left 40% */}
      <div className="w-[40%] h-full overflow-hidden p-4 border-r border-white/5">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          </div>
          <h1 className="text-lg font-bold text-white">LinkHub</h1>
          <span className="text-[10px] text-white/30 bg-white/5 px-2 py-0.5 rounded-full">Editor</span>
        </div>
        <EditorPanel
          displayName={page.displayName}
          setDisplayName={setter("displayName")}
          username={page.username}
          setUsername={setter("username")}
          bio={page.bio}
          setBio={setter("bio")}
          avatar={page.avatar}
          setAvatar={setter("avatar")}
          bgGradient={page.bgGradient}
          setBgGradient={setter("bgGradient")}
          accentColor={page.accentColor}
          setAccentColor={setter("accentColor")}
          font={page.font}
          setFont={setter("font")}
          links={page.links}
          setLinks={(value) => {
            setPage((prev) =>
              prev
                ? {
                    ...prev,
                    links: typeof value === "function" ? value(prev.links) : value,
                  }
                : prev
            );
          }}
          socialLinks={page.socialLinks}
          setSocialLinks={(value) => {
            setPage((prev) =>
              prev
                ? {
                    ...prev,
                    socialLinks:
                      typeof value === "function" ? value(prev.socialLinks) : value,
                  }
                : prev
            );
          }}
        />
      </div>

      {/* Preview Panel - Right 60% */}
      <div className="w-[60%] h-full">
        <PhonePreview
          displayName={page.displayName}
          username={page.username}
          bio={page.bio}
          avatar={page.avatar}
          bgGradient={page.bgGradient}
          accentColor={page.accentColor}
          font={page.font}
          links={page.links}
          socialLinks={page.socialLinks}
        />
      </div>
    </main>
  );
}
