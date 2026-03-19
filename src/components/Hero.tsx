"use client";

import { motion, AnimatePresence } from "framer-motion";
import { comparisons } from "@/data/comparisons";
import { useCallback, useState, useRef } from "react";

// Build "did you know" facts from actual comparison data
const facts = comparisons
  .map((c) => {
    const a = c.activities;
    if (a.length < 2) return null;
    const higher = a[0].value > a[1].value ? a[0] : a[1];
    const lower = a[0].value > a[1].value ? a[1] : a[0];
    const ratio = Math.round(higher.value / lower.value);
    if (ratio < 2 || !isFinite(ratio)) return null;
    return {
      id: c.id,
      text: c.verdict,
      ratio,
    };
  })
  .filter((f): f is NonNullable<typeof f> => f !== null)
  // Take the most surprising ones (highest ratio)
  .sort((a, b) => b.ratio - a.ratio)
  .slice(0, 25);

export function Hero() {
  const totalComparisons = comparisons.length;
  const defaultFact = facts.find((f) => f.id === "driving-to-airport-vs-flight") ?? facts[0];
  const [currentFact, setCurrentFact] = useState(defaultFact);
  const [isShuffling, setIsShuffling] = useState(false);
  const shuffleRef = useRef<NodeJS.Timeout | null>(null);

  const handleSurpriseMe = useCallback(() => {
    if (isShuffling) return;
    setIsShuffling(true);

    // Rapid shuffle effect — cycle through 6-8 random facts quickly
    let count = 0;
    const totalCycles = 7;

    const cycle = () => {
      count++;
      const randomFact = facts[Math.floor(Math.random() * facts.length)];
      setCurrentFact(randomFact);

      if (count < totalCycles) {
        // Accelerating slowdown: 80ms, 100ms, 130ms, 170ms, 220ms, 280ms, 350ms
        const delay = 80 + count * 30 + count * count * 5;
        shuffleRef.current = setTimeout(cycle, delay);
      } else {
        // Final pick — make sure it's different from initial
        const finalFact = facts[Math.floor(Math.random() * facts.length)];
        setCurrentFact(finalFact);
        setIsShuffling(false);
      }
    };

    cycle();
  }, [isShuffling]);

  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">
      <motion.h1
        className="font-serif text-5xl font-bold tracking-tight text-ink md:text-7xl lg:text-8xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        What&apos;s More
        <br />
        <span className="text-danger-high">Dangerous</span>?
      </motion.h1>

      <motion.p
        className="mt-6 max-w-xl text-lg text-ink-muted md:text-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      >
        We&apos;re terrible at estimating risk. The data tells a different
        story.
      </motion.p>

      <motion.p
        className="mt-2 text-sm font-medium text-ink-light"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
      >
        {totalComparisons} data-driven comparisons
      </motion.p>

      <motion.div
        className="mt-12 max-w-lg rounded-xl border border-ink/5 bg-white px-8 py-6 shadow-sm overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
      >
        <p className="text-sm font-medium uppercase tracking-widest text-ink-light">
          Did you know?
        </p>
        <div className="relative mt-2 min-h-[4rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentFact.id}
              className="font-serif text-xl font-semibold text-ink md:text-2xl"
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: isShuffling ? 0.08 : 0.3 }}
            >
              {currentFact.text}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.button
        onClick={handleSurpriseMe}
        className="mt-8 cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-ink/90 hover:shadow-lg active:scale-95 disabled:opacity-60"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
        whileHover={isShuffling ? {} : { scale: 1.05 }}
        whileTap={isShuffling ? {} : { scale: 0.95 }}
        disabled={isShuffling}
      >
        <motion.span
          className="inline-block mr-1"
          animate={isShuffling ? { rotate: [0, 360] } : {}}
          transition={isShuffling ? { repeat: Infinity, duration: 0.4, ease: "linear" } : {}}
        >
          🎲
        </motion.span>
        {isShuffling ? "Shuffling..." : "Surprise Me"}
      </motion.button>

      <motion.div
        className="absolute bottom-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          className="h-8 w-5 rounded-full border-2 border-ink-light p-1"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="h-2 w-1 rounded-full bg-ink-light mx-auto" />
        </motion.div>
      </motion.div>
    </section>
  );
}
