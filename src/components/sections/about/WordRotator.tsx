"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

type GradientWord = {
  text: string;
  from: string;
  to: string;
};

const words: GradientWord[] = [
  { text: "Mobile",    from: "from-blue-500",   to: "to-teal-500"   },
  { text: "Web",       from: "from-purple-500",  to: "to-pink-500"   },
  { text: "Backend",   from: "from-orange-500",  to: "to-yellow-500" },
  { text: "AI",        from: "from-green-500",   to: "to-blue-500"   },
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const WordRotator = () => {
  const [currentWord, setCurrentWord] = useState<number>(0);
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <span className="inline-block w-24 sm:w-28" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
          className={`block font-bold bg-gradient-to-r ${words[currentWord].from} ${words[currentWord].to} bg-clip-text text-transparent text-center`}
        >
          {words[currentWord].text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export default WordRotator;
