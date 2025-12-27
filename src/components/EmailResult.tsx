"use client";

import { motion } from "framer-motion";
import { Copy, Check, RefreshCw, Mail } from "lucide-react";
import { useState } from "react";

interface EmailResultProps {
  subject: string;
  body: string;
  aggressionLevel: number;
  onGenerateAnother: () => void;
}

export default function EmailResult({
  subject,
  body,
  aggressionLevel,
  onGenerateAnother,
}: EmailResultProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const fullEmail = `Subject: ${subject}\n\n${body}`;
    await navigator.clipboard.writeText(fullEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyBody = async () => {
    await navigator.clipboard.writeText(body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getAggressionColor = (level: number) => {
    const colors = ["#4ade80", "#84cc16", "#eab308", "#f97316", "#ef4444"];
    return colors[level - 1];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.5 }}
      className="mt-8"
    >
      {/* Email Preview */}
      <div className="email-result">
        {/* Email Header */}
        <div className="email-header">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail size={20} className="text-gray-400" />
              <span className="text-gray-400 text-sm">New Message</span>
            </div>
            <div
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                background: `${getAggressionColor(aggressionLevel)}20`,
                color: getAggressionColor(aggressionLevel),
                border: `1px solid ${getAggressionColor(aggressionLevel)}40`,
              }}
            >
              Aggression Level: {aggressionLevel}/5
            </div>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500 w-16">To:</span>
              <span className="text-gray-300">recipient@company.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500 w-16">Subject:</span>
              <span className="text-white font-medium">{subject}</span>
            </div>
          </div>
        </div>

        {/* Email Body */}
        <div className="email-body whitespace-pre-wrap">
          {body}
        </div>
      </div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-center text-sm text-gray-500"
      >
        {aggressionLevel >= 4 ? (
          <span className="text-orange-400">
            ⚠️ Review before sending. This email might require HR approval.
          </span>
        ) : (
          <span>
            ✓ Professionally worded. Plausible deniability maintained.
          </span>
        )}
      </motion.div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopy}
          className="copy-btn flex items-center gap-2"
        >
          {copied ? (
            <>
              <Check size={18} className="text-green-400" />
              Copied!
            </>
          ) : (
            <>
              <Copy size={18} />
              Copy All
            </>
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopyBody}
          className="copy-btn flex items-center gap-2"
        >
          <Copy size={18} />
          Copy Body Only
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onGenerateAnother}
          className="copy-btn flex items-center gap-2"
          style={{ background: "#ef4444", border: "none" }}
        >
          <RefreshCw size={18} />
          Generate Another
        </motion.button>
      </div>

      {/* Pro Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 p-4 rounded-lg bg-[#1a1a1a] border border-[#333]"
      >
        <h4 className="font-semibold text-gray-300 mb-2">💡 Pro Tips for Maximum Impact:</h4>
        <ul className="text-sm text-gray-400 space-y-1">
          <li>• Send at 5:47 PM on a Friday for optimal guilt induction</li>
          <li>• CC their manager for enhanced accountability</li>
          <li>• Add "Hope this helps! 😊" for extra passive-aggressive punch</li>
          <li>• Schedule send for 6:00 AM to establish dominance</li>
        </ul>
      </motion.div>
    </motion.div>
  );
}

