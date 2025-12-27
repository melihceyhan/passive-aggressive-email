"use client";

import { motion } from "framer-motion";

export interface Situation {
  id: string;
  title: string;
  description: string;
  emoji: string;
}

export const SITUATIONS: Situation[] = [
  {
    id: "late_reply",
    title: "Late Reply",
    description: "Someone took forever to respond",
    emoji: "⏰",
  },
  {
    id: "ignored_email",
    title: "Ignored Email",
    description: "They never responded at all",
    emoji: "👻",
  },
  {
    id: "missed_deadline",
    title: "Missed Deadline",
    description: "Someone didn't deliver on time",
    emoji: "📅",
  },
  {
    id: "unclear_request",
    title: "Unclear Request",
    description: "They asked for something vague",
    emoji: "🤔",
  },
  {
    id: "unpaid_invoice",
    title: "Unpaid Invoice",
    description: "Money is overdue",
    emoji: "💸",
  },
  {
    id: "meeting_no_show",
    title: "Meeting No-Show",
    description: "They didn't show up to a meeting",
    emoji: "🪑",
  },
  {
    id: "bad_feedback",
    title: "Responding to Criticism",
    description: "Handle criticism professionally",
    emoji: "😤",
  },
  {
    id: "scope_creep",
    title: "Scope Creep",
    description: "Extra work without extra pay",
    emoji: "📈",
  },
  {
    id: "annoying_coworker",
    title: "Annoying Coworker",
    description: "That one colleague...",
    emoji: "🙄",
  },
  {
    id: "micromanager",
    title: "Micromanager Boss",
    description: "When they won't stop checking in",
    emoji: "🔬",
  },
];

interface SituationSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

export default function SituationSelector({ selected, onSelect }: SituationSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {SITUATIONS.map((situation, index) => (
        <motion.button
          key={situation.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
          onClick={() => onSelect(situation.id)}
          className={`situation-btn flex items-start gap-3 ${
            selected === situation.id ? "selected" : ""
          }`}
        >
          <span className="text-2xl">{situation.emoji}</span>
          <div>
            <div className="font-semibold">{situation.title}</div>
            <div className="text-sm text-gray-400">{situation.description}</div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

