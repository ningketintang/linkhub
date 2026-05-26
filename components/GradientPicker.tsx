"use client";

import { GRADIENT_PRESETS } from "@/lib/types";

interface GradientPickerProps {
  selected: string;
  onSelect: (gradient: string) => void;
}

export default function GradientPicker({ selected, onSelect }: GradientPickerProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {GRADIENT_PRESETS.map((g) => {
        const isSelected = selected === g.value;
        const colors = g.value.split(" ");
        const fromColor = colors.find((c) => c.startsWith("from-")) || "from-purple-950";
        const viaColor = colors.find((c) => c.startsWith("via-")) || "";
        const toColor = colors.find((c) => c.startsWith("to-")) || "to-pink-950";
        const bgStyle = `bg-gradient-to-br ${fromColor} ${viaColor} ${toColor}`;

        return (
          <button
            key={g.name}
            onClick={() => onSelect(g.value)}
            className={`w-9 h-9 rounded-full ${bgStyle} border-2 transition-all ${
              isSelected ? "border-white ring-2 ring-white/30 scale-110" : "border-white/20 hover:border-white/50"
            }`}
            title={g.name}
          />
        );
      })}
    </div>
  );
}
