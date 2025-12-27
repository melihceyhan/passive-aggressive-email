"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Zap, Github } from "lucide-react";
import SituationSelector from "@/components/SituationSelector";
import AggressionSlider from "@/components/AggressionSlider";
import EmailResult from "@/components/EmailResult";

interface EmailData {
  subject: string;
  body: string;
  situationId: string;
  aggressionLevel: number;
}

export default function Home() {
  const [selectedSituation, setSelectedSituation] = useState("late_reply");
  const [aggressionLevel, setAggressionLevel] = useState(3);
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<EmailData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          situationId: selectedSituation,
          aggressionLevel,
          context,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate email");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Failed to generate email. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-orange-500 mb-6"
          >
            <span className="text-4xl">😊💢</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "Playfair Display" }}
          >
            PassiveAggressive.email
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-400 mb-4 max-w-2xl mx-auto"
          >
            Generate perfectly professional yet devastatingly passive-aggressive emails. 
            <br />
            <span className="text-gray-500 italic">Per my last email...</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-2 text-sm text-gray-500"
          >
            <Mail size={14} />
            <span>Maintain plausible deniability • HR-approved hostility • Corporate weaponry</span>
          </motion.div>
        </motion.header>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="pro-card p-6 md:p-8"
        >
          {/* Step 1: Situation */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                1
              </span>
              <h2 className="text-xl font-semibold text-white">
                What happened?
              </h2>
            </div>
            <SituationSelector
              selected={selectedSituation}
              onSelect={setSelectedSituation}
            />
          </div>

          {/* Step 2: Context (Optional) */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center text-white font-bold text-sm">
                2
              </span>
              <h2 className="text-xl font-semibold text-white">
                Add context <span className="text-gray-500 font-normal text-sm">(optional)</span>
              </h2>
            </div>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Add any specific details... e.g., 'They promised to deliver by Monday but it's now Thursday'"
              className="context-textarea w-full"
              rows={3}
            />
          </div>

          {/* Step 3: Aggression Level */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                3
              </span>
              <h2 className="text-xl font-semibold text-white">
                Choose your hostility level
              </h2>
            </div>
            <AggressionSlider
              value={aggressionLevel}
              onChange={setAggressionLevel}
            />
          </div>

          {/* Generate Button */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              disabled={isLoading}
              className="generate-btn"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap size={20} />
                  </motion.div>
                  Crafting passive aggression...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Mail size={20} />
                  Generate Email
                </span>
              )}
            </motion.button>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-red-400"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <EmailResult
              subject={result.subject}
              body={result.body}
              aggressionLevel={result.aggressionLevel}
              onGenerateAnother={handleGenerate}
            />
          )}
        </AnimatePresence>

        {/* Famous Phrases */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <h3 className="text-gray-500 text-sm mb-4">Classic Passive-Aggressive Phrases We Love:</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Per my last email",
              "As previously discussed",
              "Going forward",
              "I hope this helps",
              "Just to clarify",
              "As I mentioned",
              "Friendly reminder",
              "Please advise",
              "Not sure if you saw my email",
              "Correct me if I'm wrong",
            ].map((phrase) => (
              <span
                key={phrase}
                className="px-3 py-1 rounded-full bg-[#1a1a1a] border border-[#333] text-gray-400 text-sm"
              >
                &ldquo;{phrase}&rdquo;
              </span>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-gray-500"
        >
          <a
            href="https://github.com/melihceyhan/passive-aggressive-email"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white transition-colors mb-4"
          >
            <Github size={18} />
            Star on GitHub
          </a>
          <p className="text-sm">
            Made with 😊 and barely concealed frustration
          </p>
          <p className="text-xs mt-2 text-gray-600">
            Disclaimer: Use at your own risk. We are not responsible for any HR meetings this may cause.
          </p>
        </motion.footer>
      </div>
    </main>
  );
}
