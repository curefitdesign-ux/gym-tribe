import { useState, useRef } from "react";
import { motion } from "framer-motion";
import MultiSelectCard from "./MultiSelectCard";

interface Option {
  id: string;
  label: string;
}

interface MultiSelectStepProps {
  questionNumber: number;
  totalQuestions: number;
  title: string;
  subtitle?: string;
  encouragement?: string;
  options: Option[];
  maxSelections?: number;
  nextLabel?: string;
  onNext: (selected: string[]) => void;
  sectionTheme?: "fitness" | "lifestyle" | "commonality";
}

const sectionColorVar: Record<string, string> = {
  fitness: "--section-fitness",
  lifestyle: "--section-lifestyle",
  commonality: "--section-commonality",
};

const MultiSelectStep = ({
  questionNumber,
  totalQuestions,
  title,
  subtitle,
  encouragement,
  options,
  maxSelections = 3,
  nextLabel = "Next →",
  onNext,
  sectionTheme = "fitness",
}: MultiSelectStepProps) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [replacedId, setReplacedId] = useState<string | null>(null);
  const shakeTimer = useRef<NodeJS.Timeout | null>(null);

  const toggle = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.filter((i) => i !== id);
      }
      if (prev.length < maxSelections) {
        return [...prev, id];
      }
      const removed = prev[0];
      setReplacedId(removed);
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
      shakeTimer.current = setTimeout(() => setReplacedId(null), 400);
      return [...prev.slice(1), id];
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="px-6 pb-4 flex flex-col relative"
      style={{ "--section-color": `var(${sectionColorVar[sectionTheme]})` } as React.CSSProperties}
    >
      {/* Ambient section glow */}
      {sectionTheme !== "fitness" && (
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none -z-10"
          style={{ background: `hsl(var(${sectionColorVar[sectionTheme]}) / 0.04)` }}
        />
      )}

      <p className="text-xs text-muted-foreground mb-4 tracking-wider">
        Question {questionNumber} of {totalQuestions}
      </p>

      {encouragement && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-medium mb-3 tracking-wide"
          style={{ color: `hsl(var(${sectionColorVar[sectionTheme]}))` }}
        >
          {encouragement}
        </motion.p>
      )}

      <h2 className="font-display text-2xl font-bold text-foreground mb-1 tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-sm text-muted-foreground mb-6">{subtitle}</p>}
      {!subtitle && <div className="mb-6" />}

      <div className="flex flex-wrap gap-2 max-h-[50vh] overflow-y-auto pr-1 scrollbar-hide">
        {options.map((opt, i) => (
          <motion.div
            key={opt.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: replacedId === opt.id ? [0, -4, 4, -2, 0] : 0,
            }}
            transition={
              replacedId === opt.id
                ? { duration: 0.3 }
                : { delay: 0.03 * i, duration: 0.2 }
            }
          >
            <MultiSelectCard
              label={opt.label}
              selected={selected.includes(opt.id)}
              onClick={() => toggle(opt.id)}
              compact
            />
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        onClick={() => selected.length > 0 && onNext(selected)}
        disabled={selected.length === 0}
        className="btn-premium w-full py-3.5 rounded-2xl font-display font-bold transition-all hover:brightness-110 active:scale-[0.97] text-sm tracking-tight disabled:opacity-40 disabled:pointer-events-none mt-6"
        style={{ background: `hsl(var(${sectionColorVar[sectionTheme]}))`, boxShadow: `0 8px 32px -8px hsl(var(${sectionColorVar[sectionTheme]}) / 0.5)`, color: sectionTheme === 'lifestyle' ? 'hsl(260 30% 6%)' : 'hsl(0 0% 100%)' }}
      >
        {nextLabel}
      </motion.button>
    </motion.div>
  );
};

export default MultiSelectStep;