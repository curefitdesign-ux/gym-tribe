import { motion } from "framer-motion";
import { useEffect } from "react";

interface SectionTransitionProps {
  headline: string;
  subtitle?: string;
  section: "fitness" | "lifestyle" | "commonality";
  onComplete: () => void;
}

const sectionColorVar: Record<string, string> = {
  fitness: "--section-fitness",
  lifestyle: "--section-lifestyle",
  commonality: "--section-commonality",
};

const SectionTransition = ({ headline, subtitle, section, onComplete }: SectionTransitionProps) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const colorVar = sectionColorVar[section];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="px-6 flex flex-col items-center justify-center min-h-[50vh] text-center relative"
      onClick={onComplete}
    >
      {/* Ambient glow */}
      <div
        className="absolute w-64 h-64 rounded-full blur-[100px] pointer-events-none opacity-20"
        style={{ background: `hsl(var(${colorVar}))` }}
      />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="font-display text-3xl font-bold text-foreground tracking-tight mb-3 relative z-10"
      >
        {headline}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-sm text-muted-foreground relative z-10"
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        className="w-12 h-0.5 rounded-full mt-6 relative z-10"
        style={{ background: `hsl(var(${colorVar}))` }}
      />
    </motion.div>
  );
};

export default SectionTransition;