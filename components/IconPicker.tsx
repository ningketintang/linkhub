"use client";

import { ICONS } from "@/lib/icons";

interface IconPickerProps {
  selected: string;
  onSelect: (icon: string) => void;
  onClose: () => void;
}

export default function IconPicker({ selected, onSelect, onClose }: IconPickerProps) {
  const iconNames = Object.keys(ICONS);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-gray-900 border border-white/10 rounded-3xl p-5 w-[340px] max-h-[420px] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white/80">Choose Icon</h3>
          <button onClick={onClose} className="text-white/40 hover:text-white/80 text-lg leading-none">&times;</button>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {iconNames.map((name) => (
            <button
              key={name}
              onClick={() => {
                onSelect(name);
                onClose();
              }}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                selected === name
                  ? "ring-2 ring-pink-500 bg-white/10"
                  : "hover:bg-white/5"
              }`}
            >
              <span
                className="w-8 h-8 text-white/80"
                dangerouslySetInnerHTML={{ __html: ICONS[name] || ICONS["link"] }}
              />
              <span className="text-[9px] text-white/50 truncate w-full text-center leading-tight">
                {name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
