"use client";

import { motion } from "framer-motion";

interface AggressionSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const LEVELS = [
  { value: 1, label: "Politely Concerned", emoji: "😊", color: "#4ade80" },
  { value: 2, label: "Professionally Disappointed", emoji: "😐", color: "#84cc16" },
  { value: 3, label: "Cordially Irritated", emoji: "🙂", color: "#eab308" },
  { value: 4, label: "Warmly Hostile", emoji: "😊💢", color: "#f97316" },
  { value: 5, label: "Nuclear Professional", emoji: "💀", color: "#ef4444" },
];

export default function AggressionSlider({ value, onChange }: AggressionSliderProps) {
  const currentLevel = LEVELS[value - 1];

  return (
    <div className="space-y-4">
      <input
        type="range"
        min="1"
        max="5"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="aggression-slider"
      />

      <div className="aggression-indicator">
        {LEVELS.map((level) => (
          <span
            key={level.value}
            className="aggression-label"
            style={{
              color: value === level.value ? level.color : "#666",
              fontWeight: value === level.value ? 600 : 400,
            }}
          >
            {level.emoji}
          </span>
        ))}
      </div>

      <motion.div
        key={value}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <span
          className="text-lg font-semibold"
          style={{ color: currentLevel.color }}
        >
          {currentLevel.emoji} {currentLevel.label}
        </span>
      </motion.div>

      {value >= 4 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="warning-badge text-center"
        >
          ⚠️ HR might want to have a word with you
        </motion.div>
      )}
    </div>
  );
}

